// Card height in a sections view (guide D7 rows sweep, 2026-11-30): rows set in the
// Layout tab are filled exactly (fill mode), and short cells hide their numbers and thin
// their time labels instead of drawing text over each other.

import { describe, it, afterEach, mock } from 'node:test';
import assert from 'node:assert/strict';
import { makeCard, makeHass, sensor, statRow, content, cleanup, document, makeEditor, field } from './helpers/env.mjs';
import { fixedSectionRows } from '../src/formatting.js';
import { FILL_MIN_CELL_PX, FILL_MAX_CELL_PX, FILL_TOLERANCE_PX } from '../src/weather-heatmap-card.js';
import { CELL_HEIGHT_FILL_HINT } from '../src/editor.js';

afterEach(() => { mock.restoreAll(); cleanup(); });

const quiet = () => { for (const m of ['log', 'warn', 'error']) mock.method(console, m, () => {}); };
const T = 'sensor.t';
const tempHass = () => makeHass({
  states: { [T]: sensor(70, { unit_of_measurement: '°F', friendly_name: 'Outside' }) },
  stats: { [T]: [statRow(3, { mean: 65, min: 60, max: 72 }), statRow(30, { mean: 50 })] },
});
const ROWS = { grid_options: { columns: 12, rows: 3 } };
const css = (card) => [...card.shadowRoot.querySelectorAll('style')].map((s) => s.textContent).join(' ').replace(/\s+/g, ' ');
const cellHeight = (card) => content(card).style.getPropertyValue('--cell-height');
const setWidth = (el, px) => Object.defineProperty(el, 'clientWidth', { configurable: true, value: px });

/*
 * Fake layout for _fillLeftover(): a slot `slot` px tall (1px border top and bottom) and
 * content whose last in-flow child ends `chrome` px of furniture plus every grid row below
 * the top. Rows follow --cell-height, so applying a new height moves the content's bottom
 * as a real layout would. Returns the number of grid rows.
 */
function layOut(card, slot, chrome = 385) {
  const c = content(card);
  const rows = card._processedData.rows.length;
  Object.defineProperty(c, 'clientTop', { configurable: true, value: 1 });
  Object.defineProperty(c, 'clientHeight', { configurable: true, value: slot - 2 });
  c.getBoundingClientRect = () => ({ top: 0, bottom: slot });
  const children = [...c.children];
  for (const el of children) el.getBoundingClientRect = () => ({ bottom: 10 });
  children.at(-1).getBoundingClientRect = () => ({ bottom: 1 + chrome + rows * parseFloat(cellHeight(card)) });
  return rows;
}

describe('rows from the Layout tab', () => {
  it('fixedSectionRows reads grid_options.rows, or the pre-2024.11 layout_options', () => {
    assert.equal(fixedSectionRows({ grid_options: { rows: 3 } }), 3);
    assert.equal(fixedSectionRows({ layout_options: { grid_rows: 4 } }), 4);
    assert.equal(fixedSectionRows({ grid_options: { rows: 3 }, layout_options: { grid_rows: 4 } }), 3);
    for (const config of [{}, undefined, { grid_options: { rows: 'auto' } }, { grid_options: { rows: 0 } },
      { grid_options: { rows: -1 } }, { grid_options: { rows: '3' } }, { grid_options: null }]) {
      assert.equal(fixedSectionRows(config), undefined, JSON.stringify(config));
    }
  });

  it('fill mode needs set rows and a sections view; the fill attribute follows both', () => {
    const card = document.createElement('ha-weather-heatmap-card');
    card.setConfig({ entity: T, ...ROWS });
    assert.equal(card.hasAttribute('fill'), false, 'masonry: HA ignores grid_options');
    card.layout = 'grid';
    assert.equal(card.layout, 'grid');
    assert.equal(card.hasAttribute('fill'), true);
    card.setConfig({ entity: T, grid_options: { columns: 12, rows: 'auto' } });
    assert.equal(card.hasAttribute('fill'), false, 'automatic height, as before');
    card.setConfig({ entity: T, ...ROWS });
    card.layout = 'panel';
    assert.equal(card.hasAttribute('fill'), false);
  });

  it('getGridOptions still asks for automatic height', () => {
    const card = document.createElement('ha-weather-heatmap-card');
    card.setConfig({ entity: T, ...ROWS });
    assert.equal(card.getGridOptions().rows, 'auto');
  });

  it('CSS stretches the card to its slot only in fill mode, and ha-card clips', () => {
    const card = document.createElement('ha-weather-heatmap-card');
    const all = css(card);
    assert.match(all, /:host\(\[fill\]\) \{ display: block; height: 100%; \}/);
    assert.match(all, /:host\(\[fill\]\) ha-card \{ height: 100%; box-sizing: border-box; \}/);
    assert.match(all, /ha-card \{ display: block; padding: 0; overflow: hidden; position: relative; \}/);
  });
});

describe('fill mode sizes the cells to the slot', () => {
  it('shrinks the cells so the content ends at the bottom of the slot', async () => {
    quiet();
    const card = await makeCard({ entity: T, ...ROWS }, tempHass());
    card.layout = 'grid';
    const rows = layOut(card, 600);
    card._updateFill();
    const expected = Math.round(((600 - 2 - 385) / rows) * 1000) / 1000;
    assert.equal(cellHeight(card), `${expected}px`);
    assert.equal(card._getEffectiveSizing().cellHeight, `${expected}px`);
    assert.equal(content(card).querySelector('.data-grid').style.gridAutoRows, `${expected}px`);
    assert.ok(Math.abs(card._fillLeftover()) < FILL_TOLERANCE_PX, 'the content now ends at the slot');
  });

  it('grows the cells into a tall slot, up to the cell_height maximum', async () => {
    quiet();
    const card = await makeCard({ entity: T, ...ROWS }, tempHass());
    card.layout = 'grid';
    const rows = layOut(card, 900);
    card._updateFill();
    assert.equal(parseFloat(cellHeight(card)), Math.round(((900 - 2 - 385) / rows) * 1000) / 1000);
    layOut(card, 20000);
    card._updateFill();
    assert.equal(cellHeight(card), `${FILL_MAX_CELL_PX}px`);
  });

  it('stops at the cell_height minimum in a slot too short; ha-card clips the rest', async () => {
    quiet();
    const card = await makeCard({ entity: T, ...ROWS }, tempHass());
    card.layout = 'grid';
    layOut(card, 184);
    card._updateFill();
    assert.equal(cellHeight(card), `${FILL_MIN_CELL_PX}px`);
    assert.ok(card._fillLeftover() < 0, 'still taller than the slot');
    const before = cellHeight(card);
    card._updateFill();
    assert.equal(cellHeight(card), before, 'already at the minimum: no change');
  });

  it('leaves a grid within the tolerance alone', async () => {
    quiet();
    const card = await makeCard({ entity: T, ...ROWS }, tempHass());
    card.layout = 'grid';
    const rows = layOut(card, 2 + 385 + rows36(card) + FILL_TOLERANCE_PX * 0.8);
    card._updateFill();
    assert.equal(cellHeight(card), '36px', `${rows} rows of 36px fill it closely enough`);
  });

  it('turning fill off brings cell_height back on the next render', async () => {
    quiet();
    const card = await makeCard({ entity: T, ...ROWS, cell_height: 30 }, tempHass());
    card.layout = 'grid';
    layOut(card, 600);
    card._updateFill();
    assert.notEqual(cellHeight(card), '30px');
    card.layout = undefined;
    assert.equal(card._getEffectiveSizing().cellHeight, '30px');
    card._render();
    assert.equal(cellHeight(card), '30px');
  });

  it('does nothing outside fill mode, before data, or without a grid', async () => {
    quiet();
    const auto = await makeCard({ entity: T }, tempHass());
    auto.layout = 'grid';
    layOut(auto, 600);
    auto._updateFill();
    assert.equal(cellHeight(auto), '36px');

    const empty = document.createElement('ha-weather-heatmap-card');
    empty.setConfig({ entity: T, ...ROWS });
    assert.doesNotThrow(() => { empty.layout = 'grid'; });
    assert.equal(empty._fillCellHeight, null);

    const card = await makeCard({ entity: T, ...ROWS }, tempHass());
    card.layout = 'grid';
    card._processedData = { ...card._processedData, rows: [] };
    card._updateFill();
    assert.equal(card._fillCellHeight, null, 'no rows');
    card._processedData = null;
    card._updateFill();
    content(card).innerHTML = '';
    card._processedData = { rows: [{}], dates: [] };
    card._updateFill();
    assert.equal(card._fillCellHeight, null, 'no grid (error or loading)');
  });

  it('measures only in-flow content, with its bottom margin', async () => {
    quiet();
    const card = await makeCard({ entity: T, ...ROWS }, tempHass());
    const c = content(card);
    Object.defineProperty(c, 'clientTop', { configurable: true, value: 0 });
    Object.defineProperty(c, 'clientHeight', { configurable: true, value: 500 });
    c.getBoundingClientRect = () => ({ top: 0 });
    for (const el of c.children) el.getBoundingClientRect = () => ({ bottom: 100 });
    const last = c.children[c.children.length - 1];
    last.style.marginBottom = '8px';
    const tooltip = document.createElement('div');
    tooltip.style.position = 'absolute';
    tooltip.getBoundingClientRect = () => ({ bottom: 5000 });
    const hidden = document.createElement('div');
    hidden.style.display = 'none';
    hidden.getBoundingClientRect = () => ({ bottom: 5000 });
    const fixed = document.createElement('div');
    fixed.style.position = 'fixed';
    fixed.getBoundingClientRect = () => ({ bottom: 5000 });
    c.append(tooltip, hidden, fixed);
    assert.equal(card._fillLeftover(), 500 - 108);
    tooltip.remove(); hidden.remove(); fixed.remove();
    last.style.marginBottom = '';
    assert.equal(card._fillLeftover(), 400);
  });

  it('refits after every render, when the layout arrives, and when the slot resizes', async () => {
    quiet();
    const observers = [];
    globalThis.ResizeObserver = class {
      constructor(cb) { this.cb = cb; observers.push(this); }
      observe() {}
      disconnect() {}
    };
    try {
      const card = await makeCard({ entity: T, ...ROWS }, tempHass());
      layOut(card, 600);
      card.layout = 'grid';
      const first = cellHeight(card);
      assert.notEqual(first, '36px', 'the layout setter fits the card');

      layOut(card, 800);
      observers.at(-1).cb([]);
      assert.ok(parseFloat(cellHeight(card)) > parseFloat(first), 'a taller slot after a resize');

      // A render rebuilds the content (new data, paging), so it is fitted again
      const fit = mock.method(card, '_updateFill');
      card._render();
      assert.equal(fit.mock.callCount(), 1);
    } finally {
      delete globalThis.ResizeObserver;
    }
  });
});

// Every grid row at the default 36px, as layOut() counts them (it leaves out the gaps)
function rows36(card) {
  return card._processedData.rows.length * 36;
}

describe('short cells', () => {
  it('numbers hide when a cell is too short for them', async () => {
    quiet();
    const short = await makeCard({ entity: T, cell_height: 12 }, tempHass());
    setWidth(content(short).querySelector('.data-grid'), 2000);
    short._updateValueFit();
    assert.equal(content(short).classList.contains('values-hidden'), true, '12px: 8px inside the padding');
    const fits = await makeCard({ entity: T, cell_height: 13 }, tempHass());
    setWidth(content(fits).querySelector('.data-grid'), 2000);
    fits._updateValueFit();
    assert.equal(content(fits).classList.contains('values-hidden'), false);
  });

  it('time labels thin out when rows are shorter than a line of label text', async () => {
    quiet();
    const thinned = (card) => [...content(card).querySelectorAll('.time-label')].map((l) => l.classList.contains('thinned'));
    const card = await makeCard({ entity: T, cell_height: 10 }, tempHass());
    const flags = thinned(card);
    assert.ok(flags.length > 2);
    // 10px rows + 2px gap = 12px per label; 11px text needs about 13.2px: every other one
    assert.deepEqual(flags, flags.map((_, i) => i % 2 !== 0));
    assert.match(css(card), /\.time-label\.thinned \{ visibility: hidden; \}/);
    const roomy = await makeCard({ entity: T }, tempHass());
    assert.ok(thinned(roomy).every((t) => !t), 'default 36px rows keep every label');
  });
});

describe('editor', () => {
  it('Cell Height says it is not used while rows are set, and follows a change', async () => {
    const editor = await makeEditor({ entity: T, ...ROWS });
    assert.equal(field(editor, 'cell_height').helper, CELL_HEIGHT_FILL_HINT);
    await editor.setConfig({ entity: T });
    assert.equal(field(editor, 'cell_height').helper, undefined);
    const plain = await makeEditor({ entity: T });
    assert.equal(field(plain, 'cell_height').helper, undefined);
  });

  it('the hint is skipped when the field is missing', async () => {
    const editor = await makeEditor({ entity: T, ...ROWS });
    const saved = editor.fields.cell_height;
    delete editor.fields.cell_height;
    assert.doesNotThrow(() => editor._updateHints());
    editor.fields.cell_height = saved;
  });
});
