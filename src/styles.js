// Card CSS styles

/**
 * Create and return a <style> element with all card CSS rules.
 * @returns {HTMLStyleElement} - Style element with card CSS
 */
export function createStyleElement() {
  const style = document.createElement('style');
  style.textContent = `
    /* Main container */
    ha-card {
      display: block;
      padding: 0;
      overflow: hidden;
      position: relative;
    }

    /* Fill mode (rows set in the Layout tab): the card takes the height of its section
       slot and _updateFill sizes the cells to it. A slot too small for the smallest cells
       is clipped by the overflow: hidden above, so nothing draws over the next card */
    :host([fill]) {
      display: block;
      height: 100%;
    }

    :host([fill]) ha-card {
      height: 100%;
      box-sizing: border-box;
    }

    /* Card header with title and navigation */
    .card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 14px 16px;
      border-bottom: 1px solid var(--divider-color);
      flex-wrap: wrap;
      gap: 8px;
    }

    .title {
      font-size: 18px;
      font-weight: 600;
      letter-spacing: -0.2px;
      color: var(--primary-text-color);
    }

    /* Navigation controls */
    /* Wrap instead of overflowing: at a 6-column sections width the row was 15px wider
       than the card (more with text spacing) and ha-card's overflow: hidden cut off the
       aggregation button. The hidden Current button still takes up space. */
    .nav-controls {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
    }

    .nav-btn {
      background: transparent;
      color: var(--secondary-text-color);
      border: 1.5px solid var(--divider-color);
      border-radius: 8px;
      width: 30px;
      height: 30px;
      font-size: 15px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
    }

    /* Hover tints the background and keeps primary text color: white on
       --primary-color is 2.6:1 */
    .nav-btn:hover:not(:disabled) {
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.15);
      color: var(--primary-text-color);
      border-color: var(--primary-color);
    }

    .nav-btn:disabled {
      opacity: 0.25;
      cursor: not-allowed;
    }

    .nav-btn:focus {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }

    .nav-btn-current {
      background: transparent;
      color: var(--primary-text-color);
      border: 1.5px solid var(--primary-color);
      border-radius: 8px;
      padding: 5px 10px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.15s ease, color 0.15s ease;
    }

    .nav-btn-current:hover {
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.15);
      color: var(--primary-text-color);
    }

    .nav-btn-current:focus {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }

    .nav-btn-current.hidden {
      visibility: hidden;
      pointer-events: none;
    }

    .date-range {
      font-size: 13px;
      font-weight: 500;
      color: var(--secondary-text-color);
      min-width: 130px;
      text-align: center;
      font-variant-numeric: tabular-nums;
    }

    /* Heatmap grid container */
    .heatmap-grid {
      padding: 16px;
    }

    .month-header {
      text-align: center;
      font-size: 16px;
      font-weight: 500;
      color: var(--primary-text-color);
      margin-bottom: 12px;
    }

    /* Grid wrapper: 2x2 grid so date-headers row and time-labels row
       share the same row height — no magic pixel offset needed */
    .grid-wrapper {
      display: grid;
      grid-template-columns: auto 1fr;
      grid-template-rows: auto 1fr;
      column-gap: 8px;
      row-gap: 4px;
      align-items: start;
    }

    /* When forecast is active, add a middle grid row for the forecast strip */
    .grid-wrapper.has-forecast {
      grid-template-rows: auto auto 1fr;
    }

    /* Empty top-left cell that sizes to match the date-headers row height */
    .date-header-spacer {
      /* intentionally empty */
    }

    /* Spacer aligning the forecast row with the time-label column */
    .forecast-spacer {
      /* intentionally empty */
    }

    /* Time labels column */
    .time-labels {
      display: flex;
      flex-direction: column;
      gap: var(--cell-gap, 2px);
    }

    .time-label {
      height: var(--cell-height, 36px);
      display: flex;
      align-items: center;
      justify-content: flex-end;
      padding-right: 8px;
      font-size: var(--cell-font-size, 11px);
      color: var(--secondary-text-color);
      font-weight: 500;
      font-variant-numeric: tabular-nums;
      letter-spacing: 0.1px;
    }

    /* Rows shorter than a line of label text: only every Nth label shows (_updateLabelFit).
       The hidden ones keep their place so the rest stay level with their rows */
    .time-label.thinned {
      visibility: hidden;
    }

    /* Date headers row */
    .date-headers {
      display: grid;
      grid-template-columns: repeat(var(--days-count, 7), var(--cell-width, minmax(0, 1fr)));
      gap: var(--cell-gap, 2px);
    }

    .date-header {
      text-align: center;
      font-weight: 500;
      font-size: 12px;
      color: var(--secondary-text-color);
      padding: 4px 2px;
      position: relative;
    }

    /* Today's date column: bold + accent dot below the number. Text stays primary
       text color: --primary-color text is 2.6:1 on the light theme */
    .date-header.today {
      color: var(--primary-text-color);
      font-weight: 700;
    }

    .date-header.today::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 4px;
      height: 4px;
      border-radius: 50%;
      background: var(--primary-color);
    }

    /* Data cells grid */
    .data-grid {
      display: grid;
      grid-template-columns: repeat(var(--days-count, 7), var(--cell-width, minmax(0, 1fr)));
      grid-auto-rows: var(--cell-height, 36px);
      gap: var(--cell-gap, 2px);
    }

    /* Individual cells */
    .cell {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      border-radius: var(--cell-border-radius, 6px);
      cursor: pointer;
      transition: transform 0.12s ease, box-shadow 0.12s ease;
      position: relative;
      font-size: var(--cell-font-size, 11px);
      padding: var(--cell-padding, 2px);
      box-sizing: border-box;
      /* Columns are minmax(0, ...) so the grid always fits the card; a cell narrower than
         its number clips it here, and _updateValueFit hides the numbers (guide D7) */
      min-width: 0;
      overflow: hidden;
    }

    /* Columns too narrow for their numbers: colors only. The value stays in each cell's
       aria-label and the tooltip */
    .values-hidden .cell .value,
    .values-hidden .forecast-high,
    .values-hidden .forecast-low {
      visibility: hidden;
    }

    /* Only apply hover effects on devices with a true hover-capable pointer.
       On touch devices, :hover is sticky after tap and can cause the cell to
       render on top of the more-info popup due to the transform stacking context. */
    @media (hover: hover) {
      .cell:hover:not(.no-data):not(.forecast-blank) {
        transform: scale(1.1);
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.25), 0 0 0 1.5px rgba(255, 255, 255, 0.35);
        z-index: 10;
      }

      .cell.no-data:hover,
      .cell.forecast-blank:hover {
        transform: none;
        box-shadow: none;
      }
    }

    .cell:focus {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }

    .cell.no-data {
      background-color: var(--disabled-color, #f0f0f0);
      cursor: default;
      opacity: 0.4;
    }

    .cell.partial {
      border: 2px dashed currentColor;
      opacity: 0.9;
    }

    /* Gap-filled cell: estimated value from last known reading (temperature mode) */
    .cell.filled {
      opacity: 0.6;
      border: 1px dashed currentColor;
    }

    /* Forecast row: one cell per column, aligned to the hourly data grid */
    .forecast-row {
      display: grid;
      grid-template-columns: repeat(var(--days-count, 7), var(--cell-width, minmax(0, 1fr)));
      gap: var(--cell-gap, 2px);
    }

    /* Forecast cell: condition icon over daily high/low */
    .forecast-cell {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 1px;
      min-height: var(--cell-height, 36px);
      padding: var(--cell-padding, 2px);
      border-radius: var(--cell-border-radius, 6px);
      font-size: var(--cell-font-size, 11px);
      box-sizing: border-box;
      cursor: pointer;
      min-width: 0;
      overflow: hidden;
    }

    /* Empty forecast cell over historical columns - preserves column width only */
    .forecast-cell.empty {
      background: transparent;
      cursor: default;
    }

    .forecast-cell:focus {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }

    .forecast-icon {
      --mdc-icon-size: 18px;
      width: 18px;
      height: 18px;
    }

    .forecast-high {
      font-weight: 700;
      line-height: 1.1;
      font-variant-numeric: tabular-nums;
    }

    .forecast-low {
      opacity: 0.8;
      line-height: 1.1;
      font-variant-numeric: tabular-nums;
    }

    /* Blank hourly cell under a forecast (future) column */
    .cell.forecast-blank {
      background: transparent;
      cursor: default;
      box-shadow: none;
    }

    /* Hourly forecast cell: rendered dimmer than live data via an inline
       opacity derived from the forecast_dim config option. */
    .cell.forecast {
      cursor: pointer;
    }

    /* Primary value text (temperature or wind speed) */
    .value {
      font-weight: 700;
      line-height: 1.1;
      font-variant-numeric: tabular-nums;
    }

    /* Wind direction overlay (rendered below speed value) */
    .direction {
      font-size: 0.9em;
      line-height: 1.1;
      opacity: 0.85;
    }

    /* Footer with statistics */
    .footer {
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: 10px 16px 12px;
      border-top: 1px solid var(--divider-color);
      background: var(--card-background-color);
    }

    /* Three equal stat columns with thin vertical dividers */
    .footer-stats {
      display: grid;
      grid-template-columns: 1fr auto 1fr auto 1fr;
      align-items: center;
    }

    .stat {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1px;
      padding: 4px 0;
    }

    .stat-label {
      font-size: 9px;
      text-transform: uppercase;
      letter-spacing: 0.7px;
      color: var(--secondary-text-color);
      font-weight: 500;
    }

    .stat-value {
      font-size: 13px;
      font-weight: 600;
      color: var(--primary-text-color);
      font-variant-numeric: tabular-nums;
      letter-spacing: -0.2px;
    }

    .stat-divider {
      width: 1px;
      height: 24px;
      background: var(--divider-color);
      margin: 0 4px;
    }

    .entity-name {
      text-align: center;
      font-size: 11px;
      color: var(--secondary-text-color);
    }

    /* Loading indicator - thin bar at top of card, no layout shift */
    .loading-bar {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      overflow: hidden;
      z-index: 10;
    }

    .loading-bar::after {
      content: '';
      position: absolute;
      top: 0;
      left: -60%;
      width: 60%;
      height: 100%;
      background: linear-gradient(
        to right,
        transparent 0%,
        var(--primary-color) 40%,
        var(--primary-color) 60%,
        transparent 100%
      );
      animation: loading-bar-slide 1.4s ease-in-out infinite;
    }

    @keyframes loading-bar-slide {
      0%   { left: -60%; }
      100% { left: 110%; }
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    /* Error message */
    .error-message {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 16px;
      margin: 16px;
      background: rgba(244, 67, 54, 0.1);
      /* Text stays primary color for 4.5:1; red only on the bar and icon */
      color: var(--primary-text-color);
      border-radius: 4px;
      border-left: 4px solid var(--error-color, #f44336);
    }

    .error-icon {
      font-size: 20px;
      flex-shrink: 0;
      color: var(--error-color, #f44336);
    }

    .error-text {
      flex: 1;
    }

    .error-details {
      font-size: 11px;
      margin-top: 4px;
      opacity: 0.8;
    }

    /* Tooltip */
    .tooltip {
      position: absolute;
      z-index: 1000;
      background: var(--card-background-color, white);
      border: 1px solid var(--divider-color);
      border-radius: 8px;
      box-shadow:
        0 4px 16px rgba(0, 0, 0, 0.16),
        0 1px 4px rgba(0, 0, 0, 0.08);
      padding: 9px 13px;
      font-size: 12px;
      pointer-events: none;
      max-width: 240px;
      line-height: 1.5;
    }

    .tooltip div {
      margin: 1px 0;
    }

    .tooltip strong {
      color: var(--primary-text-color);
      font-weight: 600;
      display: block;
      margin-bottom: 3px;
      font-size: 12px;
    }

    /* Legend bar */
    .legend {
      padding: 8px 16px 14px;
      border-top: 1px solid var(--divider-color);
    }

    .legend-bar {
      height: 14px;
      border-radius: 7px;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.18);
    }

    .legend-labels {
      position: relative;
      height: 16px;
      margin-top: 5px;
      font-size: 10px;
      font-weight: 500;
      color: var(--secondary-text-color);
      font-variant-numeric: tabular-nums;
    }

    .legend-labels span {
      white-space: nowrap;
    }

    /* Compact header: reduces padding, title size, and nav arrow size */
    .compact-header .card-header {
      padding: 4px 8px;
      gap: 4px;
    }

    .compact-header .title {
      font-size: 13px;
    }

    .compact-header .nav-btn {
      width: 22px;
      height: 22px;
      font-size: 12px;
    }

    .compact-header .nav-btn-current {
      padding: 2px 6px;
      font-size: 10px;
    }

    .compact-header .month-header {
      font-size: 13px;
      margin-bottom: 4px;
      padding: 2px 0;
    }

    .compact-header .footer {
      padding: 6px 8px;
      gap: 3px;
    }

    .compact-header .stat-label {
      font-size: 8px;
    }

    .compact-header .stat-value {
      font-size: 11px;
    }

    /* Responsive adjustments - font sizes only; heights are controlled by
       cell_height config so auto-scaling would desync time labels from data cells */
    @media (max-width: 600px) {
      .time-label {
        font-size: calc(var(--cell-font-size, 11px) * 0.91);
      }

      .cell {
        font-size: calc(var(--cell-font-size, 11px) * 0.91);
      }

      .date-header {
        font-size: 11px;
      }
    }

    @media (max-width: 400px) {
      .card-header {
        flex-direction: column;
        align-items: stretch;
      }

      .nav-controls {
        justify-content: center;
      }
    }

    /* Accessibility: High contrast mode support */
    @media (prefers-contrast: high) {
      .cell:not(.no-data) {
        border: 1px solid currentColor;
      }
    }

    /* Accessibility: Reduced motion support */
    @media (prefers-reduced-motion: reduce) {
      .cell,
      .nav-btn,
      .loading-bar::after {
        transition: none;
        animation: none;
      }
    }
  `;
  return style;
}
