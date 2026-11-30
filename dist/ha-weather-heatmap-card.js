/* Last modified: 30-Nov-2026 15:47 */
// Card CSS styles

/**
 * Create and return a <style> element with all card CSS rules.
 * @returns {HTMLStyleElement} - Style element with card CSS
 */
function createStyleElement() {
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

// Color threshold constants for temperature and wind speed

// --- Temperature thresholds (Fahrenheit) ---
const DEFAULT_THRESHOLDS_F = [
  { value: 0,  color: '#1a237e' },  // 0F: Deep freeze (dark blue)
  { value: 32, color: '#42a5f5' },  // 32F: Freezing (light blue)
  { value: 40, color: '#80deea' },  // 40F: Cold (cyan)
  { value: 50, color: '#66bb6a' },  // 50F: Cool/comfortable start (green)
  { value: 60, color: '#4caf50' },  // 60F: Comfortable (medium green)
  { value: 70, color: '#81c784' },  // 70F: Comfortable (light green)
  { value: 75, color: '#ffeb3b' },  // 75F: Getting warm (yellow)
  { value: 80, color: '#ff9800' },  // 80F: Warm (orange)
  { value: 85, color: '#f44336' }   // 85F: Hot (red)
];

// --- Temperature thresholds (Celsius) ---
const DEFAULT_THRESHOLDS_C = [
  { value: -18, color: '#1a237e' },  // -18C: Deep freeze (dark blue)
  { value: 0,   color: '#42a5f5' },  // 0C: Freezing (light blue)
  { value: 4,   color: '#80deea' },  // 4C: Cold (cyan)
  { value: 10,  color: '#66bb6a' },  // 10C: Cool/comfortable start (green)
  { value: 16,  color: '#4caf50' },  // 16C: Comfortable (medium green)
  { value: 21,  color: '#81c784' },  // 21C: Comfortable (light green)
  { value: 24,  color: '#ffeb3b' },  // 24C: Getting warm (yellow)
  { value: 27,  color: '#ff9800' },  // 27C: Warm (orange)
  { value: 29,  color: '#f44336' }   // 29C: Hot (red)
];

// --- Humidity thresholds (percentage, 0-100%) ---
// Dry end: blue/cyan; ideal: green; humid end: yellow-orange-red (mirrors temperature card logic)
const DEFAULT_THRESHOLDS_HUMIDITY = [
  { value: 0,  color: '#1565c0' },  // 0%: Very dry (deep blue)
  { value: 20, color: '#42a5f5' },  // 20%: Dry (blue)
  { value: 30, color: '#80deea' },  // 30%: Slightly dry (cyan)
  { value: 45, color: '#4caf50' },  // 45%: Ideal (green)
  { value: 60, color: '#ffeb3b' },  // 60%: Slightly humid (yellow)
  { value: 70, color: '#ff9800' },  // 70%: Humid (orange)
  { value: 85, color: '#f44336' },  // 85%: Very humid (red)
];

// --- Wind speed thresholds based on Beaufort scale ---

const DEFAULT_THRESHOLDS_MPH = [
  { value: 0,  color: 'rgba(187, 222, 251, 1)' },  // Force 0: Calm
  { value: 1,  color: 'rgba(144, 202, 249, 1)' },  // Force 1: Light Air
  { value: 4,  color: 'rgba(100, 181, 246, 1)' },  // Force 2: Light Breeze
  { value: 8,  color: 'rgba(66, 165, 245, 1)' },   // Force 3: Gentle Breeze
  { value: 13, color: 'rgba(30, 136, 229, 1)' },   // Force 4: Moderate Breeze
  { value: 19, color: 'rgba(192, 202, 81, 1)' },   // Force 5: Fresh Breeze
  { value: 25, color: 'rgba(225, 213, 60, 1)' },   // Force 6: Strong Breeze
  { value: 32, color: 'rgba(255, 213, 79, 1)' },   // Force 7: Near Gale
  { value: 39, color: 'rgba(255, 183, 77, 1)' },   // Force 8: Gale
  { value: 47, color: 'rgba(239, 108, 0, 1)' },    // Force 9: Strong Gale
  { value: 55, color: 'rgba(244, 81, 30, 1)' },    // Force 10: Storm
  { value: 64, color: 'rgba(229, 57, 53, 1)' },    // Force 11: Violent Storm
  { value: 73, color: 'rgba(183, 28, 28, 1)' }     // Force 12: Hurricane Force
];

const DEFAULT_THRESHOLDS_MS = [
  { value: 0,    color: 'rgba(187, 222, 251, 1)' },  // Force 0: Calm
  { value: 0.3,  color: 'rgba(144, 202, 249, 1)' },  // Force 1: Light Air
  { value: 1.6,  color: 'rgba(100, 181, 246, 1)' },  // Force 2: Light Breeze
  { value: 3.4,  color: 'rgba(66, 165, 245, 1)' },   // Force 3: Gentle Breeze
  { value: 5.5,  color: 'rgba(30, 136, 229, 1)' },   // Force 4: Moderate Breeze
  { value: 8.0,  color: 'rgba(192, 202, 81, 1)' },   // Force 5: Fresh Breeze
  { value: 10.8, color: 'rgba(225, 213, 60, 1)' },   // Force 6: Strong Breeze
  { value: 13.9, color: 'rgba(255, 213, 79, 1)' },   // Force 7: Near Gale
  { value: 17.2, color: 'rgba(255, 183, 77, 1)' },   // Force 8: Gale
  { value: 20.8, color: 'rgba(239, 108, 0, 1)' },    // Force 9: Strong Gale
  { value: 24.5, color: 'rgba(244, 81, 30, 1)' },    // Force 10: Storm
  { value: 28.5, color: 'rgba(229, 57, 53, 1)' },    // Force 11: Violent Storm
  { value: 32.7, color: 'rgba(183, 28, 28, 1)' }     // Force 12: Hurricane Force
];

const DEFAULT_THRESHOLDS_KMH = [
  { value: 0,   color: 'rgba(187, 222, 251, 1)' },  // Force 0: Calm
  { value: 1,   color: 'rgba(144, 202, 249, 1)' },  // Force 1: Light Air
  { value: 6,   color: 'rgba(100, 181, 246, 1)' },  // Force 2: Light Breeze
  { value: 12,  color: 'rgba(66, 165, 245, 1)' },   // Force 3: Gentle Breeze
  { value: 20,  color: 'rgba(30, 136, 229, 1)' },   // Force 4: Moderate Breeze
  { value: 29,  color: 'rgba(192, 202, 81, 1)' },   // Force 5: Fresh Breeze
  { value: 39,  color: 'rgba(225, 213, 60, 1)' },   // Force 6: Strong Breeze
  { value: 50,  color: 'rgba(255, 213, 79, 1)' },   // Force 7: Near Gale
  { value: 62,  color: 'rgba(255, 183, 77, 1)' },   // Force 8: Gale
  { value: 75,  color: 'rgba(239, 108, 0, 1)' },    // Force 9: Strong Gale
  { value: 89,  color: 'rgba(244, 81, 30, 1)' },    // Force 10: Storm
  { value: 103, color: 'rgba(229, 57, 53, 1)' },    // Force 11: Violent Storm
  { value: 118, color: 'rgba(183, 28, 28, 1)' }     // Force 12: Hurricane Force
];

const DEFAULT_THRESHOLDS_KTS = [
  { value: 0,  color: 'rgba(187, 222, 251, 1)' },  // Force 0: Calm
  { value: 1,  color: 'rgba(144, 202, 249, 1)' },  // Force 1: Light Air
  { value: 4,  color: 'rgba(100, 181, 246, 1)' },  // Force 2: Light Breeze
  { value: 7,  color: 'rgba(66, 165, 245, 1)' },   // Force 3: Gentle Breeze
  { value: 11, color: 'rgba(30, 136, 229, 1)' },   // Force 4: Moderate Breeze
  { value: 17, color: 'rgba(192, 202, 81, 1)' },   // Force 5: Fresh Breeze
  { value: 22, color: 'rgba(225, 213, 60, 1)' },   // Force 6: Strong Breeze
  { value: 28, color: 'rgba(255, 213, 79, 1)' },   // Force 7: Near Gale
  { value: 34, color: 'rgba(255, 183, 77, 1)' },   // Force 8: Gale
  { value: 41, color: 'rgba(239, 108, 0, 1)' },    // Force 9: Strong Gale
  { value: 48, color: 'rgba(244, 81, 30, 1)' },    // Force 10: Storm
  { value: 56, color: 'rgba(229, 57, 53, 1)' },    // Force 11: Violent Storm
  { value: 64, color: 'rgba(183, 28, 28, 1)' }     // Force 12: Hurricane Force
];

/**
 * Get appropriate default temperature thresholds based on unit.
 * @param {string} unit - Unit of measurement (F, C, etc.)
 * @returns {Array} - Array of threshold objects
 */
function getTemperatureThresholdsForUnit(unit) {
  if (!unit) return DEFAULT_THRESHOLDS_F;
  const u = unit.toLowerCase().trim();
  if (u.includes('c') || u === '°c' || u === 'celsius') {
    return DEFAULT_THRESHOLDS_C;
  }
  return DEFAULT_THRESHOLDS_F;
}

/**
 * Get appropriate default wind speed thresholds based on unit.
 * @param {string} unit - Unit of measurement (mph, m/s, km/h, kn, etc.)
 * @returns {Array} - Array of threshold objects
 */
function getWindThresholdsForUnit(unit) {
  if (!unit) return DEFAULT_THRESHOLDS_MPH;
  const u = unit.toLowerCase().trim();
  if (u === 'm/s' || u === 'mps') return DEFAULT_THRESHOLDS_MS;
  if (u === 'km/h' || u === 'kph' || u === 'kmh') return DEFAULT_THRESHOLDS_KMH;
  if (u === 'kn' || u === 'kt' || u === 'kts' || u === 'knot' || u === 'knots') return DEFAULT_THRESHOLDS_KTS;
  return DEFAULT_THRESHOLDS_MPH;
}

/**
 * Map Home Assistant weather condition strings to Material Design Icon names.
 * These are the standard condition values returned by weather entities and the
 * weather.get_forecasts service. Used to render a condition icon in forecast cells.
 */
const WEATHER_CONDITION_ICONS = {
  'clear-night': 'mdi:weather-night',
  'cloudy': 'mdi:weather-cloudy',
  'exceptional': 'mdi:alert-circle-outline',
  'fog': 'mdi:weather-fog',
  'hail': 'mdi:weather-hail',
  'lightning': 'mdi:weather-lightning',
  'lightning-rainy': 'mdi:weather-lightning-rainy',
  'partlycloudy': 'mdi:weather-partly-cloudy',
  'pouring': 'mdi:weather-pouring',
  'rainy': 'mdi:weather-rainy',
  'snowy': 'mdi:weather-snowy',
  'snowy-rainy': 'mdi:weather-snowy-rainy',
  'sunny': 'mdi:weather-sunny',
  'windy': 'mdi:weather-windy',
  'windy-variant': 'mdi:weather-windy-variant',
};

/**
 * Get the Material Design Icon name for a weather condition.
 * Falls back to a generic icon when the condition is unknown or missing.
 * @param {string} condition - Weather condition string (e.g. 'sunny', 'rainy')
 * @returns {string} - MDI icon name (e.g. 'mdi:weather-sunny')
 */
function getWeatherConditionIcon(condition) {
  return WEATHER_CONDITION_ICONS[condition] || 'mdi:weather-cloudy';
}

// Card version
const VERSION = '2026.11.30';

// Color parsing, interpolation, and utility functions

/**
 * Parse color string to RGB object.
 * Supports rgba(), rgb(), and hex formats.
 * @param {string} color - Color string
 * @returns {Object|null} - RGB object {r, g, b} or null if parsing fails
 */
function parseColor(color) {
  // Handle rgba() format
  if (color.startsWith('rgba(')) {
    const match = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (match) {
      return {
        r: parseInt(match[1], 10),
        g: parseInt(match[2], 10),
        b: parseInt(match[3], 10)
      };
    }
  }
  // Handle rgb() format
  if (color.startsWith('rgb(')) {
    const match = color.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
    if (match) {
      return {
        r: parseInt(match[1], 10),
        g: parseInt(match[2], 10),
        b: parseInt(match[3], 10)
      };
    }
  }
  // Handle hex format
  const hex = color.replace('#', '');
  if (hex.length === 6) {
    return {
      r: parseInt(hex.substr(0, 2), 16),
      g: parseInt(hex.substr(2, 2), 16),
      b: parseInt(hex.substr(4, 2), 16)
    };
  }
  return null;
}

/**
 * Linear RGB interpolation.
 * @param {Object} rgb1 - Start RGB color
 * @param {Object} rgb2 - End RGB color
 * @param {number} t - Interpolation factor (0-1)
 * @returns {string} - Interpolated color as rgb() string
 */
function interpolateRGB(rgb1, rgb2, t) {
  const r = Math.round(rgb1.r + (rgb2.r - rgb1.r) * t);
  const g = Math.round(rgb1.g + (rgb2.g - rgb1.g) * t);
  const b = Math.round(rgb1.b + (rgb2.b - rgb1.b) * t);
  return `rgb(${r}, ${g}, ${b})`;
}

/**
 * Gamma-corrected RGB interpolation.
 * @param {Object} rgb1 - Start RGB color
 * @param {Object} rgb2 - End RGB color
 * @param {number} t - Interpolation factor (0-1)
 * @param {number} gamma - Gamma value (default 2.2)
 * @returns {string} - Interpolated color as rgb() string
 */
function interpolateGamma(rgb1, rgb2, t, gamma = 2.2) {
  const r = Math.pow(Math.pow(rgb1.r / 255, gamma) * (1 - t) + Math.pow(rgb2.r / 255, gamma) * t, 1 / gamma) * 255;
  const g = Math.pow(Math.pow(rgb1.g / 255, gamma) * (1 - t) + Math.pow(rgb2.g / 255, gamma) * t, 1 / gamma) * 255;
  const b = Math.pow(Math.pow(rgb1.b / 255, gamma) * (1 - t) + Math.pow(rgb2.b / 255, gamma) * t, 1 / gamma) * 255;
  return `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
}

/**
 * Convert RGB to HSL color space.
 * @param {Object} rgb - RGB color object
 * @returns {Object} - HSL color object {h, s, l}
 */
function rgbToHsl(rgb) {
  const r = rgb.r / 255;
  const g = rgb.g / 255;
  const b = rgb.b / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;

  if (max === min) {
    return { h: 0, s: 0, l };
  }

  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

  let h;
  switch (max) {
    case r: h = ((g - b) / d + (g < b ? 6 : 0)) * 60; break;
    case g: h = ((b - r) / d + 2) * 60; break;
    case b: h = ((r - g) / d + 4) * 60; break;
  }

  return { h, s, l };
}

/**
 * Convert HSL to RGB color space.
 * @param {Object} hsl - HSL color object {h, s, l}
 * @returns {Object} - RGB color object {r, g, b}
 */
function hslToRgb(hsl) {
  const { h, s, l } = hsl;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs((h / 60) % 2 - 1));
  const m = l - c / 2;
  let r = 0, g = 0, b = 0;

  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];

  return {
    r: (r + m) * 255,
    g: (g + m) * 255,
    b: (b + m) * 255
  };
}

/**
 * HSL interpolation (takes shortest path around hue wheel).
 * @param {Object} rgb1 - Start RGB color
 * @param {Object} rgb2 - End RGB color
 * @param {number} t - Interpolation factor (0-1)
 * @returns {string} - Interpolated color as rgb() string
 */
function interpolateHSL(rgb1, rgb2, t) {
  const hsl1 = rgbToHsl(rgb1);
  const hsl2 = rgbToHsl(rgb2);

  // Handle hue interpolation (shortest path)
  let h;
  const hueDiff = hsl2.h - hsl1.h;
  if (Math.abs(hueDiff) > 180) {
    if (hueDiff > 0) {
      h = hsl1.h + (hueDiff - 360) * t;
    } else {
      h = hsl1.h + (hueDiff + 360) * t;
    }
  } else {
    h = hsl1.h + hueDiff * t;
  }
  if (h < 0) h += 360;
  if (h >= 360) h -= 360;

  const s = hsl1.s + (hsl2.s - hsl1.s) * t;
  const l = hsl1.l + (hsl2.l - hsl1.l) * t;

  const rgb = hslToRgb({ h, s, l });
  return `rgb(${Math.round(rgb.r)}, ${Math.round(rgb.g)}, ${Math.round(rgb.b)})`;
}

/**
 * Convert RGB to LAB color space.
 * @param {Object} rgb - RGB color object
 * @returns {Object} - LAB color object {L, a, b}
 */
function rgbToLab(rgb) {
  // RGB to XYZ
  let r = rgb.r / 255;
  let g = rgb.g / 255;
  let b = rgb.b / 255;

  r = r > 0.04045 ? Math.pow((r + 0.055) / 1.055, 2.4) : r / 12.92;
  g = g > 0.04045 ? Math.pow((g + 0.055) / 1.055, 2.4) : g / 12.92;
  b = b > 0.04045 ? Math.pow((b + 0.055) / 1.055, 2.4) : b / 12.92;

  const x = (r * 0.4124564 + g * 0.3575761 + b * 0.1804375) / 0.95047;
  const y = (r * 0.2126729 + g * 0.7151522 + b * 0.0721750);
  const z = (r * 0.0193339 + g * 0.1191920 + b * 0.9503041) / 1.08883;

  // XYZ to LAB
  const fx = x > 0.008856 ? Math.pow(x, 1 / 3) : (7.787 * x) + 16 / 116;
  const fy = y > 0.008856 ? Math.pow(y, 1 / 3) : (7.787 * y) + 16 / 116;
  const fz = z > 0.008856 ? Math.pow(z, 1 / 3) : (7.787 * z) + 16 / 116;

  return {
    L: (116 * fy) - 16,
    a: 500 * (fx - fy),
    b: 200 * (fy - fz)
  };
}

/**
 * Convert LAB to RGB color space.
 * @param {Object} lab - LAB color object {L, a, b}
 * @returns {Object} - RGB color object {r, g, b}
 */
function labToRgb(lab) {
  // LAB to XYZ
  const fy = (lab.L + 16) / 116;
  const fx = lab.a / 500 + fy;
  const fz = fy - lab.b / 200;

  const x = (Math.pow(fx, 3) > 0.008856 ? Math.pow(fx, 3) : (fx - 16 / 116) / 7.787) * 0.95047;
  const y = Math.pow(fy, 3) > 0.008856 ? Math.pow(fy, 3) : (fy - 16 / 116) / 7.787;
  const z = (Math.pow(fz, 3) > 0.008856 ? Math.pow(fz, 3) : (fz - 16 / 116) / 7.787) * 1.08883;

  // XYZ to RGB
  let r = x * 3.2404542 + y * -1.5371385 + z * -0.4985314;
  let g = x * -0.969266 + y * 1.8760108 + z * 0.0415560;
  let b = x * 0.0556434 + y * -0.2040259 + z * 1.0572252;

  r = r > 0.0031308 ? 1.055 * Math.pow(r, 1 / 2.4) - 0.055 : 12.92 * r;
  g = g > 0.0031308 ? 1.055 * Math.pow(g, 1 / 2.4) - 0.055 : 12.92 * g;
  b = b > 0.0031308 ? 1.055 * Math.pow(b, 1 / 2.4) - 0.055 : 12.92 * b;

  return {
    r: Math.max(0, Math.min(255, r * 255)),
    g: Math.max(0, Math.min(255, g * 255)),
    b: Math.max(0, Math.min(255, b * 255))
  };
}

/**
 * LAB interpolation (perceptually uniform).
 * @param {Object} rgb1 - Start RGB color
 * @param {Object} rgb2 - End RGB color
 * @param {number} t - Interpolation factor (0-1)
 * @returns {string} - Interpolated color as rgb() string
 */
function interpolateLAB(rgb1, rgb2, t) {
  const lab1 = rgbToLab(rgb1);
  const lab2 = rgbToLab(rgb2);

  const L = lab1.L + (lab2.L - lab1.L) * t;
  const a = lab1.a + (lab2.a - lab1.a) * t;
  const b = lab1.b + (lab2.b - lab1.b) * t;

  const rgb = labToRgb({ L, a, b });
  return `rgb(${Math.round(rgb.r)}, ${Math.round(rgb.g)}, ${Math.round(rgb.b)})`;
}

/**
 * Interpolate between two colors using the specified method.
 * @param {string} color1 - Start color string
 * @param {string} color2 - End color string
 * @param {number} t - Interpolation factor (0-1)
 * @param {string} method - Interpolation method ('rgb', 'gamma', 'hsl', 'lab')
 * @returns {string} - Interpolated color as rgb() string
 */
function interpolateColor(color1, color2, t, method = 'hsl') {
  const rgb1 = parseColor(color1);
  const rgb2 = parseColor(color2);

  if (!rgb1 || !rgb2) return color1;

  switch (method) {
    case 'rgb':   return interpolateRGB(rgb1, rgb2, t);
    case 'gamma': return interpolateGamma(rgb1, rgb2, t);
    case 'hsl':   return interpolateHSL(rgb1, rgb2, t);
    case 'lab':   return interpolateLAB(rgb1, rgb2, t);
    default:      return interpolateHSL(rgb1, rgb2, t);
  }
}

/**
 * WCAG 2.x relative luminance of an sRGB color (0 = black, 1 = white).
 * @param {number} r - Red 0-255
 * @param {number} g - Green 0-255
 * @param {number} b - Blue 0-255
 * @returns {number} - Relative luminance
 */
function relativeLuminance(r, g, b) {
  const lin = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

/**
 * Black or white, whichever has the higher WCAG contrast ratio against the fill.
 * A perceived-brightness cutoff picks white on mid-tone fills such as #f44336
 * at under 4.5:1, so compare the actual ratios instead.
 * @returns {string} - '#000000' or '#ffffff'
 */
function blackOrWhite(r, g, b) {
  const lum = relativeLuminance(r, g, b);
  const onBlack = (lum + 0.05) / 0.05;
  const onWhite = 1.05 / (lum + 0.05);
  return onBlack >= onWhite ? '#000000' : '#ffffff';
}

/**
 * Get contrasting text color (black or white) for a background color.
 * Picks whichever has the higher WCAG contrast ratio.
 * @param {string} backgroundColor - Background color string
 * @returns {string} - '#000000' for light backgrounds, '#ffffff' for dark
 */
function getContrastTextColor(backgroundColor) {
  if (backgroundColor.startsWith('var(')) {
    return 'var(--primary-text-color)';
  }

  // Handle rgba() / rgb() format
  const rgbMatch = backgroundColor.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (rgbMatch) {
    const r = parseInt(rgbMatch[1], 10);
    const g = parseInt(rgbMatch[2], 10);
    const b = parseInt(rgbMatch[3], 10);
    return blackOrWhite(r, g, b);
  }

  // Handle hex format
  const hex = backgroundColor.replace('#', '');
  if (hex.length === 6) {
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);
    return blackOrWhite(r, g, b);
  }

  return 'var(--primary-text-color)';
}

/**
 * Get color for a sensor value based on thresholds.
 * Works for both temperature and wind speed (same threshold logic).
 * @param {number} value - Sensor value
 * @param {Array} thresholds - Array of threshold objects {value, color}
 * @param {boolean} interpolate - Whether to interpolate between thresholds
 * @param {string} interpolationMethod - Interpolation method if enabled
 * @returns {string} - Color string for the value
 */
function getColorForValue(value, thresholds, interpolate = false, interpolationMethod = 'hsl') {
  if (value === null || value === undefined) {
    return 'var(--disabled-color, #f0f0f0)';
  }

  // No thresholds defined - return a neutral default (generic card type with no color config)
  if (!thresholds || thresholds.length === 0) {
    return 'var(--secondary-background-color, #e0e0e0)';
  }

  if (!interpolate) {
    // Threshold-based: use highest threshold that the value meets or exceeds
    let color = thresholds[0].color;
    for (let i = 0; i < thresholds.length; i++) {
      if (value >= thresholds[i].value) {
        color = thresholds[i].color;
      } else {
        break;
      }
    }
    return color;
  }

  // Interpolation mode: find the two thresholds to blend between
  if (value <= thresholds[0].value) return thresholds[0].color;
  if (value >= thresholds[thresholds.length - 1].value) return thresholds[thresholds.length - 1].color;

  for (let i = 0; i < thresholds.length - 1; i++) {
    if (value >= thresholds[i].value && value < thresholds[i + 1].value) {
      const t = (value - thresholds[i].value) / (thresholds[i + 1].value - thresholds[i].value);
      return interpolateColor(thresholds[i].color, thresholds[i + 1].color, t, interpolationMethod);
    }
  }

  return thresholds[thresholds.length - 1].color;
}

/**
 * Convert rgba() color to hex format (for color picker compatibility).
 * @param {string} color - Color string (rgba, rgb, or hex)
 * @returns {string} - Hex color string
 */
function rgbaToHex(color) {
  if (color.startsWith('#')) return color;
  const match = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (match) {
    const r = parseInt(match[1], 10).toString(16).padStart(2, '0');
    const g = parseInt(match[2], 10).toString(16).padStart(2, '0');
    const b = parseInt(match[3], 10).toString(16).padStart(2, '0');
    return `#${r}${g}${b}`;
  }
  return '#ffffff';
}

// Formatting and utility functions

/**
 * Escape HTML to prevent XSS via textContent/innerHTML conversion.
 * @param {string} text - Text to escape
 * @returns {string} - HTML-escaped text
 */
function escapeHtml(text) {
  if (text == null) return '';
  const div = document.createElement('div');
  div.textContent = String(text);
  // div.innerHTML encodes <, > and & but not ", so quotes are encoded too and the
  // result is safe inside double-quoted attributes (same helper as rachio-card)
  return div.innerHTML.replace(/"/g, '&quot;');
}

/**
 * Format hour as "12a", "3p", etc. (12-hour) or "00", "15", etc. (24-hour).
 * @param {number} hour - Hour (0-23)
 * @param {string} format - Time format ('12' or '24')
 * @returns {string} - Formatted hour string
 */
function formatHourLabel(hour, format = '24') {
  if (format === '24') {
    return String(hour).padStart(2, '0');
  }
  // 12-hour format
  const h = hour === 0 ? 12 : (hour > 12 ? hour - 12 : hour);
  const suffix = hour < 12 ? 'a' : 'p';
  return `${h}${suffix}`;
}

/**
 * Convert degrees to arrow character.
 * Arrow points in the direction wind is blowing TO (not FROM).
 * @param {number} degrees - Wind direction in degrees (0-360)
 * @returns {string} - Arrow character
 */
function degreesToArrow(degrees) {
  const arrows = ['\u2191', '\u2197', '\u2192', '\u2198', '\u2193', '\u2199', '\u2190', '\u2196'];
  // Add 180 degrees to point arrow where wind is blowing TO (not FROM)
  const adjustedDegrees = (degrees + 180) % 360;
  const index = Math.round(adjustedDegrees / 45) % 8;
  return arrows[index];
}

/**
 * Convert degrees to cardinal direction.
 * @param {number} degrees - Wind direction in degrees (0-360)
 * @returns {string} - Cardinal direction (N, NE, E, SE, S, SW, W, NW)
 */
function degreesToCardinal(degrees) {
  const cardinals = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const index = Math.round(Number(degrees) / 45) % 8;
  return cardinals[index];
}

/**
 * Format wind direction for display.
 * @param {number|null} degrees - Wind direction in degrees (0-360), or null
 * @param {string} format - Display format ('arrow', 'cardinal', 'degrees')
 * @returns {string} - Formatted direction string
 */
function formatDirection(degrees, format) {
  if (degrees === null || degrees === undefined) return '';

  switch (format) {
    case 'arrow':    return degreesToArrow(degrees);
    case 'cardinal': return degreesToCardinal(degrees);
    case 'degrees':  return `${Math.round(degrees)}deg`;
    default:         return '';
  }
}

/**
 * Normalize size values: numbers -> "Npx", strings -> pass through.
 * @param {number|string} value - Size value
 * @param {string} defaultValue - Default value if input is empty
 * @returns {string} - Normalized size string
 */
function normalizeSize(value, defaultValue) {
  if (value === undefined || value === null || value === '') {
    return defaultValue;
  }
  if (typeof value === 'number') {
    return `${value}px`;
  }
  return String(value);
}

/**
 * Sections-view grid rows the user gave the card in the Layout tab, or undefined.
 * The Layout tab writes grid_options.rows; before HA 2024.11 it wrote
 * layout_options.grid_rows, which HA still honours. getGridOptions() asks for 'auto',
 * so a number here can only have come from the user.
 * @param {Object} config - Card config as Home Assistant passes it to setConfig
 * @returns {number|undefined} - Positive row count, or undefined for automatic height
 */
function fixedSectionRows(config) {
  const rows = config?.grid_options?.rows ?? config?.layout_options?.grid_rows;
  return (Number.isFinite(rows) && rows > 0) ? rows : undefined;
}

/**
 * Get date key in format YYYY-MM-DD using LOCAL timezone.
 * @param {Date} date - Date object
 * @returns {string} - Date key string
 */
function getDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Bucket hour into interval (e.g., hour 7 with 2-hour interval -> 6).
 * @param {number} hour - Hour (0-23)
 * @param {number} intervalHours - Interval in hours
 * @returns {number} - Bucketed hour
 */
function getHourBucket(hour, intervalHours) {
  return Math.floor(hour / intervalHours) * intervalHours;
}

/**
 * Calculate circular mean for wind direction angles.
 * Uses vector averaging to correctly handle the 0/360 degree wrap-around.
 * @param {Array<number>} directions - Array of direction values in degrees
 * @returns {number|null} - Average direction in degrees (0-360) or null if empty
 */
function averageDirection(directions) {
  if (directions.length === 0) return null;

  let sumSin = 0;
  let sumCos = 0;

  directions.forEach(deg => {
    const rad = (deg * Math.PI) / 180;
    sumSin += Math.sin(rad);
    sumCos += Math.cos(rad);
  });

  const avgRad = Math.atan2(sumSin / directions.length, sumCos / directions.length);
  let avgDeg = (avgRad * 180) / Math.PI;

  // Normalize to 0-360 range
  if (avgDeg < 0) avgDeg += 360;

  return Math.round(avgDeg);
}

// Weather Heatmap Card - merged temperature and wind speed heatmap card


// Fill mode (card sized by rows set in the Layout tab) keeps cells within the range
// cell_height accepts, so it never draws a grid a user could not have configured.
// A slot too small for the minimum is clipped by ha-card's overflow: hidden.
const FILL_MIN_CELL_PX = 10;
const FILL_MAX_CELL_PX = 200;
// Fill stops adjusting once the grid is within this many px of filling the card, so
// sub-pixel rounding cannot keep it going.
const FILL_TOLERANCE_PX = 0.5;

/**
 * Sensor Heatmap Card - displays temperature or wind speed history as a color-coded heatmap.
 * Supports card_type: 'temperature' (default) or 'windspeed'.
 * Also registered as 'ha-temperature-heatmap-card' and 'windspeed-heatmap-card'
 * for backward compatibility with existing configurations.
 */
class SensorHeatmapCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });

    // Configuration and state
    this._config = {};
    this._hass = null;

    // Data caching
    this._historyData = null;
    this._processedData = null;
    this._lastFetch = 0;

    // Daily forecast data: map of dateKey -> { high, low, condition }
    // Populated from the weather.get_forecasts service (type: daily) when
    // forecast_entity is set and forecast_type is 'daily'.
    this._forecastData = null;

    // Hourly forecast data: map of `${dateKey}_${hourBucket}` -> { temperature, condition }
    // Populated from the weather.get_forecasts service (type: hourly) when
    // forecast_entity is set and forecast_type is 'hourly'.
    this._forecastHourly = null;

    // Navigation state (0=current view, -7=one week back, etc.)
    this._viewOffset = 0;

    // Active aggregation mode for non-wind cards - runtime state, separate from config
    // so the user can toggle it on the fly without modifying the saved config.
    this._activeAggregationMode = null;

    // UI state
    this._isLoading = false;
    this._error = null;
    this._interval = null;

    // Fill mode: Home Assistant sets `layout` ('grid' in a sections view), the user sets
    // rows in the Layout tab (_sectionRows), and _updateFill() finds the cell height
    // that makes the card's content end at the bottom of its slot (_fillCellHeight).
    this._layout = undefined;
    this._sectionRows = undefined;
    this._fillCellHeight = null;

    // Initialize Shadow DOM
    this.shadowRoot.appendChild(createStyleElement());
    this._content = document.createElement('ha-card');
    this.shadowRoot.appendChild(this._content);

    // Event delegation for all clicks
    this._content.addEventListener('click', this._handleClick.bind(this));

    // Cells are <div role="button">: Enter and Space must activate them like a click.
    // Native <button>s (navigation) already do this, so they are skipped here.
    this._content.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const el = e.target.closest('[role="button"]');
      if (!el || el.tagName === 'BUTTON') return;
      e.preventDefault();
      this._handleClick(e);
    });

  }

  // Home Assistant required method: set card configuration
  setConfig(config) {
    if (!config.entity) {
      throw new Error("'entity' is required");
    }

    // Auto-detect card_type from element tag name when not specified.
    // This provides backward compat for existing windspeed-heatmap-card configs.
    let card_type = config.card_type;
    if (!card_type) {
      const tag = this.tagName.toLowerCase();
      card_type = tag === 'windspeed-heatmap-card' ? 'windspeed' : 'temperature';
    }

    if (!['temperature', 'windspeed', 'humidity', 'generic'].includes(card_type)) {
      throw new Error("card_type must be 'temperature', 'windspeed', 'humidity', or 'generic'");
    }

    // Validate time_interval
    const validIntervals = [1, 2, 3, 4, 6, 8, 12, 24];
    if (config.time_interval && !validIntervals.includes(config.time_interval)) {
      throw new Error(`time_interval must be one of: ${validIntervals.join(', ')}`);
    }

    if (config.days && (config.days < 1 || config.days > 365)) {
      throw new Error('days must be between 1 and 365');
    }

    // Forecast is a temperature-only feature. Validate forecast_days when configured.
    if (config.forecast_days !== undefined &&
        (!Number.isInteger(config.forecast_days) || config.forecast_days < 1 || config.forecast_days > 7)) {
      throw new Error('forecast_days must be an integer between 1 and 7');
    }
    if (config.forecast_entity && card_type !== 'temperature') {
      throw new Error('forecast_entity is only supported when card_type is temperature');
    }
    if (config.forecast_type !== undefined && !['daily', 'hourly'].includes(config.forecast_type)) {
      throw new Error("forecast_type must be 'daily' or 'hourly'");
    }
    // forecast_dim is the fraction by which forecast cells are dimmed relative to
    // live data (0 = no dimming, 1 = fully transparent). Only applies to hourly forecast.
    if (config.forecast_dim !== undefined &&
        (typeof config.forecast_dim !== 'number' || config.forecast_dim < 0 || config.forecast_dim > 1)) {
      throw new Error('forecast_dim must be a number between 0 and 1');
    }
    if (config.forecast_offset !== undefined &&
        (typeof config.forecast_offset !== 'number' || !Number.isFinite(config.forecast_offset))) {
      throw new Error('forecast_offset must be a number');
    }

    const validInterpolations = ['rgb', 'gamma', 'hsl', 'lab'];
    if (config.color_interpolation && !validInterpolations.includes(config.color_interpolation)) {
      throw new Error(`color_interpolation must be one of: ${validInterpolations.join(', ')}`);
    }

    const validDataSources = ['auto', 'history', 'statistics'];
    if (config.data_source && !validDataSources.includes(config.data_source)) {
      throw new Error(`data_source must be one of: ${validDataSources.join(', ')}`);
    }

    // Decimals applies to all card types
    if (config.decimals !== undefined && (config.decimals < 0 || config.decimals > 2)) {
      throw new Error('decimals must be between 0 and 2');
    }

    // aggregation_mode applies to every card type (wind included)
    const validAggregations = ['average', 'min', 'max'];
    if (config.aggregation_mode && !validAggregations.includes(config.aggregation_mode)) {
      throw new Error(`aggregation_mode must be one of: ${validAggregations.join(', ')}`);
    }

    // Temperature, humidity, and generic share the same validation rules
    if (card_type === 'temperature' || card_type === 'humidity' || card_type === 'generic') {
      if (config.start_hour !== undefined && (!Number.isInteger(config.start_hour) || config.start_hour < 0 || config.start_hour > 23)) {
        throw new Error('start_hour must be an integer between 0 and 23');
      }
      if (config.end_hour !== undefined && (!Number.isInteger(config.end_hour) || config.end_hour < 0 || config.end_hour > 23)) {
        throw new Error('end_hour must be an integer between 0 and 23');
      }
      const validStatTypes = ['mean', 'min', 'max'];
      if (config.statistic_type && !validStatTypes.includes(config.statistic_type)) {
        throw new Error(`statistic_type must be one of: ${validStatTypes.join(', ')}`);
      }
    }

    // Wind-only validations
    if (card_type === 'windspeed') {
      const validStatTypes = ['max', 'mean', 'min'];
      if (config.statistic_type && !validStatTypes.includes(config.statistic_type)) {
        throw new Error(`statistic_type must be one of: ${validStatTypes.join(', ')}`);
      }
    }

    const validFillGapsStyles = ['dimmed', 'none'];
    if (config.fill_gaps_style && !validFillGapsStyles.includes(config.fill_gaps_style)) {
      throw new Error(`fill_gaps_style must be one of: ${validFillGapsStyles.join(', ')}`);
    }

    // Validate cell sizing
    if (config.cell_height !== undefined) {
      const h = typeof config.cell_height === 'number' ? config.cell_height : parseFloat(config.cell_height);
      if (isNaN(h) || h < 10 || h > 200) throw new Error('cell_height must be between 10 and 200 pixels');
    }
    if (config.cell_padding !== undefined) {
      const p = typeof config.cell_padding === 'number' ? config.cell_padding : parseFloat(config.cell_padding);
      if (isNaN(p) || p < 0 || p > 20) throw new Error('cell_padding must be between 0 and 20 pixels');
    }
    if (config.cell_gap !== undefined) {
      const g = typeof config.cell_gap === 'number' ? config.cell_gap : parseFloat(config.cell_gap);
      if (isNaN(g) || g < 0 || g > 20) throw new Error('cell_gap must be between 0 and 20 pixels');
    }
    if (config.cell_font_size !== undefined) {
      const fs = typeof config.cell_font_size === 'number' ? config.cell_font_size : parseFloat(config.cell_font_size);
      if (isNaN(fs) || fs < 6 || fs > 24) throw new Error('cell_font_size must be between 6 and 24 pixels');
    }
    if (config.cell_width !== undefined && typeof config.cell_width !== 'string') {
      const w = parseFloat(config.cell_width);
      if (isNaN(w) || w < 10 || w > 500) throw new Error('cell_width as number must be between 10 and 500 pixels');
    }

    // Track whether user provided custom thresholds (wind uses this for auto-detection)
    const hasCustomThresholds = config.color_thresholds && config.color_thresholds.length > 0;

    // Default title based on type
    const defaultTitle = card_type === 'windspeed' ? 'Wind Speed History'
      : card_type === 'humidity' ? 'Humidity History'
      : card_type === 'generic' ? 'Sensor History'
      : 'Temperature History';

    // Build configuration with defaults
    this._config = {
      card_type,

      // Required
      entity: config.entity,

      // Display options
      title: config.title || defaultTitle,
      days: config.days || 7,
      time_interval: config.time_interval || 2,
      time_format: config.time_format || '24',

      // Unit (null = auto-detect from entity attributes)
      unit: config.unit || null,

      // Refresh. setInterval treats a negative, NaN or tiny delay as 0, which re-fetched
      // continuously; the editor's minimum is 10 s, invalid values use the 300 s default.
      refresh_interval: this._validRefreshInterval(config.refresh_interval),

      // Interaction
      click_action: config.click_action || 'more-info',

      // Display options
      show_entity_name: config.show_entity_name || false,
      show_legend: config.show_legend || false,
      // An empty title keeps the default: the editor used to save title: '' into every
      // config, so '' cannot mean "no title". show_title: false hides it.
      show_title: config.show_title !== false,             // Default true
      show_month_year: config.show_month_year !== false,  // Default true
      show_footer: config.show_footer !== false,           // Default true

      // Cell sizing
      cell_height: config.cell_height !== undefined ? config.cell_height : 36,
      cell_width: config.cell_width !== undefined ? config.cell_width : '1fr',
      cell_padding: config.cell_padding !== undefined ? config.cell_padding : 2,
      cell_gap: config.cell_gap !== undefined ? config.cell_gap : 2,
      cell_font_size: config.cell_font_size !== undefined ? config.cell_font_size : 11,
      compact_header: config.compact_header || false,

      // Visual options
      rounded_corners: config.rounded_corners !== false,
      interpolate_colors: config.interpolate_colors || false,
      color_interpolation: config.color_interpolation || 'hsl',

      // Data source options
      data_source: config.data_source || 'auto',
      // Temperature defaults to 'mean'; wind defaults to 'max'
      statistic_type: config.statistic_type || (card_type === 'windspeed' ? 'max' : 'mean'),

      // --- Temperature-only options ---
      aggregation_mode: config.aggregation_mode || 'average',
      // Humidity sensors typically report integer percentages; temperature defaults to 1 decimal
      decimals: config.decimals !== undefined ? config.decimals : (card_type === 'humidity' ? 0 : 1),
      start_hour: config.start_hour !== undefined ? config.start_hour : 0,
      end_hour: config.end_hour !== undefined ? config.end_hour : 23,
      show_degree_symbol: config.show_degree_symbol !== false,
      fill_gaps: config.fill_gaps || false,
      fill_gaps_style: config.fill_gaps_style || 'dimmed',

      // --- Forecast options (temperature card only) ---
      // A weather.* entity supplies the daily high/low forecast; when set, future
      // day columns are appended to the grid with a forecast header row.
      forecast_entity: config.forecast_entity || null,
      forecast_days: config.forecast_days || 3,
      // 'daily' appends a high/low header row over future day columns.
      // 'hourly' fills the future day columns' hourly cells with forecast temps,
      // rendered dimmer than live data (see forecast_dim).
      forecast_type: config.forecast_type || 'daily',
      forecast_dim: config.forecast_dim !== undefined ? config.forecast_dim : 0.5,
      // Added to every forecast temperature (daily high/low and hourly) before display
      // and color mapping, for a forecast that runs warmer or colder than the sensor.
      forecast_offset: config.forecast_offset !== undefined ? config.forecast_offset : 0,

      // --- Wind-only options ---
      direction_entity: config.direction_entity || null,
      show_direction: config.show_direction !== false,
      direction_format: config.direction_format || 'arrow',

      // Internal: track wind threshold auto-detection state
      // Humidity and temperature thresholds are fixed at config time; only wind needs runtime unit detection
      _hasCustomThresholds: hasCustomThresholds,
      _thresholdsInitialized: card_type !== 'windspeed' || !!config.unit || hasCustomThresholds,

      // Color thresholds
      color_thresholds: hasCustomThresholds
        ? config.color_thresholds
        : this._defaultThresholdsForConfig(card_type, config.unit),
    };

    // Sort thresholds ascending
    this._config.color_thresholds = [...this._config.color_thresholds].sort((a, b) => a.value - b.value);

    // Initial Avg/Min/Max mode, the same rule for every card type: aggregation_mode,
    // else the older statistic_type (mean -> average), else max for wind (peak gust)
    // and average for the rest. Wind used to ignore both options.
    this._activeAggregationMode = config.aggregation_mode
      || { mean: 'average', min: 'min', max: 'max' }[config.statistic_type]
      || (card_type === 'windspeed' ? 'max' : 'average');

    // Rows from the Layout tab; HA passes grid_options to setConfig with the rest
    this._sectionRows = fixedSectionRows(config);
    this._applyFillMode();

    if (this._hass) {
      this._clearAndSetInterval();
    }
  }

  // Set by Home Assistant: 'grid' in a sections view. Fill mode needs it, because in
  // masonry HA ignores grid_options and the card must keep its own height.
  get layout() {
    return this._layout;
  }

  set layout(value) {
    this._layout = value;
    this._applyFillMode();
  }

  // Fill mode is on when the user set rows in the Layout tab of a sections view.
  // Otherwise the slot follows the card's height (getGridOptions asks for 'auto').
  _fills() {
    return this._layout === 'grid' && this._sectionRows !== undefined;
  }

  // The `fill` host attribute switches on the CSS that stretches the card to its slot.
  _applyFillMode() {
    this.toggleAttribute('fill', this._fills());
    this._updateFill();
  }

  _validRefreshInterval(value) {
    const seconds = Number(value);
    if (value === undefined || value === null || value === '' || !Number.isFinite(seconds) || seconds <= 0) return 300;
    return Math.max(10, seconds);
  }

  // Get default thresholds at config time (unit may not be known yet for wind)
  _defaultThresholdsForConfig(card_type, unit) {
    if (card_type === 'windspeed') {
      return getWindThresholdsForUnit(unit).slice();
    }
    if (card_type === 'humidity') {
      return DEFAULT_THRESHOLDS_HUMIDITY.slice();
    }
    if (card_type === 'generic') {
      // No default color scale - user must configure thresholds for their specific sensor
      return [];
    }
    return getTemperatureThresholdsForUnit(unit).slice();
  }

  static getConfigElement() {
    return document.createElement('ha-weather-heatmap-card-editor');
  }

  static getStubConfig() {
    return { card_type: 'temperature', entity: '' };
  }

  // Home Assistant required method: receive hass object updates
  set hass(hass) {
    this._hass = hass;

    // The constructor sets _config to {}, so it is always an object here.
    // Auto-select wind thresholds based on detected unit (first time only, no custom
    // thresholds). Done before the connected check: HA sets hass before it connects the
    // card, and the first fetch (from connectedCallback) must already use the right scale.
    if (this._config.card_type === 'windspeed' &&
        !this._config._hasCustomThresholds &&
        !this._config._thresholdsInitialized) {
      // _getUnit() always returns a unit for wind (mph when the entity has none)
      const detectedUnit = this._getUnit();
      this._config.color_thresholds = getWindThresholdsForUnit(detectedUnit).slice();
      this._config._thresholdsInitialized = true;
      console.log(`Weather Heatmap: Auto-selected ${detectedUnit} thresholds`);
    }

    if (!this.isConnected) return;

    if (this._viewOffset === 0 && this._isDataStale()) {
      this._fetchHistoryData();
    }
  }

  // Home Assistant required method: return card height hint (legacy)
  getCardSize() {
    const rows = this._processedData ? this._processedData.rows.length : 12;
    const sizing = this._getEffectiveSizing();
    const cellHeightPx = parseFloat(sizing.cellHeight);  // setConfig validated it (10-200)
    // The daily high/low forecast row adds roughly one extra cell height.
    // Hourly forecast reuses the existing hourly cells, so it adds no height.
    const forecastPx = this._showForecastRow() ? cellHeightPx : 0;
    return Math.ceil((rows * cellHeightPx + forecastPx + 100) / 50);
  }

  // Home Assistant grid layout options (HA 2024.x+); suppresses the resize warning
  // and enables proper full-width / custom-size support in the Layout tab.
  // rows: 'auto' makes the card exactly as tall as its content. The row estimate used
  // above for masonry missed a wrapped title, the month label, the date row and the
  // footer, so the card below drew over this one (guide D7; same fix as heatmap #19).
  // Rows the user sets in the Layout tab still override 'auto'; the card then fills
  // that height (fill mode, _updateFill). Before, it kept its own height and ran
  // hundreds of px past a small slot (guide D7 rows sweep, 2026-11-30)
  getGridOptions() {
    return {
      columns: 12,
      rows: 'auto',
      min_columns: 6,
    };
  }

  connectedCallback() {
    if (this._config && this._hass) {
      this._clearAndSetInterval();
    }
    // Columns shrink to fit the card; a resize can make them too narrow (or wide enough
    // again) for their numbers. In fill mode a resize of the slot changes the cell height.
    // Guarded: the test environment has no ResizeObserver
    if (typeof ResizeObserver !== 'undefined') {
      this._resizeObserver = new ResizeObserver(() => {
        this._updateFill();
        this._updateValueFit();
      });
      this._resizeObserver.observe(this);
    }
  }

  disconnectedCallback() {
    if (this._interval) {
      clearInterval(this._interval);
      this._interval = null;
    }
    this._resizeObserver?.disconnect();
    this._resizeObserver = null;
  }

  // Hide the numbers (keep the colors) when a column is too narrow to show them. The
  // value stays in each cell's aria-label and tooltip. Guide D7: before this, columns
  // could not shrink below their numbers, so a long range ran past the card and
  // ha-card's overflow: hidden cut off the newest days
  _updateValueFit() {
    // No grid while loading, on an error, or before the first data
    const grid = this._content.querySelector('.data-grid');
    if (!grid) return;
    const width = grid.clientWidth;
    const sizing = this._getEffectiveSizing();
    const fontSize = parseFloat(sizing.cellFontSize);
    const padding = parseFloat(sizing.cellPadding);
    const cellHeight = parseFloat(sizing.cellHeight);
    let hide = false;
    // 0 = not laid out yet (hidden tab, first paint): keep the numbers
    if (width > 0) {
      const columns = this._processedData.dates.length;
      const gap = parseFloat(sizing.cellGap);
      const columnWidth = (width - gap * (columns - 1)) / columns;
      const texts = grid.parentElement.querySelectorAll('.cell .value, .forecast-high, .forecast-low');
      const widestChars = Math.max(0, ...[...texts].map((el) => el.textContent.trim().length));
      // Digits are about 0.6em wide; padding on both sides
      const needed = widestChars * fontSize * 0.6 + 2 * padding;
      // Too short as well: digits are about 0.75em tall. Only the smallest cells (the
      // 10-12px that cell_height and fill mode allow at the default font) lose them
      const tooShort = cellHeight - 2 * padding < fontSize * 0.75;
      hide = columnWidth < needed || tooShort;
    }
    this._content.classList.toggle('values-hidden', hide);
    this._updateLabelFit(sizing, fontSize, cellHeight);
  }

  // Time labels are one per row, as tall as a cell. In short rows (small cell_height, or
  // fill mode in a short slot) the text is taller than its row and runs into the next
  // label, so only every Nth is shown; the rest keep their place, hidden
  _updateLabelFit(sizing, fontSize, cellHeight) {
    const pitch = cellHeight + parseFloat(sizing.cellGap);
    // Text line of the label font (line-height: normal is about 1.2em)
    const stride = Math.max(1, Math.ceil((fontSize * 1.2) / pitch));
    this._content.querySelectorAll('.time-label').forEach((label, index) => {
      label.classList.toggle('thinned', index % stride !== 0);
    });
  }

  /*
   * Fill mode: size the cells so the card's content ends exactly at the bottom of its
   * slot. The slot height is fixed (rows from the Layout tab) and ha-card is stretched to
   * it by CSS (:host([fill])); every row of the grid and of the time labels is one
   * cell_height tall, so the leftover space divided by the row count is the change in
   * cell height. Everything else (header, month, dates, legend, footer) keeps its size,
   * so one step normally lands on it; a second checks. Cells stay within FILL_MIN_CELL_PX
   * to FILL_MAX_CELL_PX. Applied in place, without rebuilding the card.
   */
  _updateFill() {
    if (!this._fills() || !this._processedData) return;
    const rows = this._processedData.rows.length;
    if (rows < 1 || !this._content.querySelector('.data-grid')) return;
    for (let pass = 0; pass < 2; pass++) {
      const current = parseFloat(this._getEffectiveSizing().cellHeight);
      const wanted = current + this._fillLeftover() / rows;
      const target = Math.min(FILL_MAX_CELL_PX, Math.max(FILL_MIN_CELL_PX, wanted));
      if (Math.abs(target - current) * rows < FILL_TOLERANCE_PX) return;
      this._fillCellHeight = Math.round(target * 1000) / 1000;
      this._applyCellHeight();
    }
  }

  // Space left below the content inside ha-card (negative when the content runs past
  // it). Out-of-flow children (loading bar, tooltip) do not take up space.
  _fillLeftover() {
    const card = this._content;
    const top = card.getBoundingClientRect().top + card.clientTop;
    let bottom = top;
    for (const child of card.children) {
      const style = getComputedStyle(child);
      if (style.position === 'absolute' || style.position === 'fixed' || style.display === 'none') continue;
      bottom = Math.max(bottom, child.getBoundingClientRect().bottom + (parseFloat(style.marginBottom) || 0));
    }
    return (top + card.clientHeight) - bottom;
  }

  // Write the current cell height to the grid (the time labels read --cell-height)
  _applyCellHeight() {
    const cellHeight = this._getEffectiveSizing().cellHeight;
    this._content.style.setProperty('--cell-height', cellHeight);
    const dataGrid = this._content.querySelector('.data-grid');
    if (dataGrid) dataGrid.style.gridAutoRows = cellHeight;
    this._updateValueFit();
  }

  _clearAndSetInterval() {
    if (this._interval) {
      clearInterval(this._interval);
      this._interval = null;
    }
    this._fetchHistoryData();
    const intervalMs = this._config.refresh_interval * 1000;
    this._interval = setInterval(() => {
      if (this._viewOffset === 0) this._fetchHistoryData();
    }, intervalMs);
  }

  _isDataStale() {
    if (!this._historyData || !this._lastFetch) return true;
    return (Date.now() - this._lastFetch) > this._config.refresh_interval * 1000;
  }

  _getDataSource() {
    const source = this._config.data_source;
    if (source === 'history') return 'history';
    if (source === 'statistics') return 'statistics';
    // Auto: statistics first (minimum bucket is 1 hour, so pre-aggregated stats fit);
    // _fetchHistoryData falls back to history when the entity has none
    return 'statistics';
  }

  // Fetch historical data from Home Assistant
  async _fetchHistoryData() {
    // One fetch at a time. A request made meanwhile (paging, a saved edit, the timer)
    // runs when the current one ends, and that one's answer is not drawn: it is for
    // the window or config the card has just left.
    if (this._isLoading) {
      this._refetchPending = true;
      return;
    }

    this._isLoading = true;
    this._error = null;
    this._render();  // Show loading state

    const isWind = this._config.card_type === 'windspeed';
    const dataSource = this._getDataSource();
    console.log(`Weather Heatmap: Starting ${this._config.card_type} fetch using ${dataSource}...`);

    try {
      const now = new Date();
      let endTime;
      let partialBucketKey = null;

      if (this._viewOffset === 0) {
        endTime = new Date(now);
        const intervalHours = this._config.time_interval;
        const currentDateKey = getDateKey(now);
        const currentHourBucket = getHourBucket(now.getHours(), intervalHours);
        partialBucketKey = `${currentDateKey}_${currentHourBucket}`;
      } else {
        endTime = new Date(now);
        endTime.setDate(endTime.getDate() + this._viewOffset);
        endTime.setHours(23, 59, 59, 999);  // End of target day
      }

      const startTime = new Date(endTime);
      startTime.setDate(startTime.getDate() - this._config.days + 1);
      startTime.setHours(0, 0, 0, 0);  // Start of first day at midnight

      if (dataSource === 'statistics') {
        await this._fetchStatisticsData(startTime, endTime, partialBucketKey);
        // auto: a sensor without long-term statistics (no state_class) returns no rows;
        // use its recorder history instead of showing an empty card
        const primary = isWind ? this._historyData.speed : this._historyData.temperature;
        if (this._config.data_source === 'auto' && primary.length === 0) {
          console.log('Weather Heatmap: No statistics for this entity, falling back to history');
          await this._fetchHistoryApiData(startTime, endTime, partialBucketKey);
        }
      } else {
        await this._fetchHistoryApiData(startTime, endTime, partialBucketKey);
      }

      // Fetch daily forecast for future columns (temperature card, current view only).
      // A forecast failure must not break the historical heatmap, so it is best-effort.
      if (this._forecastActive()) {
        await this._fetchForecastData();
      } else {
        this._forecastData = null;
        this._forecastHourly = null;
      }

      this._isLoading = false;
      if (this._runPendingFetch()) return;
      this._lastFetch = Date.now();
      this._processData();
      this._render();

    } catch (error) {
      this._isLoading = false;
      if (this._runPendingFetch()) return;
      console.error('Weather Heatmap: Fetch error:', error);
      this._error = {
        message: `Failed to fetch ${isWind ? 'wind speed' : this._valueLabel().toLowerCase()} history`,
        details: error.message
      };
      this._render();
    }
  }

  // Starts the fetch requested while the last one was out; true when there was one
  _runPendingFetch() {
    if (!this._refetchPending) return false;
    this._refetchPending = false;
    this._fetchHistoryData();
    return true;
  }

  // Fetch data using the history/period REST API
  async _fetchHistoryApiData(startTime, endTime, partialBucketKey = null) {
    const startISO = startTime.toISOString();
    const endISO = endTime.toISOString();
    const isWind = this._config.card_type === 'windspeed';

    const primaryUrl = `history/period/${startISO}?` +
      `filter_entity_id=${this._config.entity}&` +
      `end_time=${endISO}&minimal_response&no_attributes`;

    const fetchPromises = [this._hass.callApi('GET', primaryUrl)];

    // Fetch direction data in parallel for wind cards
    if (isWind && this._config.direction_entity && this._config.show_direction) {
      const dirUrl = `history/period/${startISO}?` +
        `filter_entity_id=${this._config.direction_entity}&` +
        `end_time=${endISO}&minimal_response&no_attributes`;
      fetchPromises.push(this._hass.callApi('GET', dirUrl));
    }

    const fetchWithTimeout = (promise, timeoutMs = 30000) => Promise.race([
      promise,
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Request timeout after 30 seconds')), timeoutMs)
      )
    ]);

    const results = await fetchWithTimeout(Promise.all(fetchPromises));

    if (isWind) {
      this._historyData = {
        speed: results[0]?.[0] || [],
        direction: results[1] ? (results[1][0] || []) : [],
        startTime, endTime, partialBucketKey, dataSource: 'history'
      };
    } else {
      this._historyData = {
        temperature: results[0]?.[0] || [],
        startTime, endTime, partialBucketKey, dataSource: 'history'
      };
    }
  }

  // Fetch data using the recorder/statistics_during_period WebSocket API
  async _fetchStatisticsData(startTime, endTime, partialBucketKey = null) {
    const startISO = startTime.toISOString();
    const endISO = endTime.toISOString();
    const isWind = this._config.card_type === 'windspeed';

    const statisticIds = [this._config.entity];
    if (isWind && this._config.direction_entity && this._config.show_direction) {
      statisticIds.push(this._config.direction_entity);
    }

    const fetchWithTimeout = (promise, timeoutMs = 30000) => Promise.race([
      promise,
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Request timeout after 30 seconds')), timeoutMs)
      )
    ]);

    const statsResult = await fetchWithTimeout(
      this._hass.callWS({
        type: 'recorder/statistics_during_period',
        start_time: startISO,
        end_time: endISO,
        statistic_ids: statisticIds,
        period: 'hour',
      })
    );

    if (isWind) {
      const speedStats = statsResult[this._config.entity] || [];
      const directionStats = this._config.direction_entity
        ? (statsResult[this._config.direction_entity] || [])
        : [];

      // Store all three HA pre-computed stats per hourly bucket so the aggregation
      // toggle can switch between them without a refetch.
      const speedData = speedStats.map(stat => ({
        last_changed: stat.start,
        mean: stat.mean ?? null,
        max: stat.max ?? null,
        min: stat.min ?? null,
      })).filter(p => p.mean !== null || p.max !== null || p.min !== null);

      const directionData = directionStats.map(stat => ({
        last_changed: stat.start,
        state: String(stat.mean ?? ''),
      })).filter(p => p.state !== '' && p.state !== 'null');

      this._historyData = {
        speed: speedData, direction: directionData,
        startTime, endTime, partialBucketKey, dataSource: 'statistics'
      };
    } else {
      // Keep all three HA pre-computed stats per hourly bucket (as for wind), so the
      // Min/Max toggle shows the real hourly min/max rather than the min/max of the
      // hourly means
      const tempStats = statsResult[this._config.entity] || [];
      const tempData = tempStats.map(stat => ({
        last_changed: stat.start,
        mean: stat.mean ?? null,
        max: stat.max ?? null,
        min: stat.min ?? null,
      })).filter(p => p.mean !== null || p.max !== null || p.min !== null);

      this._historyData = {
        temperature: tempData,
        startTime, endTime, partialBucketKey, dataSource: 'statistics'
      };
    }
  }

  /**
   * Whether the forecast feature is active for the current view.
   * Forecast is a temperature-only feature and only shown on the current view
   * (offset 0) since it describes future days - browsing history hides it.
   * @returns {boolean}
   */
  _forecastActive() {
    return !!this._config.forecast_entity
      && this._config.card_type === 'temperature'
      && this._viewOffset === 0;
  }

  /**
   * Whether the hourly forecast mode is active. In this mode the appended future
   * day columns have their hourly cells filled with forecast temperatures.
   * @returns {boolean}
   */
  _hourlyForecast() {
    return this._forecastActive() && this._config.forecast_type === 'hourly';
  }

  /**
   * Whether the separate daily high/low forecast row should be rendered.
   * Only the 'daily' forecast type uses that row; hourly forecast uses the grid cells.
   * @returns {boolean}
   */
  _showForecastRow() {
    return this._forecastActive() && this._config.forecast_type === 'daily';
  }

  /**
   * Fetch the forecast from the configured weather entity via the
   * weather.get_forecasts service. Daily forecast is stored as a
   * dateKey -> {high, low, condition} map; hourly forecast is bucketed into the
   * grid's time buckets as a `${dateKey}_${hourBucket}` -> {temperature, condition} map.
   * Best-effort: any failure logs a warning and clears forecast data without
   * disrupting the historical heatmap.
   */
  async _fetchForecastData() {
    const entityId = this._config.forecast_entity;
    const isHourly = this._config.forecast_type === 'hourly';
    try {
      const fetchWithTimeout = (promise, timeoutMs = 30000) => Promise.race([
        promise,
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error('Forecast request timeout after 30 seconds')), timeoutMs)
        )
      ]);

      // weather.get_forecasts returns { <entity_id>: { forecast: [ {datetime, temperature, templow, condition}, ... ] } }
      const result = await fetchWithTimeout(this._hass.callWS({
        type: 'call_service',
        domain: 'weather',
        service: 'get_forecasts',
        service_data: { type: isHourly ? 'hourly' : 'daily' },
        target: { entity_id: entityId },
        return_response: true,
      }));

      const forecastList = result?.response?.[entityId]?.forecast || [];
      const offset = this._config.forecast_offset;

      if (isHourly) {
        this._forecastHourly = this._bucketHourlyForecast(forecastList);
        this._forecastData = null;
      } else {
        const forecastMap = {};
        forecastList.forEach(item => {
          if (!item.datetime) return;
          const dateKey = getDateKey(new Date(item.datetime));
          forecastMap[dateKey] = {
            // 'temperature' is the daily high, 'templow' is the daily low
            high: item.temperature != null ? item.temperature + offset : null,
            low: item.templow != null ? item.templow + offset : null,
            condition: item.condition || null,
          };
        });
        this._forecastData = forecastMap;
        this._forecastHourly = null;
      }
    } catch (error) {
      console.warn('Weather Heatmap: Forecast fetch failed:', error.message);
      this._forecastData = null;
      this._forecastHourly = null;
    }
  }

  /**
   * Bucket an hourly forecast list into the same time buckets the heatmap grid uses,
   * so forecast temperatures line up with the hourly rows. Multiple forecast hours
   * that land in one bucket (when time_interval > 1) are averaged.
   * @param {Array} forecastList - hourly forecast items with datetime/temperature/condition
   * @returns {Object} map of `${dateKey}_${hourBucket}` -> { temperature, condition }
   */
  _bucketHourlyForecast(forecastList) {
    const intervalHours = this._config.time_interval;
    const buckets = {};

    forecastList.forEach(item => {
      if (!item.datetime || item.temperature === null || item.temperature === undefined) return;
      const timestamp = new Date(item.datetime);
      const dateKey = getDateKey(timestamp);
      const hourBucket = getHourBucket(timestamp.getHours(), intervalHours);
      const key = `${dateKey}_${hourBucket}`;

      if (!buckets[key]) buckets[key] = { sum: 0, count: 0, condition: null };
      buckets[key].sum += item.temperature + this._config.forecast_offset;
      buckets[key].count += 1;
      // Keep the condition from the first forecast hour that falls in the bucket
      if (buckets[key].condition === null && item.condition) buckets[key].condition = item.condition;
    });

    const map = {};
    Object.keys(buckets).forEach(key => {
      const bucket = buckets[key];
      map[key] = {
        // A bucket exists only once a forecast hour with a temperature landed in it
        temperature: bucket.sum / bucket.count,
        condition: bucket.condition,
      };
    });
    return map;
  }

  // Process raw history data into grid structure
  _processData() {
    if (!this._historyData) {
      this._processedData = null;
      return;
    }

    if (this._config.card_type === 'windspeed') {
      this._processWindData();
    } else {
      this._processTemperatureData();
    }
  }

  _processTemperatureData() {
    const { temperature, startTime, partialBucketKey, dataSource } = this._historyData;
    const intervalHours = this._config.time_interval;
    const rowsPerDay = 24 / intervalHours;
    // setConfig always sets the mode. Statistics rows carry mean/min/max: read the
    // field for the active mode.
    const activeMode = this._activeAggregationMode;
    const statField = { average: 'mean', max: 'max', min: 'min' }[activeMode];
    const isStatistics = dataSource === 'statistics';

    // Build grid using running statistics (O(1) memory per bucket)
    const grid = {};

    temperature.forEach(point => {
      const timestamp = new Date(point.last_changed || point.last_updated);
      const dateKey = getDateKey(timestamp);
      const hourKey = getHourBucket(timestamp.getHours(), intervalHours);
      const key = `${dateKey}_${hourKey}`;

      if (!grid[key]) grid[key] = { sum: 0, count: 0, min: null, max: null };

      const value = isStatistics
        ? parseFloat(point[statField] ?? point.mean ?? '')
        : parseFloat(point.state);
      if (!isNaN(value)) {
        grid[key].sum += value;
        grid[key].count += 1;
        grid[key].min = grid[key].min === null ? value : Math.min(grid[key].min, value);
        grid[key].max = grid[key].max === null ? value : Math.max(grid[key].max, value);
      }
    });

    // Calculate aggregated value per bucket based on active aggregation mode.
    // Uses _activeAggregationMode (runtime) so the user can toggle without a refetch.
    Object.keys(grid).forEach(key => {
      const bucket = grid[key];
      if (bucket.count > 0) {
        switch (activeMode) {
          case 'min': bucket.temperature = bucket.min; break;
          case 'max': bucket.temperature = bucket.max; break;
          default:    bucket.temperature = bucket.sum / bucket.count; break;
        }
      } else {
        bucket.temperature = null;
      }
    });

    const dates = this._buildDates(startTime);
    const rows = [];
    let allTemperatures = [];

    // Forecast columns are the future days appended after the historical days.
    // In 'daily' mode their hourly cells carry no data and render blank (the daily
    // high/low is shown in the forecast row). In 'hourly' mode the cells are filled
    // with forecast temperatures, rendered dimmer than live data.
    const forecastActive = this._forecastActive();
    const hourlyForecast = this._hourlyForecast() ? this._forecastHourly : null;
    const historyColumnCount = this._config.days;
    // Today is the last historical column; live data only covers it up to "now".
    // In hourly forecast mode, its remaining future hours are forward-filled from
    // the forecast so today joins seamlessly with the appended forecast columns.
    const todayColumnIndex = historyColumnCount - 1;
    const nowMs = Date.now();

    // The current (partial) hourly bucket often has no aggregated reading yet - the
    // statistics API only finalizes an hour once it completes, so the in-progress
    // bucket comes back empty. Fall back to the entity's live state so the current
    // bucket shows the latest value instead of a blank cell.
    let liveTemperature = null;
    if (partialBucketKey) {
      const liveState = this._hass?.states?.[this._config.entity]?.state;
      const parsedLive = parseFloat(liveState);
      if (!isNaN(parsedLive)) liveTemperature = parsedLive;
    }

    for (let h = 0; h < rowsPerDay; h++) {
      const hour = h * intervalHours;
      const row = {
        hour,
        label: formatHourLabel(hour, this._config.time_format),
        cells: dates.map((date, colIndex) => {
          const dateKey = getDateKey(date);
          const key = `${dateKey}_${hour}`;
          const isForecastCol = forecastActive && colIndex >= historyColumnCount;

          // Forecast columns: use the hourly forecast value in hourly mode,
          // otherwise leave blank (daily mode shows high/low in the forecast row).
          if (isForecastCol) {
            const forecast = hourlyForecast ? hourlyForecast[key] : null;
            const forecastTemp = forecast ? forecast.temperature : null;
            return {
              date,
              temperature: forecastTemp,
              hasData: forecastTemp !== null,
              isPartial: false,
              isForecast: true,
            };
          }

          const bucket = grid[key];
          const cell = {
            date,
            temperature: bucket?.temperature ?? null,
            hasData: bucket && bucket.temperature !== null,
            isPartial: partialBucketKey && key === partialBucketKey,
            isForecast: false
          };

          // Partial (current) bucket with no aggregated reading yet: use the live
          // entity state so the in-progress hour shows the current value.
          if (cell.isPartial && !cell.hasData && liveTemperature !== null) {
            cell.temperature = liveTemperature;
            cell.hasData = true;
          }

          // Forward-fill today's remaining hours with hourly forecast values so the
          // current day is continuous. Only future, still-empty buckets are filled;
          // real/live readings and past gaps are left untouched.
          if (hourlyForecast && !cell.hasData && colIndex === todayColumnIndex) {
            const bucketTime = new Date(date);
            bucketTime.setHours(hour, 0, 0, 0);
            if (bucketTime.getTime() > nowMs) {
              const forecast = hourlyForecast[key];
              if (forecast && forecast.temperature !== null) {
                cell.temperature = forecast.temperature;
                cell.hasData = true;
                cell.isForecast = true;
              }
            }
          }

          // Live/historical temperatures drive the color scale; forecast fills do not.
          if (cell.temperature !== null && !cell.isForecast) allTemperatures.push(cell.temperature);
          return cell;
        })
      };
      rows.push(row);
    }

    // Optional gap filling: forward-fill last known value into empty past buckets per column.
    // Future buckets (beyond "now") are intentionally left empty.
    if (this._config.fill_gaps) {
      const now = Date.now();
      for (let colIndex = 0; colIndex < dates.length; colIndex++) {
        let lastKnownTemp = null;
        for (let rowIndex = 0; rowIndex < rows.length; rowIndex++) {
          const row = rows[rowIndex];
          const cell = row.cells[colIndex];

          // Reconstruct the bucket's start time to check if it is in the past
          const bucketTime = new Date(cell.date);
          bucketTime.setHours(row.hour, 0, 0, 0);
          const isFuture = bucketTime.getTime() > now;

          if (cell.hasData) {
            lastKnownTemp = cell.temperature;
          } else if (!isFuture && lastKnownTemp !== null) {
            cell.temperature = lastKnownTemp;
            cell.hasData = true;
            cell.isFilled = true;
          }
        }
      }
    }

    // Filter rows by start_hour/end_hour configuration
    const filteredRows = rows.filter(row => this._shouldDisplayRow(row.hour));

    // Recalculate statistics from filtered rows only.
    // Forecast cells are excluded so Min/Max/Avg reflect measured history only.
    allTemperatures = [];
    filteredRows.forEach(row => {
      row.cells.forEach(cell => {
        if (cell.temperature !== null && !cell.isForecast) allTemperatures.push(cell.temperature);
      });
    });

    const stats = {
      min: allTemperatures.length > 0 ? Math.min(...allTemperatures) : 0,
      max: allTemperatures.length > 0 ? Math.max(...allTemperatures) : 0,
      avg: allTemperatures.length > 0
        ? allTemperatures.reduce((a, b) => a + b, 0) / allTemperatures.length : 0
    };

    this._processedData = { rows: filteredRows, dates, stats };
  }

  _processWindData() {
    const { speed, direction, startTime, partialBucketKey, dataSource } = this._historyData;
    const intervalHours = this._config.time_interval;
    const rowsPerDay = 24 / intervalHours;
    const activeMode = this._activeAggregationMode;  // always set by setConfig
    const isStatistics = dataSource === 'statistics';

    // Maps toggle mode to the HA statistics field name (statistics path only)
    const modeToStatField = { average: 'mean', max: 'max', min: 'min' };
    const statField = modeToStatField[activeMode];

    const grid = {};

    // Process speed data.
    // Statistics path: each point covers exactly one HA hourly bucket with pre-computed
    //   mean/max/min - select the relevant field so toggling modes needs no refetch.
    // History path: multiple raw readings may fall in one bucket - track all stats so
    //   any aggregation mode can be applied without re-fetching.
    speed.forEach(point => {
      const timestamp = new Date(point.last_changed || point.last_updated);
      const dateKey = getDateKey(timestamp);
      const hourKey = getHourBucket(timestamp.getHours(), intervalHours);
      const key = `${dateKey}_${hourKey}`;

      if (!grid[key]) grid[key] = { sum: 0, count: 0, min: null, max: null, directions: [] };

      const value = isStatistics
        ? parseFloat(point[statField] ?? point.mean ?? '')
        : parseFloat(point.state);

      if (!isNaN(value)) {
        grid[key].sum += value;
        grid[key].count += 1;
        grid[key].min = grid[key].min === null ? value : Math.min(grid[key].min, value);
        grid[key].max = grid[key].max === null ? value : Math.max(grid[key].max, value);
      }
    });

    // Process direction data - collect all readings per bucket for circular averaging
    if (direction && direction.length > 0) {
      direction.forEach(point => {
        const timestamp = new Date(point.last_changed || point.last_updated);
        const dateKey = getDateKey(timestamp);
        const hourKey = getHourBucket(timestamp.getHours(), intervalHours);
        const key = `${dateKey}_${hourKey}`;

        if (grid[key]) {
          const value = parseFloat(point.state);
          if (!isNaN(value)) grid[key].directions.push(value);
        }
      });
    }

    // Compute final speed and direction for each bucket.
    // Both history and statistics paths apply the same aggregation logic.
    // With time_interval > 1, multiple HA hourly stat buckets may land in the same
    // heatmap cell (e.g. time_interval: 2 gives two hourly stats per cell), so the
    // statistics path must aggregate just like the history path does.
    Object.keys(grid).forEach(key => {
      const bucket = grid[key];
      if (bucket.count > 0) {
        switch (activeMode) {
          case 'min':     bucket.speed = bucket.min; break;
          case 'average': bucket.speed = bucket.sum / bucket.count; break;
          default:        bucket.speed = bucket.max; break;  // 'max' is wind default
        }
      } else {
        bucket.speed = null;
      }
      bucket.avgDirection = bucket.directions.length > 0
        ? averageDirection(bucket.directions)
        : null;
    });

    const dates = this._buildDates(startTime);
    const rows = [];
    const allSpeeds = [];

    // The current (partial) hourly bucket often has no aggregated reading yet - the
    // statistics API only finalizes an hour once it completes, so the in-progress
    // bucket comes back empty. Fall back to the entity's live state so the current
    // bucket shows the latest value instead of a blank cell. Direction, when a
    // direction_entity is configured, is filled from its live state too.
    let liveSpeed = null;
    let liveDirection = null;
    if (partialBucketKey) {
      const parsedSpeed = parseFloat(this._hass?.states?.[this._config.entity]?.state);
      if (!isNaN(parsedSpeed)) liveSpeed = parsedSpeed;
      if (this._config.direction_entity) {
        const parsedDirection = parseFloat(this._hass?.states?.[this._config.direction_entity]?.state);
        if (!isNaN(parsedDirection)) liveDirection = parsedDirection;
      }
    }

    for (let h = 0; h < rowsPerDay; h++) {
      const hour = h * intervalHours;
      const row = {
        hour,
        label: formatHourLabel(hour, this._config.time_format),
        cells: dates.map(date => {
          const dateKey = getDateKey(date);
          const key = `${dateKey}_${hour}`;
          const bucket = grid[key];
          const cell = {
            date,
            speed: bucket?.speed ?? null,
            direction: bucket?.avgDirection ?? null,
            hasData: bucket && bucket.speed !== null,
            isPartial: partialBucketKey && key === partialBucketKey
          };

          // Partial (current) bucket with no aggregated reading yet: use the live
          // entity state so the in-progress hour shows the current value.
          if (cell.isPartial && !cell.hasData && liveSpeed !== null) {
            cell.speed = liveSpeed;
            if (cell.direction === null) cell.direction = liveDirection;
            cell.hasData = true;
          }

          if (cell.speed !== null) allSpeeds.push(cell.speed);
          return cell;
        })
      };
      rows.push(row);
    }

    // Optional gap filling: forward-fill last known value into empty past buckets per column.
    // Future buckets (beyond "now") are intentionally left empty.
    if (this._config.fill_gaps) {
      const now = Date.now();
      for (let colIndex = 0; colIndex < dates.length; colIndex++) {
        let lastKnownSpeed = null;
        let lastKnownDirection = null;
        for (let rowIndex = 0; rowIndex < rows.length; rowIndex++) {
          const row = rows[rowIndex];
          const cell = row.cells[colIndex];

          const bucketTime = new Date(cell.date);
          bucketTime.setHours(row.hour, 0, 0, 0);
          const isFuture = bucketTime.getTime() > now;

          if (cell.hasData) {
            lastKnownSpeed = cell.speed;
            lastKnownDirection = cell.direction;
          } else if (!isFuture && lastKnownSpeed !== null) {
            cell.speed = lastKnownSpeed;
            cell.direction = lastKnownDirection;
            cell.hasData = true;
            cell.isFilled = true;
            allSpeeds.push(cell.speed);
          }
        }
      }
    }

    const stats = {
      min: allSpeeds.length > 0 ? Math.min(...allSpeeds) : 0,
      max: allSpeeds.length > 0 ? Math.max(...allSpeeds) : 0,
      avg: allSpeeds.length > 0
        ? allSpeeds.reduce((a, b) => a + b, 0) / allSpeeds.length : 0
    };

    this._processedData = { rows, dates, stats };
  }

  // Build array of date objects for grid columns.
  // When forecast is active, additional future day columns are appended after the
  // historical days so the grid spans a continuous past -> future timeline.
  _buildDates(startTime) {
    const dates = [];
    const totalDays = this._config.days + (this._forecastActive() ? this._config.forecast_days : 0);
    for (let d = 0; d < totalDays; d++) {
      const date = new Date(startTime);
      date.setDate(date.getDate() + d);
      dates.push(date);
    }
    return dates;
  }

  // Check if a temperature row hour falls within the configured display range
  _shouldDisplayRow(rowHour) {
    const startHour = this._config.start_hour;
    const endHour = this._config.end_hour;
    if (startHour <= endHour) {
      // Normal range (e.g., 8-17)
      return rowHour >= startHour && rowHour <= endHour;
    }
    // Wrap-around range (e.g., 22-5 crosses midnight)
    return rowHour >= startHour || rowHour <= endHour;
  }

  // Selector that finds the same control after a re-render, or null if the element
  // has nothing stable to match on
  _focusKeyOf(el) {
    if (!el) return null;
    if (el.dataset.action) return `[data-action="${el.dataset.action}"]`;
    if (el.dataset.direction) return `[data-direction="${el.dataset.direction}"]`;
    if (el.dataset.date) {
      const kind = el.classList.contains('forecast-cell') ? '.forecast-cell' : '.cell';
      return `${kind}[data-date="${CSS.escape(el.dataset.date)}"]`;
    }
    return null;
  }

  // Main render method
  _render() {
    if (!this._config || !this._hass) return;

    // innerHTML replaces every element, so focus would drop to the page after each
    // navigation, aggregation toggle or data refresh. Note the focused control first.
    const focusKey = this._focusKeyOf(this.shadowRoot.activeElement);

    this._content.innerHTML = `
      ${this._isLoading ? '<div class="loading-bar"></div>' : ''}
      <div class="card-header">
        ${this._config.show_title ? `<span class="title">${escapeHtml(this._config.title)}</span>` : ''}
        ${this._renderNavControls()}
      </div>

      ${this._error ? this._renderError() : ''}
      ${this._processedData && !this._error ? this._renderGrid() : ''}
      ${this._processedData && !this._error && this._config.show_legend ? this._renderLegend() : ''}
      ${this._processedData && !this._error && this._config.show_footer ? this._renderFooter() : ''}
    `;

    this._content.classList.toggle('compact-header', !!this._config.compact_header);

    if (this._processedData) {
      // Column count includes appended forecast days when forecast is active.
      const columnCount = this._processedData.dates.length;
      this._content.style.setProperty('--days-count', columnCount);
      const sizing = this._getEffectiveSizing();
      this._content.style.setProperty('--cell-height', sizing.cellHeight);
      // minmax(0, ...): a column may shrink below its numbers so the grid always fits the
      // card (_updateValueFit hides numbers that no longer fit). cell_width is the most a
      // column takes
      const columnTrack = `minmax(0, ${sizing.cellWidth})`;
      this._content.style.setProperty('--cell-width', columnTrack);
      this._content.style.setProperty('--cell-padding', sizing.cellPadding);
      this._content.style.setProperty('--cell-gap', sizing.cellGap);
      this._content.style.setProperty('--cell-font-size', sizing.cellFontSize);
      // Rounded corners only make sense with a visible gap; when gap is 0
      // the curved edges of adjacent cells reveal the card background and look like lines.
      const gapIsZero = parseFloat(sizing.cellGap) === 0;
      this._content.style.setProperty('--cell-border-radius', this._config.rounded_corners && !gapIsZero ? '6px' : '0');

      // Apply sizing directly on the grid element in addition to CSS variables,
      // in case CSS variable inheritance through ha-card is unreliable.
      const dataGrid = this._content.querySelector('.data-grid');
      if (dataGrid) {
        dataGrid.style.gap = sizing.cellGap;
        dataGrid.style.gridAutoRows = sizing.cellHeight;
        dataGrid.style.gridTemplateColumns = `repeat(${columnCount}, ${columnTrack})`;
      }
      this._updateValueFit();
      // The content was just rebuilt (new data, navigation, a toggle): refit it to the slot
      this._updateFill();
    }

    // Put focus back on the same control. A nav button can come back disabled (Next at
    // the current period) or hidden (Current once you are back at today), so focus() does
    // nothing; then fall back to Previous so focus stays in the card.
    if (focusKey) {
      this._content.querySelector(focusKey)?.focus();
      if (!this._content.contains(this.shadowRoot.activeElement)) {
        this._content.querySelector('[data-direction="back"]')?.focus();
      }
    }
  }

  _renderNavControls() {
    const canGoForward = this._viewOffset < 0;
    const showCurrentButton = this._viewOffset < 0;
    const dateRange = this._getDateRangeLabel();
    return `
      <div class="nav-controls">
        <button class="nav-btn" data-direction="back" aria-label="Previous period">&#8592;</button>
        <span class="date-range">${dateRange}</span>
        <button class="nav-btn" data-direction="forward"
                ${canGoForward ? '' : 'disabled'}
                aria-label="Next period">&#8594;</button>
        <button class="nav-btn-current ${showCurrentButton ? '' : 'hidden'}"
                data-direction="current"
                aria-label="Jump to current"
                ${showCurrentButton ? '' : 'aria-hidden="true"'}>Current</button>
        ${this._renderAggregationToggle()}
      </div>
    `;
  }

  /**
   * Render the aggregation mode toggle button (non-wind cards only).
   * Shows the current mode (Avg/Min/Max) and cycles on click.
   * A non-default mode is highlighted so the user knows they are not viewing averages.
   * @returns {string} HTML string for the toggle button
   */
  _renderAggregationToggle() {
    const AGG_LABELS = { average: 'Avg', min: 'Min', max: 'Max' };
    const mode = this._activeAggregationMode;
    const label = AGG_LABELS[mode];
    return `
      <button class="nav-btn-current"
              data-action="toggle-aggregation"
              title="Switch aggregation mode (current: ${mode})"
              aria-label="Switch aggregation mode, currently ${mode}">${label}</button>
    `;
  }

  _getDateRangeLabel() {
    if (!this._processedData) return '';
    const { dates } = this._processedData;
    const start = dates[0];
    const end = dates[dates.length - 1];
    const formatOpts = { month: 'short', day: 'numeric' };
    return `${start.toLocaleDateString(undefined, formatOpts)} - ${end.toLocaleDateString(undefined, formatOpts)}`;
  }

  _renderError() {
    return `
      <div class="error-message">
        <div class="error-icon" aria-hidden="true">!</div>
        <div class="error-text">
          <strong>${escapeHtml(this._error.message)}</strong>
          <div class="error-details">${escapeHtml(this._error.details)}</div>
        </div>
      </div>
    `;
  }

  _renderGrid() {
    const { rows, dates } = this._processedData;
    const firstDate = dates[0];
    const lastDate = dates[dates.length - 1];
    const sameMonth = firstDate.getMonth() === lastDate.getMonth() && firstDate.getFullYear() === lastDate.getFullYear();
    let monthName;
    if (sameMonth) {
      monthName = firstDate.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
    } else if (firstDate.getFullYear() === lastDate.getFullYear()) {
      // Same year, different months: "April - June 2026"
      const firstMonth = firstDate.toLocaleDateString(undefined, { month: 'long' });
      const lastMonthYear = lastDate.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
      monthName = `${firstMonth} - ${lastMonthYear}`;
    } else {
      // Different years: "December 2025 - June 2026"
      const firstMonthYear = firstDate.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
      const lastMonthYear = lastDate.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
      monthName = `${firstMonthYear} - ${lastMonthYear}`;
    }
    const todayKey = new Date().toDateString();
    const dateHeaders = dates.map(date => {
      const isToday = date.toDateString() === todayKey;
      return `<div class="date-header${isToday ? ' today' : ''}">${date.getDate()}</div>`;
    }).join('');
    const timeLabels = rows.map(row => `<div class="time-label">${row.label}</div>`).join('');
    const dataCells = rows.map(row => row.cells.map(cell => this._renderCell(cell)).join('')).join('');

    const monthHeader = this._config.show_month_year
      ? `<div class="month-header">${monthName}</div>`
      : '';

    // The daily high/low forecast row sits between the date headers and the hourly
    // grid, aligned to the future day columns. Only rendered in 'daily' forecast
    // mode; 'hourly' mode fills the grid cells instead of using a separate row.
    const showForecastRow = this._showForecastRow();
    const forecastSection = showForecastRow
      ? `<div class="forecast-spacer"></div>
         <div class="forecast-row">${this._renderForecastRow(dates)}</div>`
      : '';

    return `
      <div class="heatmap-grid">
        ${monthHeader}
        <div class="grid-wrapper${showForecastRow ? ' has-forecast' : ''}">
          <div class="date-header-spacer"></div>
          <div class="date-headers">${dateHeaders}</div>
          ${forecastSection}
          <div class="time-labels">${timeLabels}</div>
          <div class="data-grid">${dataCells}</div>
        </div>
      </div>
    `;
  }

  /**
   * Render the forecast row: one cell per grid column, aligned to the columns
   * of the hourly grid. Historical columns render empty placeholders; future
   * (forecast) columns show the daily condition icon and high/low temperature.
   * @param {Array<Date>} dates - Full column date list (historical + forecast)
   * @returns {string} HTML string for the forecast row cells
   */
  _renderForecastRow(dates) {
    const historyColumnCount = this._config.days;
    const decimals = this._config.decimals;
    const degree = this._config.show_degree_symbol ? '°' : '';

    // Today is the last historical column; the forecast covers it too, so render
    // forecast cells from today's column onward. Earlier historical columns stay empty.
    const firstForecastColumn = historyColumnCount - 1;

    return dates.map((date, colIndex) => {
      // Past historical columns have no forecast - keep an empty cell to preserve column width
      if (colIndex < firstForecastColumn) {
        return '<div class="forecast-cell empty"></div>';
      }

      const dateKey = getDateKey(date);
      const forecast = this._forecastData ? this._forecastData[dateKey] : null;
      if (!forecast || (forecast.high === null && forecast.low === null)) {
        return '<div class="forecast-cell empty"></div>';
      }

      // Tint the cell by the day's high using the same threshold scale as the heatmap
      let styleAttr = '';
      if (forecast.high !== null) {
        const bgColor = getColorForValue(
          forecast.high,
          this._config.color_thresholds,
          this._config.interpolate_colors,
          this._config.color_interpolation
        );
        const textColor = getContrastTextColor(bgColor);
        styleAttr = ` style="background-color: ${escapeHtml(bgColor)}; color: ${textColor}"`;
      }

      const iconName = forecast.condition ? getWeatherConditionIcon(forecast.condition) : null;
      const iconHtml = iconName
        ? `<ha-icon class="forecast-icon" icon="${iconName}"></ha-icon>`
        : '';
      const highStr = forecast.high !== null ? `${forecast.high.toFixed(decimals)}${degree}` : '-';
      const lowStr = forecast.low !== null ? `${forecast.low.toFixed(decimals)}${degree}` : '-';
      // The condition comes from the weather integration: escape it for the attribute
      const conditionLabel = forecast.condition ? ` ${escapeHtml(forecast.condition)}` : '';

      return `
        <div class="forecast-cell"
             data-forecast="true"
             data-date="${date.toISOString()}"
             tabindex="0"
             role="button"
             aria-label="Forecast${conditionLabel}, high ${highStr}, low ${lowStr}"${styleAttr}>
          ${iconHtml}
          <span class="forecast-high">${highStr}</span>
          <span class="forecast-low">${lowStr}</span>
        </div>
      `;
    }).join('');
  }

  _renderCell(cell) {
    if (this._config.card_type === 'windspeed') {
      return this._renderWindCell(cell);
    }
    return this._renderTemperatureCell(cell);
  }

  _renderTemperatureCell(cell) {
    // Forecast columns with no value render as a blank, non-interactive cell.
    // This covers all daily-mode forecast columns and any hourly-mode bucket the
    // forecast does not cover (e.g. beyond the weather entity's hourly range).
    if (cell.isForecast && !cell.hasData) {
      return `<div class="cell forecast-blank"></div>`;
    }
    if (!cell.hasData) {
      return `<div class="cell no-data"><span class="value">-</span></div>`;
    }

    const bgColor = getColorForValue(
      cell.temperature,
      this._config.color_thresholds,
      this._config.interpolate_colors,
      this._config.color_interpolation
    );
    const textColor = getContrastTextColor(bgColor);
    const decimals = this._config.decimals;
    const partialIndicator = cell.isPartial ? '*' : '';
    const partialLabel = cell.isPartial ? ' (in progress)' : '';
    const filledLabel = cell.isFilled ? ' (estimated)' : '';
    const forecastLabel = cell.isForecast ? ' (forecast)' : '';

    let cellClass = 'cell';
    if (cell.isPartial) cellClass += ' partial';
    // Apply filled styling only when fill_gaps_style is 'dimmed' (default); 'none' renders like real data
    if (cell.isFilled && this._config.fill_gaps_style !== 'none') cellClass += ' filled';
    if (cell.isForecast) cellClass += ' forecast';

    // Dim forecast cells relative to live data. opacity = 1 - forecast_dim,
    // so forecast_dim 0.5 renders forecast cells at half opacity.
    const forecastStyle = cell.isForecast
      ? ` opacity: ${(1 - this._config.forecast_dim).toFixed(3)};`
      : '';

    return `
      <div class="${cellClass}"
           style="background-color: ${escapeHtml(bgColor)}; color: ${textColor};${forecastStyle}"
           data-value="${cell.temperature}"
           data-date="${cell.date.toISOString()}"
           data-partial="${cell.isPartial ? 'true' : 'false'}"
           data-filled="${cell.isFilled ? 'true' : 'false'}"
           data-forecast="${cell.isForecast ? 'true' : 'false'}"
           tabindex="0"
           role="button"
           aria-label="${this._valueLabel()} ${cell.temperature.toFixed(decimals)}${partialLabel}${filledLabel}${forecastLabel}">
        <span class="value">${cell.temperature.toFixed(decimals)}${partialIndicator}</span>
      </div>
    `;
  }

  _renderWindCell(cell) {
    if (!cell.hasData) {
      return `<div class="cell no-data"><span class="value">-</span></div>`;
    }

    const bgColor = getColorForValue(
      cell.speed,
      this._config.color_thresholds,
      this._config.interpolate_colors,
      this._config.color_interpolation
    );
    const textColor = getContrastTextColor(bgColor);
    const directionStr = this._config.show_direction
      ? formatDirection(cell.direction, this._config.direction_format)
      : '';
    const partialIndicator = cell.isPartial ? '*' : '';
    const partialLabel = cell.isPartial ? ' (in progress)' : '';
    const filledLabel = cell.isFilled ? ' (estimated)' : '';

    let cellClass = 'cell';
    if (cell.isPartial) cellClass += ' partial';
    // Apply filled styling only when fill_gaps_style is 'dimmed' (default); 'none' renders like real data
    if (cell.isFilled && this._config.fill_gaps_style !== 'none') cellClass += ' filled';

    return `
      <div class="${cellClass}"
           style="background-color: ${escapeHtml(bgColor)}; color: ${textColor}"
           data-value="${cell.speed}"
           data-direction="${cell.direction !== null ? cell.direction : ''}"
           data-date="${cell.date.toISOString()}"
           data-partial="${cell.isPartial ? 'true' : 'false'}"
           data-filled="${cell.isFilled ? 'true' : 'false'}"
           tabindex="0"
           role="button"
           aria-label="Wind speed ${cell.speed.toFixed(this._config.decimals)}${partialLabel}${filledLabel}">
        <span class="value">${cell.speed.toFixed(this._config.decimals)}${partialIndicator}</span>
        ${directionStr ? `<span class="direction">${directionStr}</span>` : ''}
      </div>
    `;
  }

  _renderLegend() {
    const thresholds = this._config.color_thresholds;
    if (!thresholds || thresholds.length === 0) return '';

    const unit = this._getUnit();
    const interpolate = this._config.interpolate_colors;
    const method = this._config.color_interpolation;
    const isWind = this._config.card_type === 'windspeed';

    if (isWind) {
      // Wind: logarithmic-ish scaling anchored to max value or 75 (whichever is larger)
      const maxValue = thresholds[thresholds.length - 1].value;
      const denominator = Math.max(maxValue, 75);
      const gradientStops = thresholds.map(t => {
        const percent = Math.min((t.value / denominator) * 100, 100);
        return `${escapeHtml(t.color)} ${percent.toFixed(0)}%`;
      }).join(', ');

      const MIN_LABEL_SPACING = 8;
      let lastLabelPct = -Infinity;
      const labelHtml = thresholds.map((t, i) => {
        const pct = Math.min((t.value / denominator) * 100, 100);
        if (pct - lastLabelPct < MIN_LABEL_SPACING) return '';
        lastLabelPct = pct;
        const isLast = i === thresholds.length - 1;
        return `<span style="position:absolute; left:${pct.toFixed(1)}%;">${escapeHtml(t.value)}${isLast ? '+' : ''}</span>`;
      }).join('');

      return `
        <div class="legend">
          <div class="legend-bar" style="background: linear-gradient(to right, ${gradientStops});"></div>
          <div class="legend-labels" style="position:relative;">${labelHtml}</div>
        </div>
      `;
    } else {
      // Temperature: proportional scaling across the threshold value range
      const minVal = thresholds[0].value;
      const maxVal = thresholds[thresholds.length - 1].value;
      const range = maxVal - minVal || 1;

      let gradientStops;
      if (interpolate && thresholds.length >= 2) {
        const stops = [];
        for (let i = 0; i <= 20; i++) {
          const t = i / 20;
          const value = minVal + t * range;
          const color = getColorForValue(value, thresholds, true, method);
          stops.push(`${escapeHtml(color)} ${(t * 100).toFixed(1)}%`);
        }
        gradientStops = stops.join(', ');
      } else {
        const stops = [];
        for (let i = 0; i < thresholds.length; i++) {
          const current = thresholds[i];
          const pct = ((current.value - minVal) / range) * 100;
          stops.push(`${escapeHtml(current.color)} ${pct.toFixed(1)}%`);
          if (i < thresholds.length - 1) {
            const next = thresholds[i + 1];
            const nextPct = ((next.value - minVal) / range) * 100;
            stops.push(`${escapeHtml(current.color)} ${nextPct.toFixed(1)}%`);
          }
        }
        gradientStops = stops.join(', ');
      }

      // Label positioning with collision detection to avoid crowding
      const MIN_LABEL_SPACING = 8;
      let lastLabelPct = -Infinity;
      const labels = thresholds.map(t => {
        const pct = ((t.value - minVal) / range) * 100;
        if (pct - lastLabelPct < MIN_LABEL_SPACING) return '';
        lastLabelPct = pct;
        return `<span style="position:absolute; left:${pct.toFixed(1)}%;">${escapeHtml(t.value)}${escapeHtml(unit)}</span>`;
      }).join('');

      return `
        <div class="legend">
          <div class="legend-bar" style="background: linear-gradient(to right, ${gradientStops})"></div>
          <div class="legend-labels" style="position:relative;">${labels}</div>
        </div>
      `;
    }
  }

  _renderFooter() {
    const { stats } = this._processedData;
    const unit = this._getUnit();
    const decimals = this._config.decimals;

    let entityName = '';
    if (this._config.show_entity_name) {
      const stateObj = this._hass?.states[this._config.entity];
      const friendlyName = stateObj?.attributes?.friendly_name || this._config.entity;
      entityName = `<div class="entity-name">${escapeHtml(friendlyName)}</div>`;
    }

    return `
      <div class="footer">
        <div class="footer-stats">
          <div class="stat">
            <span class="stat-label">Min</span>
            <span class="stat-value">${stats.min.toFixed(decimals)} ${escapeHtml(unit)}</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat">
            <span class="stat-label">Max</span>
            <span class="stat-value">${stats.max.toFixed(decimals)} ${escapeHtml(unit)}</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat">
            <span class="stat-label">Avg</span>
            <span class="stat-value">${stats.avg.toFixed(decimals)} ${escapeHtml(unit)}</span>
          </div>
        </div>
        ${entityName}
      </div>
    `;
  }

  // What a non-wind cell measures, for labels: these card types share one code path
  _valueLabel() {
    return { temperature: 'Temperature', humidity: 'Humidity' }[this._config.card_type] || 'Value';
  }

  // Get unit of measurement, handling degree symbol option for temperature
  _getUnit() {
    // Humidity is always percent — no auto-detection or config override needed
    if (this._config.card_type === 'humidity') {
      return '%';
    }

    let unit;

    if (this._config.unit) {
      unit = this._config.unit;
    } else {
      const stateObj = this._hass?.states[this._config.entity];
      const detected = stateObj?.attributes?.unit_of_measurement;

      if (this._config.card_type === 'windspeed') {
        unit = detected || 'mph';
      } else if (this._config.card_type === 'generic') {
        // A generic sensor has no natural unit; show none rather than guessing
        unit = detected || '';
      } else {
        unit = detected || '°F';
      }
    }

    // Strip degree symbol for temperature if show_degree_symbol is false
    if (this._config.card_type === 'temperature' && !this._config.show_degree_symbol) {
      unit = unit.replace('°', '');
    }

    return unit;
  }

  // Handle all click events (event delegation)
  _handleClick(e) {
    // Check for aggregation toggle before the nav-btn-current check since the
    // agg button reuses that class - data-action is the reliable discriminator.
    const aggBtn = e.target.closest('[data-action="toggle-aggregation"]');
    if (aggBtn) {
      this._cycleAggregationMode();
      return;
    }

    const navBtn = e.target.closest('.nav-btn, .nav-btn-current');
    if (navBtn && !navBtn.disabled) {
      this._handleNavigation(navBtn.dataset.direction);
      return;
    }

    // Forecast cells open more-info for the weather entity (not the sensor entity)
    const forecastCell = e.target.closest('.forecast-cell');
    if (forecastCell && forecastCell.dataset.forecast === 'true') {
      this.dispatchEvent(new CustomEvent('hass-more-info', {
        bubbles: true,
        composed: true,
        detail: { entityId: this._config.forecast_entity }
      }));
      return;
    }

    const cell = e.target.closest('.cell');
    if (cell && !cell.classList.contains('no-data') && !cell.classList.contains('forecast-blank')) {
      // Hourly forecast cells describe the weather entity, not the sensor -
      // open more-info for the weather entity to match the daily forecast row.
      if (cell.classList.contains('forecast')) {
        this.dispatchEvent(new CustomEvent('hass-more-info', {
          bubbles: true,
          composed: true,
          detail: { entityId: this._config.forecast_entity }
        }));
        return;
      }
      this._handleCellClick(cell);
    }
  }

  _handleNavigation(direction) {
    if (direction === 'back') {
      this._viewOffset -= this._config.days;
    } else if (direction === 'forward') {
      this._viewOffset += this._config.days;
      if (this._viewOffset > 0) this._viewOffset = 0;
    } else if (direction === 'current') {
      this._viewOffset = 0;
    }
    this._fetchHistoryData();
  }

  /**
   * Cycle the active aggregation mode through average -> min -> max -> average.
   * Re-processes the already-cached raw history data - no network fetch needed.
   */
  _cycleAggregationMode() {
    const CYCLE = ['average', 'min', 'max'];
    const currentIndex = CYCLE.indexOf(this._activeAggregationMode);
    this._activeAggregationMode = CYCLE[(currentIndex + 1) % CYCLE.length];
    this._processData();
    this._render();
  }

  _handleCellClick(cellElement) {
    switch (this._config.click_action) {
      case 'more-info': this._showMoreInfo(); break;
      case 'tooltip':   this._showTooltip(cellElement); break;
    }
  }

  _showMoreInfo() {
    this.dispatchEvent(new CustomEvent('hass-more-info', {
      bubbles: true,
      composed: true,
      detail: { entityId: this._config.entity }
    }));
  }

  _showTooltip(cellElement) {
    // Remove any existing tooltip
    const existing = this.shadowRoot.querySelector('.tooltip');
    if (existing) existing.remove();

    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';

    const date = new Date(cellElement.dataset.date);
    const dateStr = date.toLocaleString(undefined, { month: 'short', day: 'numeric' });
    const unit = this._getUnit();
    const isWind = this._config.card_type === 'windspeed';
    const isPartial = cellElement.dataset.partial === 'true';
    const partialNote = isPartial ? '<div><em>(in progress)</em></div>' : '';

    if (isWind) {
      const speed = parseFloat(cellElement.dataset.value);
      const directionDeg = cellElement.dataset.direction;
      const dirText = directionDeg
        ? ` ${degreesToCardinal(parseFloat(directionDeg))} (${Math.round(parseFloat(directionDeg))}deg)`
        : '';
      tooltip.innerHTML = `
        <div><strong>${dateStr}</strong></div>
        <div>Speed: ${speed.toFixed(1)} ${escapeHtml(unit)}${dirText}</div>
        <div>Mode: ${this._activeAggregationMode}</div>
        ${partialNote}
      `;
    } else {
      const temperature = parseFloat(cellElement.dataset.value);
      const decimals = this._config.decimals;
      const isFilled = cellElement.dataset.filled === 'true';
      const filledNote = isFilled ? '<div><em>(estimated - gap filled)</em></div>' : '';
      tooltip.innerHTML = `
        <div><strong>${dateStr}</strong></div>
        <div>${this._valueLabel()}: ${temperature.toFixed(decimals)} ${escapeHtml(unit)}</div>
        <div>Mode: ${this._activeAggregationMode}</div>
        ${partialNote}
        ${filledNote}
      `;
    }

    // Position tooltip near the cell
    const rect = cellElement.getBoundingClientRect();
    const parentRect = this._content.getBoundingClientRect();
    tooltip.style.left = `${rect.left - parentRect.left + rect.width / 2}px`;
    tooltip.style.top = `${rect.bottom - parentRect.top + 4}px`;
    tooltip.style.transform = 'translateX(-50%)';

    this._content.appendChild(tooltip);

    // Auto-hide after 3 seconds
    setTimeout(() => { if (tooltip.parentElement) tooltip.remove(); }, 3000);
  }

  _getEffectiveSizing() {
    // In fill mode the measured height wins over cell_height, once measured
    const filled = this._fills() && this._fillCellHeight !== null;
    return {
      cellHeight: filled ? `${this._fillCellHeight}px` : normalizeSize(this._config.cell_height, '36px'),
      cellWidth: normalizeSize(this._config.cell_width, '1fr'),
      cellPadding: normalizeSize(this._config.cell_padding, '2px'),
      cellGap: normalizeSize(this._config.cell_gap, '2px'),
      cellFontSize: normalizeSize(this._config.cell_font_size, '11px'),
    };
  }
}

// Visual configuration editor for the Sensor Heatmap Card


// Cell Height hint while the card fills rows set in the Layout tab (card fill mode)
const CELL_HEIGHT_FILL_HINT =
  'Not used while the card has a set number of rows in the Layout tab: the cells fill that height instead.';

// Unique per editor instance, so aria-describedby ids do not collide when two editors share a root
let editorInstanceCount = 0;

// The editor renders into light DOM, so rules are scoped under its tag name
const EDITOR_STYLES = `
  ha-weather-heatmap-card-editor .visually-hidden {
    position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
    overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;
  }
  ha-weather-heatmap-card-editor .threshold-row {
    display: flex; flex-wrap: wrap; align-items: center; gap: 8px;
  }
  ha-weather-heatmap-card-editor .threshold-value { width: 80px; }
  ha-weather-heatmap-card-editor .threshold-color { flex: 1 1 120px; }
  ha-weather-heatmap-card-editor .row-input {
    box-sizing: border-box; min-width: 0;
    padding: 4px 8px; font-size: 14px; border-radius: 4px;
    border: 1px solid var(--secondary-text-color, #727272);
    background: var(--card-background-color, #fff); color: var(--primary-text-color);
  }
  ha-weather-heatmap-card-editor .row-input[aria-invalid='true'] {
    border: 2px solid var(--error-color, #db4437);
  }
  ha-weather-heatmap-card-editor .color-swatch {
    width: 36px; height: 30px; padding: 0; border-radius: 4px; cursor: pointer;
    border: 1px solid var(--secondary-text-color, #727272); background: none;
  }
  /* Text stays primary color for 4.5:1; red only on non-text parts, which need 3:1 */
  ha-weather-heatmap-card-editor .error-text {
    display: flex; align-items: flex-start; gap: 6px;
    font-size: 12px; color: var(--primary-text-color);
    margin-top: 6px; padding: 4px 8px;
    border-left: 3px solid var(--error-color, #db4437);
  }
  ha-weather-heatmap-card-editor .error-text:empty { display: none; }
  ha-weather-heatmap-card-editor .error-text ha-icon {
    flex: 0 0 auto; color: var(--error-color, #db4437); --mdc-icon-size: 16px;
  }
`;

// Values the card uses when a key is unset, shown in the editor fields. Type-specific
// defaults are resolved in _defaultFor().
const EDITOR_DEFAULTS = {
  card_type: 'temperature',
  entity: '',
  title: '',
  days: 7,
  time_interval: 2,
  time_format: '24',
  refresh_interval: 300,
  click_action: 'more-info',
  show_entity_name: false,
  show_title: true,
  show_month_year: true,
  show_legend: false,
  show_footer: true,
  cell_height: 36,
  cell_width: '1fr',
  cell_padding: 2,
  cell_gap: 2,
  cell_font_size: 11,
  compact_header: false,
  rounded_corners: true,
  interpolate_colors: false,
  color_interpolation: 'hsl',
  data_source: 'auto',
  start_hour: 0,
  end_hour: 23,
  unit: '',
  show_degree_symbol: true,
  fill_gaps: false,
  fill_gaps_style: 'dimmed',
  forecast_entity: '',
  forecast_days: 3,
  forecast_type: 'daily',
  forecast_dim: 0.5,
  forecast_offset: 0,
  direction_entity: '',
  show_direction: true,
  direction_format: 'arrow',
};

/**
 * Visual editor for the Sensor Heatmap Card.
 * Shows all common fields, and conditionally shows temperature-only or
 * wind-only fields based on the card_type selection.
 */
class SensorHeatmapCardEditor extends HTMLElement {
  constructor() {
    super();
    this._config = {};
    this._hass = null;
    this.content = null;
    this.fields = {};
    this.container_threshold = null;
    this._addThresholdButton = null;
    this._idPrefix = `whc-editor-${++editorInstanceCount}`;
  }

  set hass(hass) {
    this._hass = hass;
    // Build the editor the first time hass is received
    if (!this.content) {
      this._buildEditor();
    } else {
      // Propagate updated hass to all ha-selector and ha-entity-picker inputs
      for (const key in this.fields) {
        const { input, type } = this.fields[key];
        if (input && (type === 'select' || type === 'entity' || type === 'number' || type === 'text')) {
          input.hass = hass;
        }
      }
    }
  }

  async setConfig(config) {
    this._config = { ...(config || {}) };

    // Ensure ha-entity-picker is registered before we try to create one
    const helpers = await window.loadCardHelpers();
    if (!customElements.get('ha-entity-picker')) {
      const entitiesCard = await helpers.createCardElement({ type: 'entities', entities: [] });
      await entitiesCard.constructor.getConfigElement();
    }

    // Only keys the user set are kept in the config; EDITOR_DEFAULTS are shown in the
    // fields but never written back (the old merge saved every default, e.g. decimals 1
    // on humidity cards, whose card default is 0).

    if (this.content) {
      this._updateValues();
      this._updateFieldVisibility();
      this._updateHints();
    }
  }

  getConfig() {
    return { ...this._config };
  }

  _buildEditor() {
    this.content = document.createElement('div');
    this.content.style.display = 'grid';
    // minmax(0, 1fr) lets items shrink to the editor width. With the default auto column,
    // HA's dropdowns with long option text (Data Source) widened every row past the
    // editor under increased text spacing.
    this.content.style.gridTemplateColumns = 'minmax(0, 1fr)';
    this.content.style.gridGap = '8px';
    this.content.style.padding = '8px';
    this.appendChild(this.content);

    const style = document.createElement('style');
    style.textContent = EDITOR_STYLES;
    this.content.appendChild(style);

    this.fields = {};

    // Field definitions.
    // showWhen: undefined = always visible
    //           'temperature' = only shown when card_type is 'temperature'
    //           'windspeed'   = only shown when card_type is 'windspeed'
    //
    // Virtual keys 'unit_temp' / 'unit_wind' / 'unit_generic' all write to 'unit' in the config.
    // This lets us show different option sets for the same config key per card type.
    const fields = [
      // Card type selector - always visible, drives field visibility
      { type: 'select', key: 'card_type', label: 'Card Type',
        options: { temperature: 'Temperature', windspeed: 'Wind Speed', humidity: 'Humidity', generic: 'Generic' } },

      // Common fields
      { type: 'entity', key: 'entity', label: 'Entity', required: true },
      { type: 'text', key: 'title', label: 'Title' },
      { type: 'number', key: 'days', label: 'Days', min: 1, max: 365 },
      // The card accepts only these intervals (they divide the day evenly)
      { type: 'select', key: 'time_interval', label: 'Time Interval (hours)', numeric: true,
        options: { 1: '1', 2: '2', 3: '3', 4: '4', 6: '6', 8: '8', 12: '12', 24: '24' } },
      { type: 'select', key: 'time_format', label: 'Time Format',
        options: { 24: '24h', 12: '12h' } },
      { type: 'select', key: 'data_source', label: 'Data Source',
        options: {
          'auto': 'Auto (statistics, or history if the sensor has none)',
          'history': 'History only (limited by purge_keep_days)',
          'statistics': 'Statistics only (long-term hourly data)'
        } },

      // Data aggregation section - prominent placement since these affect what values are shown
      { type: 'section', key: 'section_aggregation', label: 'Data Aggregation',
        options: { description:
          'Aggregation Mode: what each cell shows - the average, minimum or maximum of the readings ' +
          'in its time interval (from long-term statistics, the hourly mean, min or max). ' +
          'This is the starting mode; the Avg/Min/Max button in the card header switches it.'
        } },
      { type: 'select', key: 'aggregation_mode', label: 'Aggregation Mode',
        options: { average: 'Average', min: 'Min', max: 'Max' } },

      { type: 'number', key: 'refresh_interval', label: 'Refresh Interval (s)', min: 10, max: 3600 },
      { type: 'select', key: 'click_action', label: 'Click Action',
        options: { none: 'None', 'more-info': 'More Info', tooltip: 'Tooltip' } },
      { type: 'switch', key: 'show_title', label: 'Show Title' },
      { type: 'switch', key: 'show_entity_name', label: 'Show Entity Name' },
      { type: 'switch', key: 'show_month_year', label: 'Show Month/Year Label' },
      { type: 'switch', key: 'show_legend', label: 'Show Legend' },
      { type: 'switch', key: 'show_footer', label: 'Show Footer (Min/Max/Avg)' },
      { type: 'number', key: 'cell_height', label: 'Cell Height', min: 10, max: 200 },
      { type: 'text', key: 'cell_width', label: 'Cell Width (px or fr)' },
      { type: 'number', key: 'cell_padding', label: 'Cell Padding', min: 0, max: 20 },
      { type: 'number', key: 'cell_gap', label: 'Cell Gap', min: 0, max: 20 },
      { type: 'number', key: 'cell_font_size', label: 'Cell Font Size', min: 6, max: 24 },
      { type: 'switch', key: 'compact_header', label: 'Compact Header' },
      { type: 'switch', key: 'rounded_corners', label: 'Rounded Corners' },
      { type: 'switch', key: 'interpolate_colors', label: 'Interpolate Colors' },
      { type: 'select', key: 'color_interpolation', label: 'Color Interpolation',
        options: { rgb: 'RGB', gamma: 'Gamma RGB', hsl: 'HSL', lab: 'LAB' } },

      // Temperature and humidity shared fields
      { type: 'number', key: 'start_hour', label: 'Start Hour', min: 0, max: 23, showWhen: ['temperature', 'humidity', 'generic'] },
      { type: 'number', key: 'end_hour', label: 'End Hour', min: 0, max: 23, showWhen: ['temperature', 'humidity', 'generic'] },
      { type: 'number', key: 'decimals', label: 'Decimals', min: 0, max: 2 },
      { type: 'switch', key: 'fill_gaps', label: 'Fill Gaps (forward-fill last known value - use with care)' },
      { type: 'select', key: 'fill_gaps_style', label: 'Filled Cell Style',
        options: { dimmed: 'Dimmed (reduced opacity, dashed border)', none: 'Same as real data' } },
      // Temperature-only fields
      { type: 'select', key: 'unit_temp', label: 'Unit',
        options: { '': 'Auto-detect', '\u00b0C': 'Celsius', '\u00b0F': 'Fahrenheit' }, showWhen: 'temperature' },
      { type: 'switch', key: 'show_degree_symbol', label: 'Show Degree Symbol', showWhen: 'temperature' },

      // Forecast (temperature-only): a weather.* entity supplies the forecast
      { type: 'entity', key: 'forecast_entity', label: 'Forecast Weather Entity (optional)', showWhen: 'temperature' },
      { type: 'select', key: 'forecast_type', label: 'Forecast Type',
        options: { daily: 'Daily (high/low row)', hourly: 'Hourly (dimmed cells)' }, showWhen: 'temperature' },
      { type: 'number', key: 'forecast_days', label: 'Forecast Days', min: 1, max: 7, showWhen: 'temperature' },
      { type: 'number', key: 'forecast_dim', label: 'Forecast Dim (0 = none, 1 = invisible)', min: 0, max: 1, step: 0.1, showWhen: 'temperature' },
      { type: 'number', key: 'forecast_offset', label: 'Forecast Offset (added to forecast temperatures)', step: 0.1, showWhen: 'temperature' },

      // Generic-only fields
      { type: 'text', key: 'unit_generic', label: 'Unit (e.g. %, ppm, lux)', showWhen: 'generic' },

      // Wind-only fields
      { type: 'entity', key: 'direction_entity', label: 'Wind Direction Entity', showWhen: 'windspeed' },
      // Virtual key: writes to 'unit' in config, wind unit options
      { type: 'select', key: 'unit_wind', label: 'Unit',
        options: { '': 'Auto-detect', 'mph': 'mph', 'km/h': 'km/h', 'm/s': 'm/s', 'kn': 'knots' }, showWhen: 'windspeed' },
      { type: 'switch', key: 'show_direction', label: 'Show Direction', showWhen: 'windspeed' },
      { type: 'select', key: 'direction_format', label: 'Direction Format',
        options: { arrow: 'Arrow', cardinal: 'Cardinal', degrees: 'Degrees' }, showWhen: 'windspeed' },

      // Threshold editor - always visible
      { type: 'thresholds', key: 'color_thresholds', label: 'Colors' },
    ];

    fields.forEach(f => this._createField(f));

    this._updateValues();
    this._updateFieldVisibility();
    this._updateHints();
  }

  // Helper text that depends on the config. HA passes grid_options (the Layout tab) to
  // setConfig, so the hint follows a rows change there.
  _updateHints() {
    const cellHeight = this.fields.cell_height?.input;
    if (!cellHeight) return;
    cellHeight.helper = fixedSectionRows(this._config) !== undefined ? CELL_HEIGHT_FILL_HINT : undefined;
  }

  // Show or hide conditional fields based on current card_type.
  // showWhen can be a string (single type) or array (multiple types).
  _updateFieldVisibility() {
    const cardType = this._config.card_type || 'temperature';
    for (const key in this.fields) {
      const field = this.fields[key];
      if (!field.showWhen) continue;  // Always-visible fields have no showWhen
      const visible = Array.isArray(field.showWhen)
        ? field.showWhen.includes(cardType)
        : field.showWhen === cardType;
      field.wrapper.style.display = visible ? '' : 'none';
    }
  }

  _createField({ type, key, label, min, max, step, options, required, showWhen, numeric }) {
    const wrapper = document.createElement('div');
    wrapper.style.display = 'flex';
    wrapper.style.flexDirection = 'column';
    wrapper.style.marginBottom = '8px';

    let input;

    if (type === 'section') {
      // Section header with optional description — no input element
      wrapper.style.marginTop = '12px';
      wrapper.style.marginBottom = '4px';
      wrapper.style.borderBottom = '1px solid var(--divider-color, #e0e0e0)';
      wrapper.style.paddingBottom = '4px';

      const heading = document.createElement('div');
      heading.style.fontWeight = 'bold';
      heading.textContent = label;
      wrapper.appendChild(heading);

      if (options && options.description) {
        const desc = document.createElement('div');
        desc.style.fontSize = '0.82em';
        desc.style.color = 'var(--secondary-text-color)';
        desc.style.lineHeight = '1.4';
        desc.style.marginTop = '4px';
        desc.textContent = options.description;
        wrapper.appendChild(desc);
      }

      this.fields[key] = { input: null, type, wrapper, showWhen };
      this.content.appendChild(wrapper);
      return;

    } else if (type === 'switch') {
      wrapper.style.flexDirection = 'row';
      wrapper.style.alignItems = 'center';
      wrapper.style.gap = '8px';

      // A <label> beside ha-switch is not associated with it (shadow DOM), so the visible
      // text is a plain span. In current HA (Web Awesome) only slotted text names the
      // switch's inner input, so the label is slotted visually hidden; the host aria-label
      // covers older MWC-based releases.
      input = document.createElement('ha-switch');
      input.setAttribute('aria-label', label);
      const switchName = document.createElement('span');
      switchName.className = 'visually-hidden';
      switchName.textContent = label;
      input.appendChild(switchName);
      const text = document.createElement('span');
      text.textContent = label;
      wrapper.appendChild(input);
      wrapper.appendChild(text);

      input.addEventListener('change', (e) => {
        e.stopPropagation();
        this._onFieldChange(key, input.checked);
      });

    } else if (type === 'thresholds') {
      const heading = document.createElement('div');
      heading.style.fontWeight = 'bold';
      heading.textContent = label;
      wrapper.appendChild(heading);

      const list = document.createElement('div');
      list.style.display = 'grid';
      list.style.gridGap = '8px';
      wrapper.appendChild(list);

      this.container_threshold = list;

      const addBtn = document.createElement('ha-button');
      addBtn.textContent = 'Add Threshold';
      addBtn.style.marginTop = '8px';
      addBtn.style.alignSelf = 'flex-start';
      addBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const newThresholds = [...(this._config.color_thresholds || [])];
        newThresholds.push({ value: 0, color: '#ffffff' });
        this._onFieldChange('color_thresholds', newThresholds);
        this._refreshThresholdEditor();
      });
      wrapper.appendChild(addBtn);
      this._addThresholdButton = addBtn;

    } else {
      // ha-selector and ha-entity-picker render their own labels
      if (type === 'entity') {
        input = document.createElement('ha-entity-picker');
        input.setAttribute('allow-custom-entity', '');
        input.hass = this._hass;
        input.label = label;
        input.required = !!required;

        input.addEventListener('value-changed', (e) => {
          e.stopPropagation();
          this._onFieldChange(key, e.detail.value);
        });

      } else if (type === 'number' || type === 'text') {
        input = document.createElement('ha-selector');
        input.hass = this._hass;
        // ha-selector marks fields required (label asterisk) unless told otherwise
        input.required = false;
        input.label = label;
        if (type === 'number') {
          const selectorConfig = { mode: 'box', step: step !== undefined ? step : 1 };
          if (min !== undefined) selectorConfig.min = min;
          if (max !== undefined) selectorConfig.max = max;
          input.selector = { number: selectorConfig };
        } else {
          input.selector = { text: {} };
        }

        input.addEventListener('value-changed', (e) => {
          e.stopPropagation();
          // A cleared number field unsets the key; Number('') would store 0, which the
          // card rejects for several fields (cell height, forecast days)
          const raw = e.detail.value;
          const value = type === 'number'
            ? (raw === '' || raw === null || raw === undefined || Number.isNaN(Number(raw)) ? undefined : Number(raw))
            : raw;
          this._onFieldChange(key, value);
        });

      } else if (type === 'select') {
        input = document.createElement('ha-selector');
        input.hass = this._hass;
        input.required = false;
        input.selector = {
          select: {
            options: Object.entries(options).map(([value, label]) => ({ value, label })),
            mode: 'dropdown',
          }
        };
        input.label = label;

        input.addEventListener('value-changed', (e) => {
          e.stopPropagation();
          // Select values are strings; numeric selects store numbers
          this._onFieldChange(key, numeric ? Number(e.detail.value) : e.detail.value);
        });
      }

      wrapper.appendChild(input);
    }

    // Store the wrapper and metadata for visibility control and value updates
    this.fields[key] = { input, type, wrapper, showWhen };
    this.content.appendChild(wrapper);
  }

  // Map virtual field keys to real config keys, then dispatch config-changed
  _onFieldChange(key, value) {
    let configKey = key;

    // Virtual key mapping: all variants write to the same real config key
    if (key === 'unit_temp' || key === 'unit_wind' || key === 'unit_generic') configKey = 'unit';

    const updated = { ...this._config, [configKey]: value };
    if (value === undefined) delete updated[configKey];
    this._config = updated;

    // Update field visibility whenever card_type changes
    if (key === 'card_type') {
      this._updateFieldVisibility();
    }

    // Reconstruct with type and card_type first so YAML view has them at the top
    const { type, card_type, ...rest } = updated;
    const ordered = {};
    if (type !== undefined) ordered.type = type;
    if (card_type !== undefined) ordered.card_type = card_type;
    Object.assign(ordered, rest);

    this.dispatchEvent(new CustomEvent('config-changed', {
      detail: { config: ordered },
      bubbles: true,
      composed: true,
    }));
  }

  _updateValues() {
    // setConfig always leaves _config an object

    for (const key in this.fields) {
      const field = this.fields[key];
      const input = field.input;

      if (field.type === 'thresholds') {
        this._syncThresholdEditor();
        continue;
      }

      if (!input) continue;

      // Map virtual keys to the real config key for reading
      let configKey = key;
      if (key === 'unit_temp' || key === 'unit_wind' || key === 'unit_generic') configKey = 'unit';
  
      const value = this._config[configKey] ?? this._defaultFor(configKey);

      // Every field has a display default (EDITOR_DEFAULTS / _defaultFor), so value is set
      if (field.type === 'switch') {
        input.checked = !!value;
      } else if (field.type === 'select') {
        input.value = String(value);
      } else {
        input.value = value;
      }
    }
  }

  // The value the card uses for an unset key, for display only
  _defaultFor(key) {
    const cardType = this._config.card_type || 'temperature';
    if (key === 'decimals') return cardType === 'humidity' ? 0 : 1;
    // The card's starting mode: statistic_type (older option) when set, else max for wind
    if (key === 'aggregation_mode') {
      return { mean: 'average', min: 'min', max: 'max' }[this._config.statistic_type]
        || (cardType === 'windspeed' ? 'max' : 'average');
    }
    return EDITOR_DEFAULTS[key];
  }

  // Hex value for the color picker, or null when the color cannot be shown there
  // (invalid, or a var(--token) that only resolves inside the card)
  _resolveColorToHex(color) {
    if (!color || color.startsWith('var(') || !CSS.supports('color', color)) return null;
    if (!this._colorContext) this._colorContext = document.createElement('canvas').getContext('2d');
    if (!this._colorContext) return null;
    // Canvas normalizes any CSS color to #rrggbb or rgba(...)
    this._colorContext.fillStyle = '#000000';
    this._colorContext.fillStyle = color;
    return rgbaToHex(this._colorContext.fillStyle);
  }

  _updateThreshold(index, key, value) {
    const newThresholds = [...(this._config.color_thresholds || [])];
    newThresholds[index] = { ...newThresholds[index], [key]: value };
    this._onFieldChange('color_thresholds', newThresholds);
  }

  _createThresholdEditor() {
    const createRow = (threshold, index) => {
      const n = index + 1;
      const errorId = `${this._idPrefix}-threshold-${index}-error`;

      const item = document.createElement('div');
      const row = document.createElement('div');
      row.className = 'threshold-row';

      const valueInput = document.createElement('input');
      valueInput.type = 'number';
      valueInput.className = 'row-input threshold-value';
      valueInput.setAttribute('aria-label', `Threshold ${n} value`);
      valueInput.value = threshold.value;
      valueInput.addEventListener('change', (e) => {
        e.stopPropagation();
        this._updateThreshold(index, 'value', Number(e.target.value));
      });

      const colorInput = document.createElement('input');
      colorInput.type = 'text';
      colorInput.className = 'row-input threshold-color';
      colorInput.placeholder = 'e.g., #FF0000';
      colorInput.setAttribute('aria-label', `Threshold ${n} color`);
      colorInput.value = threshold.color || '';

      const swatch = document.createElement('input');
      swatch.type = 'color';
      swatch.className = 'color-swatch';
      swatch.title = 'Pick a color';
      swatch.setAttribute('aria-label', `Threshold ${n} color picker`);

      const removeBtn = document.createElement('ha-button');
      removeBtn.setAttribute('appearance', 'plain');
      removeBtn.setAttribute('variant', 'danger');
      const hidden = document.createElement('span');
      hidden.className = 'visually-hidden';
      hidden.textContent = ` threshold ${n}`;
      removeBtn.append('Remove', hidden);
      removeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        // A row exists only for an entry in color_thresholds
        const newThresholds = [...this._config.color_thresholds];
        newThresholds.splice(index, 1);
        this._onFieldChange('color_thresholds', newThresholds);
        this._refreshThresholdEditor();
        // The removed row took the focused button with it; keep focus in the list
        this._addThresholdButton?.focus();
      });

      // Live region exists from the start so screen readers announce the error
      // when it appears; it is empty while the value is valid or blank
      const error = document.createElement('div');
      error.className = 'error-text';
      error.id = errorId;
      error.setAttribute('aria-live', 'polite');

      // Rebuild the message only when validity flips, so the live region announces
      // once per transition rather than on every keystroke
      let shown = false;
      const updateError = (v) => {
        const invalid = Boolean(v) && !CSS.supports('color', v);
        if (invalid === shown) return;
        shown = invalid;
        colorInput.setAttribute('aria-invalid', invalid ? 'true' : 'false');
        if (invalid) {
          colorInput.setAttribute('aria-describedby', errorId);
        } else {
          colorInput.removeAttribute('aria-describedby');
        }
        error.replaceChildren();
        if (!invalid) return;
        const icon = document.createElement('ha-icon');
        icon.icon = 'mdi:alert-circle';
        icon.setAttribute('aria-hidden', 'true');
        const prefix = document.createElement('strong');
        prefix.textContent = 'Error: ';
        const message = document.createElement('span');
        message.append(prefix, `Threshold ${n} color is not a valid color. Use a hex code (#FF0000), a color name (red), or var(--token).`);
        error.append(icon, message);
      };

      const syncSwatch = (v) => {
        const hex = this._resolveColorToHex(v);
        if (hex) swatch.value = hex;
      };

      colorInput.setAttribute('aria-invalid', 'false');
      updateError(colorInput.value);
      syncSwatch(colorInput.value);

      colorInput.addEventListener('input', (e) => {
        e.stopPropagation();
        updateError(e.target.value);
        syncSwatch(e.target.value);
        this._updateThreshold(index, 'color', e.target.value);
      });
      colorInput.addEventListener('change', (e) => e.stopPropagation());

      swatch.addEventListener('input', (e) => {
        e.stopPropagation();
        colorInput.value = e.target.value;
        updateError(e.target.value);
        this._updateThreshold(index, 'color', e.target.value);
      });
      swatch.addEventListener('change', (e) => e.stopPropagation());

      // Called when the config comes back from HA: update values in place so the
      // focused control (or the one Tab just moved to) is never destroyed
      item._syncThreshold = (t) => {
        const color = t.color || '';
        if (!valueInput.matches(':focus') && valueInput.value !== String(t.value)) {
          valueInput.value = t.value;
        }
        if (!colorInput.matches(':focus') && colorInput.value !== color) {
          colorInput.value = color;
          updateError(color);
          syncSwatch(color);
        }
      };

      row.append(valueInput, colorInput, swatch, removeBtn);
      item.append(row, error);
      this.container_threshold.appendChild(item);
    };

    // Called only when the row count differs from color_thresholds, so the list exists
    this._config.color_thresholds.forEach((t, i) => createRow(t, i));
  }

  // Rebuild rows only when the number of thresholds changed; otherwise update in place
  _syncThresholdEditor() {
    const thresholds = this._config.color_thresholds || [];
    const items = this.container_threshold.children;
    if (items.length !== thresholds.length) {
      this._refreshThresholdEditor();
      return;
    }
    thresholds.forEach((t, i) => items[i]._syncThreshold(t));
  }

  _refreshThresholdEditor() {
    while (this.container_threshold.firstChild) {
      this.container_threshold.removeChild(this.container_threshold.firstChild);
    }
    this._createThresholdEditor();
  }
}

// Entry point: register all custom elements and announce card to Home Assistant


// Register the primary element name - guard prevents DOMException on duplicate load
if (!customElements.get('ha-weather-heatmap-card')) {
  customElements.define('ha-weather-heatmap-card', SensorHeatmapCard);
}

// Register legacy element names for backward compatibility.
// The Custom Elements registry requires a unique constructor per tag name, so
// empty subclasses are used here. They inherit all behavior from SensorHeatmapCard.
// this.tagName in setConfig() still returns the actual element name, so the
// card_type auto-detection logic works correctly for each legacy name.
// Guard with customElements.get() so the old standalone cards can coexist as
// HA resources without causing a DOMException on duplicate registration.
class TemperatureHeatmapCardLegacy extends SensorHeatmapCard {}
class WindspeedHeatmapCardLegacy extends SensorHeatmapCard {}

if (!customElements.get('ha-temperature-heatmap-card')) {
  customElements.define('ha-temperature-heatmap-card', TemperatureHeatmapCardLegacy);
}
if (!customElements.get('windspeed-heatmap-card')) {
  customElements.define('windspeed-heatmap-card', WindspeedHeatmapCardLegacy);
}

// Register the shared visual editor element
if (!customElements.get('ha-weather-heatmap-card-editor')) {
  customElements.define('ha-weather-heatmap-card-editor', SensorHeatmapCardEditor);
}

// Register all three card names with Home Assistant's card picker
window.customCards = window.customCards || [];
window.customCards.push(
  {
    type: 'ha-weather-heatmap-card',
    name: 'Weather Heatmap Card',
    description: 'Heatmap visualization for temperature or wind speed sensors',
    preview: false,

    // Suggest this card when the user picks a sensor whose device_class matches
    // a supported card_type. Only these three device classes are a clear fit -
    // generic sensors are not suggested since there is no device class to match on.
    getEntitySuggestion: (hass, entityId) => {
      const entityState = hass.states[entityId];
      if (!entityState) return null;

      if (entityId.split('.')[0] !== 'sensor') return null;

      const deviceClass = entityState.attributes.device_class;

      if (deviceClass === 'temperature') {
        return { config: { type: 'custom:ha-weather-heatmap-card', entity: entityId, card_type: 'temperature' } };
      }
      if (deviceClass === 'wind_speed') {
        return { config: { type: 'custom:ha-weather-heatmap-card', entity: entityId, card_type: 'windspeed' } };
      }
      if (deviceClass === 'humidity') {
        return { config: { type: 'custom:ha-weather-heatmap-card', entity: entityId, card_type: 'humidity' } };
      }

      return null;
    }
  },
  {
    type: 'ha-temperature-heatmap-card',
    name: 'Temperature Heatmap Card (legacy)',
    description: 'Legacy name - use ha-weather-heatmap-card instead',
    preview: false,
  },
  {
    type: 'windspeed-heatmap-card',
    name: 'Windspeed Heatmap Card (legacy)',
    description: 'Legacy name - use ha-weather-heatmap-card instead',
    preview: false,
  }
);

console.info(
  '%c WEATHER-HEATMAP-CARD %c ' + VERSION + ' ',
  'color: black; background: #F2720C; font-weight: 600;',
  'color: black; background: #00a5c9; font-weight: 600;'
);
