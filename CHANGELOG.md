# Changelog

## Unreleased

## 2026.11.30 (2026-11-30)

### Added

- The card fills the height of its slot when it has a set number of rows in a sections view. Set rows in the card's Layout tab (`grid_options.rows` in YAML) and the card is exactly that tall, so it lines up with the cards beside it: the cells take whatever the header, month, dates, legend and footer leave. Before, the rows were ignored: the card kept its own height and ran past a small slot (a default card is about 750-820px, so at 2 rows it drew about 700px over the cards below) or left a gap under a large one. Cells stay within 10-200px, the range `cell_height` allows; a slot too short for 10px cells is cut off at its bottom edge. While rows are set, `cell_height` is not used, and the visual editor says so under Cell Height. Without set rows the card still takes the height of its content.

### Fixed

- In short cells (a `cell_height` of 10-12px at the default font size) the numbers were cut off inside the cell. They are now hidden, as they already were in columns too narrow for them; the value stays in the tooltip and the cell's label for screen readers.
- Time labels overlapped when rows were shorter than a line of text (`cell_height` of about 11px or less). Only every other label (or every Nth) is shown then; the rest keep their place, so the labels stay level with their rows.

## 2026.11.28 (2026-11-28)

Stable release of the 2026.11.26-beta.1 pre-release (details in its entry below). The README option tables now list required options first, then the rest A-Z.

## 2026.11.26-beta.1 (2026-11-26, pre-release)

### Removed

- `compact`: it has done nothing since 2026.5 (the sizing override was removed because it ignored the configured cell sizes), so it is removed from the editor and the docs. Configs that still set it keep working; the key is ignored. Use the cell size options and `compact_header`.

### Added

- `forecast_offset` (and a Forecast Offset field in the editor) adds a fixed amount to every forecast temperature, daily high/low and hourly, before display and coloring. Use it when the forecast is always warmer or colder than your sensor, e.g. `-2`. Measured values are unchanged. Contributed by @zanac in PR #7 (proposed there as `temperature_adjustment`).
- `show_title` (and a Show Title switch in the editor) hides the header title. An empty `title` could not, because it falls back to the default title.

### Changed

- Avg/Min/Max now means the same on every card type. On temperature, humidity and generic cards using long-term statistics (the default), Min and Max picked the lowest or highest hourly average, so with a 1-hour interval all three modes showed the same value; they now use the real hourly minimum and maximum, as wind cards already did.
- `aggregation_mode` sets the starting mode on wind cards too (they always started on Max). `statistic_type` is superseded: when `aggregation_mode` is not set it still picks the starting mode, so existing configs keep their behavior. The editor shows Aggregation Mode for every card type and no longer has the Statistic Type field.

### Fixed

- Visual editor: after switching to the code editor and back, every field showed its old value and Add Threshold added a row that never appeared. Home Assistant detaches the visual editor while the code editor is shown and re-attaches the same editor afterwards; the editor dropped its list of fields when detached.
- Paging (or saving an edit) while the card was loading did nothing, and the data being loaded was then drawn under the new date range. The new range is now fetched once the current load ends, and the old answer is not drawn.
- Wind cards use the color scale for the sensor's unit (km/h, m/s, knots) from the first render. Home Assistant sets the card's state before showing it, and the unit was only detected afterwards, so the mph scale was used until the next refresh (up to 5 minutes).
- `data_source: auto` (the default) falls back to the recorder history when the sensor has no long-term statistics (no `state_class`). The card showed an empty grid.
- Visual editor: only the options you change are saved. The editor wrote every default into the config, so a humidity card edited in the editor got 1 decimal (its default is 0) and a wind card got `statistic_type: mean`.
- Visual editor: Time Interval offers only the values the card accepts (1, 2, 3, 4, 6, 8, 12, 24); typing 5 broke the card.
- Visual editor: clearing a number field removes the option instead of saving 0, which the card rejects for Cell Height and Forecast Days.
- Visual editor: Fill Gaps is available for wind cards (the card supports it), and Filled Cell Style (`fill_gaps_style`) has a field.
- Visual editor: the Data Source "Auto" option is labelled as what it does (statistics, or history if the sensor has none).
- Humidity and generic cards no longer call their values "Temperature" in cell labels (screen readers), tooltips and the fetch error message.
- A generic card whose sensor has no unit shows no unit. It showed °F.
- A `refresh_interval` that is negative, not a number, or tiny no longer re-fetches continuously. Invalid values use the 300-second default; values below 10 seconds (the editor's minimum) use 10.
- Sections view: the card height was estimated from the number of rows and the cell height, which left out the title (more when it wraps), the month label, the date row and the footer, so the card below ran over the bottom of this one. The card is now exactly as tall as its content (it can no longer be given a fixed height in the layout tab).
- A long date range in a narrow card (14 days at a 6-column sections width, or on a phone) was wider than the card, and the newest days were cut off at the card's edge. Columns now always fit the card; when a column gets too narrow for its numbers, the numbers are hidden and the colors stay (the value is still in the tooltip and read out by screen readers). `cell_width` is now the most a column takes.

### Security

- The unit of measurement (from the sensor's integration) and the weather forecast condition are escaped before they are written into the card's HTML. A unit or condition containing markup was rendered as HTML, and the escape helper did not encode `"`. Configured colors and threshold values are escaped too.

## 2026.11.12 (2026-11-12)

Accessibility improvements (screen reader).

### Fixed

- Visual editor: switches are announced by name in current Home Assistant.

## 2026.11.11 (2026-11-11)

### Fixed

- Cell text uses black or white by actual contrast with the fill. White was below 4.5:1 on 4 default fills (red, deep orange, two blues).
- Text contrast: today's date, the Current button, entity name, stat labels and error messages now meet 4.5:1.
- Keyboard: Enter or Space activates cells; focus stays in place after navigation and data refresh.
- The navigation row wraps instead of cutting off the aggregation button on narrow cards.
- Visual editor: labeled switches and fields, no false required markers, threshold rows with a color text field and error message, and focus kept while editing thresholds.

## 2026.7.25 (2026-07-25)

### Changed

- Version-only release to correct a versioning mistake. This card was switched from CalVer (`2026.x`) to SemVer (`1.x`) and back, which broke HACS update detection (HACS compares versions numerically, so `2026.x` outranks `1.x` and installs pinned to an earlier CalVer build stopped seeing new releases). Returning to CalVer with a later date restores a single monotonic version line so updates flow normally again. No functional changes to the card.

## v1.7.3 (2026-07-21)

### Bug Fixes

- The windspeed card now shows the current in-progress hour bucket instead of a blank cell. The live fill added in v1.7.1 was only applied to the temperature card; the windspeed card's separate processing path left the current bucket empty until the statistics API finalized the hour. The current bucket now falls back to the live speed entity state, and to the live `direction_entity` state when configured.

## v1.7.2 (2026-07-21)

### Fixed

- Republished the v1.7.1 hourly-forecast fixes with a correctly-built release artifact. The v1.7.1 release asset was an intermediate build that predated the fix commit, so it omitted the live-value fill for the current hour bucket and the forward-fill of today's remaining hours. HACS installs of v1.7.1 therefore did not receive those fixes. There are no code changes since v1.7.1; this release ships the correct bundle.

## v1.7.1 (2026-07-21)

### Bug Fixes

- Hourly forecast now forward-fills today's remaining hours. Previously the current day's cells after "now" were left blank in `forecast_type: hourly` mode, leaving a gap between today's live data and the appended forecast columns. Today's future hours are now filled from the hourly forecast and rendered with the same dimming as the forecast columns (#3).
- The current in-progress hour bucket now shows the entity's live value instead of a blank cell. The statistics API only finalizes an hour once it completes, so the current bucket previously came back empty; the card now falls back to the live entity state for that bucket.

## v1.7.0 (2026-07-21)

Resumes SemVer versioning (following v1.6.3); the interim `2026.7.x` CalVer releases were prereleases.

### New Features

- Hourly forecast mode for the temperature card. Set `forecast_type: hourly` (with a `forecast_entity`) and the appended future day columns' hourly cells are filled with forecast temperatures instead of showing a daily high/low row. Forecast cells are rendered dimmer than live data; `forecast_dim` (default 0.5, range 0-1) controls how much dimmer, where 0 is no dimming and 1 is fully transparent. Use `forecast_days: 1` for the next day only. Forecast values are excluded from the Min/Max/Avg footer statistics, and clicking a forecast cell opens the more-info dialog for the weather entity. The default `forecast_type` remains `daily`, so existing configurations are unchanged. Resolves the hourly forecast request (#3).

## 2026.7.20 (2026-07-20)

### New Features

- Optional daily forecast for the temperature card. Set `forecast_entity` to a `weather.*` entity and the card appends future day columns with a forecast header row showing the condition icon and daily high/low. `forecast_days` (default 3, range 1-7) controls how many days are appended. Forecast data is fetched via the `weather.get_forecasts` service and is shown only on the current view; hourly cells under forecast columns are left blank since forecasts are daily. Clicking a forecast cell opens the more-info dialog for the weather entity. Resolves the forecast feature request (#3).

## 2026.7.6 (2026-07-06)

### Maintenance

- Adopted CalVer versioning (`YYYY.M.D`); this release follows 1.6.3.
- Updated dev/build dependencies: rollup 4.60.1 -> 4.62.2, vitest 4.1.2 -> 4.1.10. No functional changes to the card; the shipped bundle is unchanged aside from the version banner.

## v1.6.3 (2026-06-12)

### Bug Fixes

- Fixed the month header banner showing only the first month when the selected date range spans multiple months. It now displays the full range (e.g., "April - June 2026"). When the range spans different years, both year values are shown (e.g., "December 2025 - June 2026").

## v1.6.2 (2026-06-09)

### Bug Fixes

- Added `getGridOptions()` method to suppress the "This card does not fully support resizing yet" warning shown in the HA Layout tab. The method returns `columns: 12` (full-width default), `min_columns: 6`, and a computed `rows` value matching `getCardSize()`. The old `getCardSize()` is retained for backward compatibility with older HA versions.

## v1.6.1 (2026-06-09)

### Bug Fixes

- Fixed wind speed cells showing lower-than-actual peak values when `time_interval` is greater than 1 and `data_source` is `auto` or `statistics`. With a 2-hour interval, two HA hourly stat buckets land in each heatmap cell; the statistics path was always averaging those values regardless of the configured aggregation mode. Wind cards default to `max` aggregation (peak gust), so a cell spanning 04:00-05:59 would show the average of the two hourly peaks instead of the highest peak. The statistics path now applies the same aggregation logic as the history path.

## v1.6.0 (2026-06-04)

### New Features

- Card suggestion support for HA 2026.6+: the card now appears in the "Community" section of the card picker when the user selects a `temperature`, `wind_speed`, or `humidity` sensor. The suggestion automatically sets `card_type` to match the entity's device class.

## v1.5.1 (2026-05-14)

### Bug Fixes

- Fixed time label column drifting out of sync with data rows on narrow screens (Android companion app). The responsive CSS was shrinking `.time-label` heights at viewport widths below 600px, but an inline style on `.data-grid` prevented the same scaling from applying to the grid rows, causing the two columns to accumulate ~5px of drift per row. Cell heights are now controlled exclusively by the `cell_height` config value, consistent across all viewports.

## v1.5.0 (2026-05-13)

### New Features

- Added `show_footer` option (default: `true`) to show or hide the Min/Max/Avg statistics footer panel. Also exposed in the visual editor as "Show Footer (Min/Max/Avg)".

### Bug Fixes

- Fixed time label column misalignment in the Android companion app and at non-default system font sizes. The previous layout used a hardcoded `padding-top: 28px` to offset the time labels below the date-header row - a magic number that breaks when font metrics differ across environments. The layout has been restructured as a proper 2x2 CSS Grid so the browser aligns the time labels automatically, with no pixel offset required.
- Date column headers now use `cell_gap` and `cell_width` to match the data grid exactly. Previously, the date headers had a hardcoded `gap: 2px` and `1fr` column widths regardless of config, causing a slight column misalignment when those values were customized.

## v1.4.1 (2026-05-13)

### Bug Fixes

- Editor number and text fields (Cell Height, Cell Gap, Start Hour, Decimals, etc.) were invisible in HA 2026.5.1 due to `ha-textfield` being removed. Replaced with `ha-selector` using `number`/`text` selector types. Threshold row value inputs replaced with styled native `<input type="number">`.
- Setting `cell_gap: 0` had no effect when `compact: true` because the compact sizing override hardcoded `cellGap: 1px` and ignored all configured cell dimensions. The compact override has been removed; `compact` now only affects header/footer styling (which was already handled by CSS). Cell sizing is always taken from config.
- Rounded corners now automatically disable when `cell_gap` is 0. With zero gap, 6px border-radius on adjacent cells creates visible "pinch" artifacts where the card background shows through at cell corners.
- Cell sizing (gap, height, column widths) is now also applied directly as inline styles on the `.data-grid` element, in addition to CSS custom properties, to ensure values take effect regardless of CSS variable inheritance behavior.

## v1.4.0 (2026-05-12)

### New Features

- Added an Avg/Min/Max toggle button to the card header for all card types. Clicking cycles through aggregation modes instantly without refetching - cached data is re-processed in place. Wind cards default to Max (peak gust); all others default to Average. The `aggregation_mode` config option sets the initial mode.

## v1.3.2 (2026-04-30)

### Bug Fixes

- Humidity dry-end colors changed from purple/lavender to deep blue/cyan, matching the temperature card's cold-to-hot logic. The full spectrum now reads blue (very dry) through cyan, green (ideal), yellow, orange, to red (very humid) - making dry and humid extremes immediately distinguishable.

## v1.3.1 (2026-04-30)

### Bug Fixes

- Humidity color thresholds now use a symmetric comfort-based scale: red at both extremes (very dry below 20%, very humid above 70%), orange at 20% and 70%, yellow at 30% and 60%, green at the comfortable mid-range (~45%). Previously the dry end used an amber/yellow scale that did not reflect discomfort at low humidity.

## v1.3.0 (2026-04-29)

### New Features

- Today's date column is now highlighted in the grid: the date number renders in the primary accent color with a dot indicator beneath it, making the current day immediately identifiable
- Redesigned footer statistics panel: Min, Max, and Avg are now displayed as a proper three-column panel with uppercase labels above the values, separated by thin vertical dividers

### Improvements

- Navigation buttons changed from solid filled to ghost/outlined style - lighter visual weight that fills on hover for clear affordance
- "Current" button is now outlined in the primary accent color rather than filled
- Cell border-radius increased from 4px to 6px
- Cell hover effect adds a subtle white ring highlight in addition to the scale
- Time labels now use tabular numbers for consistent column alignment
- Legend bar is taller (14px) with pill-shaped ends
- Tooltip has larger border-radius (8px) and layered shadows for better depth
- Loading bar uses a gradient shimmer instead of a hard-edged block

## v1.2.1 (2026-03-28)

### Bug Fixes

- Replaced cross-browser-unreliable opacity pulse animation with a thin sliding progress bar at the top of the card. The pulse did not stop reliably on Chrome and Safari after data loaded. The new indicator does not affect card layout and disappears cleanly when loading completes.

## v1.2.0 (2026-03-25)

### New Features

- Added `card_type: 'generic'` — displays any numeric sensor as a heatmap. No default color scale is provided; configure `color_thresholds` for your sensor's value range. Supports all standard options: aggregation mode, hour filtering, gap filling, statistics, and decimal precision.

## v1.1.0 (2026-03-25)

### New Features

- Added `card_type: 'humidity'` — displays relative humidity history as a heatmap with comfort-based color thresholds (yellow for dry 0-30%, green for comfortable 30-50%, yellow/orange/red above 55%). Color palette mirrors the temperature scale.
- `decimals` option now applies to all card types including wind speed. Wind speed was previously hardcoded to 1 decimal place; it still defaults to 1 but can now be configured.

## v1.0.2 (2026-03-19)

### New Features

- Added `fill_gaps_style` option: controls how forward-filled cells appear — `"dimmed"` (default: reduced opacity + dashed border) or `"none"` (identical to real data). Tooltips always label estimated values regardless of style.

### Bug Fixes

- `fill_gaps` and `fill_gaps_style` now apply to both temperature and wind speed cards (were temperature-only)
- `data_source: auto` now always uses the statistics API — the minimum display bucket is 1 hour, making pre-aggregated statistics always the appropriate and more efficient source

## v1.0.1 (2026-03-19)

### Bug Fixes

- Fixed wind speed legend labels rendering as a concatenated string instead of positioned labels (missing `position:absolute`)
- Replaced layout-shifting loading spinner with a subtle opacity pulse that preserves card dimensions during data fetch
- Fixed `fill_gaps` forward-filling future (empty) time buckets — now only fills past buckets
- Fixed `show_month_year` toggle missing from merged card

## v1.0.0 (2026-03-19)

Initial release - merged temperature and wind speed heatmap cards into a single component.

### Features

- Single card handles both temperature and wind speed sensors via `card_type`
- `card_type: temperature` - all temperature heatmap features:
  - avg/min/max aggregation modes
  - Fahrenheit and Celsius auto-detection with matching default color scales
  - Configurable hour range (start_hour/end_hour)
  - Configurable decimal precision
  - Optional degree symbol display
  - Gap filling: forward-fills last known value into empty past buckets only
  - `show_month_year` toggle
- `card_type: windspeed` - all wind speed heatmap features:
  - Max speed aggregation per bucket
  - Beaufort scale color defaults for mph, km/h, m/s, knots
  - Optional direction overlay (arrow, cardinal, degrees)
  - Auto-detection of wind unit from entity attributes
- Visual editor with conditional field visibility - only relevant fields shown per card type
- Data Aggregation section in editor with explanatory text distinguishing aggregation mode from statistic type
- Compatible with Home Assistant 2026.3+ (uses ha-selector instead of deprecated mwc-list-item)
- All color interpolation methods (RGB, Gamma, HSL, LAB)
- Navigation controls (back/forward/current)
- Long-term statistics support (data_source: statistics)
- Compact mode and compact header mode
- Legend bar with label collision detection
- Tooltip on cell click

### Backward Compatibility

Existing configurations using `ha-temperature-heatmap-card` or `windspeed-heatmap-card`
continue to work without changes. The card auto-detects its type from the element name
when `card_type` is not specified in the config.
