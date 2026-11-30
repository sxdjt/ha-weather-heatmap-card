# Weather Heatmap Card

![GitHub Release](https://img.shields.io/github/v/release/sxdjt/ha-weather-heatmap-card?style=for-the-badge)
[![AI Assisted](https://img.shields.io/badge/AI-Claude%20Code-AAAAAA.svg?style=for-the-badge)](https://claude.ai/code)
![GitHub License](https://img.shields.io/github/license/sxdjt/ha-weather-heatmap-card?style=for-the-badge)

A custom Home Assistant Lovelace card that displays sensor data as a color-coded heatmap, showing hourly patterns across multiple days. A single card handles temperature, wind speed, humidity, and any other numeric sensor via the `card_type` configuration option.

Replaces and supersedes the separate [Temperature Heatmap Card](https://github.com/sxdjt/ha-temperature-heatmap) and [Windspeed Heatmap Card](https://github.com/sxdjt/ha-windspeed-heatmap). Existing configurations using the legacy element names (`ha-temperature-heatmap-card`, `windspeed-heatmap-card`) continue to work without changes.

<img width="800" height="602" alt="example" src="https://github.com/user-attachments/assets/3b97d750-5037-45f5-a74a-7842b99564dc" />

## Features

- Single card handles temperature, wind speed, humidity, and any numeric sensor via `card_type`
- Visual configuration editor with context-sensitive fields
- Color interpolation with multiple methods (RGB, HSL, LAB, Gamma)
- Configurable time periods (1-365 days) and intervals (1, 2, 3, 4, 6, 8, 12 or 24 hours)
- Long-term statistics support (data beyond recorder history)
- Navigation between time periods (previous/next/current)
- Interactive Avg/Min/Max toggle button in the header for all card types - switches display mode instantly without refetching data
- Min/Max/Avg statistics footer with legend bar
- Cell sizing customization and a compact header
- Tooltip on cell click

**Temperature mode** (`card_type: temperature`):
- Average, min, or max aggregation per time cell
- Auto-detection of Fahrenheit/Celsius with matching default color scale
- Hour filtering (e.g., daytime only)
- Configurable decimal precision and degree symbol
- Gap filling (forward-fill last known value)
- Optional forecast from a `weather.*` entity: `daily` appends future day columns with a condition icon and high/low; `hourly` fills the next day's hourly cells with forecast temperatures, rendered dimmer than live data

**Wind speed mode** (`card_type: windspeed`):
- Default colors based on the Beaufort scale (Force 0-12)
- Auto-detection of unit (mph, km/h, m/s, knots) with matching thresholds
- Optional wind direction overlay (arrow, cardinal, or degrees)
- Circular mean averaging for direction data
- Max/Avg/Min toggle in header (defaults to Max for peak gust display)

**Humidity mode** (`card_type: humidity`):
- Comfort-based color scale: blue/cyan for dry (below 45%), green for ideal (45-60%), yellow/orange/red for humid (60% and above)
- Fixed % unit — no configuration needed
- Shares temperature's aggregation, hour filtering, and gap filling options

**Generic mode** (`card_type: generic`):
- Accepts any numeric sensor (CO2, light level, pressure, power, etc.)
- No default color scale — configure `color_thresholds` for your sensor's value range
- Shares all standard options: aggregation, hour filtering, gap filling, statistics

## Installation

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=sxdjt&repository=ha-weather-heatmap-card)

## Configuration

### Minimal Configuration

```yaml
type: custom:ha-weather-heatmap-card
card_type: temperature
entity: sensor.outdoor_temperature
```

```yaml
type: custom:ha-weather-heatmap-card
card_type: windspeed
entity: sensor.wind_speed
direction_entity: sensor.wind_direction
```

```yaml
type: custom:ha-weather-heatmap-card
card_type: humidity
entity: sensor.outdoor_humidity
```

```yaml
# Temperature history with a 3-day daily forecast appended
type: custom:ha-weather-heatmap-card
card_type: temperature
entity: sensor.outdoor_temperature
forecast_entity: weather.home
forecast_days: 3
```

```yaml
# Temperature history with the next day's hourly forecast (dimmed cells)
type: custom:ha-weather-heatmap-card
card_type: temperature
entity: sensor.outdoor_temperature
forecast_entity: weather.home
forecast_type: hourly
forecast_days: 1
forecast_dim: 0.5
forecast_offset: -2
```

```yaml
type: custom:ha-weather-heatmap-card
card_type: generic
entity: sensor.indoor_co2
unit: ppm
color_thresholds:
  - { value: 400,  color: "#4caf50" }
  - { value: 800,  color: "#ffeb3b" }
  - { value: 1200, color: "#ff9800" }
  - { value: 1500, color: "#f44336" }
```

### Migrating from legacy cards

No changes required. Legacy element names continue to work:

```yaml
# These still work as before
type: custom:ha-temperature-heatmap-card
entity: sensor.outdoor_temperature
```

```yaml
type: custom:windspeed-heatmap-card
entity: sensor.wind_speed
```

## Configuration Options

### Common Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `entity` | string | **Required** | Sensor entity ID |
| `aggregation_mode` | string | `"average"` (`"max"` for wind) | What each cell shows: the `"average"`, `"min"` or `"max"` of the readings in its interval. The starting mode; the header button switches it |
| `card_type` | string | `"temperature"` | Card mode: `"temperature"`, `"windspeed"`, `"humidity"`, or `"generic"` |
| `cell_font_size` | number/string | `11` | Cell font size in pixels (6-24) |
| `cell_gap` | number/string | `2` | Gap between cells in pixels (0-20) |
| `cell_height` | number/string | `36` | Cell height in pixels (10-200). Not used while the card has a set number of rows in a sections view (see [Card Height](#card-height)). In cells too short for their numbers (about 12px at the default font) the numbers are hidden, and when rows are shorter than a line of text only every other (or every Nth) time label is shown |
| `cell_padding` | number/string | `2` | Padding inside cells in pixels (0-20) |
| `cell_width` | number/string | `"1fr"` | Column width (1fr, auto, 60px, 25%, etc.); a number is pixels (10-500). This is the most a column takes: in a narrower card the columns shrink to fit, and when they get too narrow for their numbers the numbers are hidden (colors stay; the value is in the tooltip) |
| `click_action` | string | `"more-info"` | Cell click: `"more-info"`, `"tooltip"`, or `"none"` |
| `color_interpolation` | string | `"hsl"` | Interpolation method: `"rgb"`, `"gamma"`, `"hsl"`, or `"lab"` |
| `color_thresholds` | array | See below | Custom color mapping |
| `compact_header` | boolean | `false` | Reduce header/footer padding and nav size |
| `data_source` | string | `"auto"` | `"auto"`, `"history"`, or `"statistics"`. `auto` uses long-term statistics (hourly), and the recorder history for sensors that have none (no `state_class`) |
| `days` | number | `7` | Number of days to display (1-365) |
| `fill_gaps` | boolean | `false` | Forward-fill last known value into empty past cells. **NOTE:** displays carried-forward data where none exists — use with care |
| `fill_gaps_style` | string | `"dimmed"` | How filled cells appear: `"dimmed"` (reduced opacity + dashed border) or `"none"` (same as real data). Tooltips always label estimated values. |
| `interpolate_colors` | boolean | `false` | Smooth color gradient between thresholds |
| `refresh_interval` | number | `300` | Refresh interval in seconds (minimum 10) |
| `rounded_corners` | boolean | `true` | Rounded cell corners |
| `show_entity_name` | boolean | `false` | Show entity name in footer |
| `show_footer` | boolean | `true` | Show Min/Max/Avg statistics footer panel |
| `show_legend` | boolean | `false` | Show color legend bar |
| `show_month_year` | boolean | `true` | Show month/year label above the grid |
| `show_title` | boolean | `true` | Show the title in the header. An empty `title` keeps the default title; use `show_title: false` to hide it |
| `statistic_type` | string | - | Older option, superseded by `aggregation_mode`. When `aggregation_mode` is not set, it picks the starting mode (`"mean"` = average, `"min"`, `"max"`) |
| `time_format` | string | `"24"` | Time format: `"12"` or `"24"` |
| `time_interval` | number | `2` | Hours per row: 1, 2, 3, 4, 6, 8, 12 or 24 |
| `title` | string | per type | Card title. Defaults to "Temperature History", "Wind Speed History", "Humidity History" or "Sensor History" |

### Temperature and Humidity Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `decimals` | number | `1` (temp) / `0` (humidity) | Decimal places shown (0-2) |
| `end_hour` | number | `23` | Last hour to display (0-23) |
| `start_hour` | number | `0` | First hour to display (0-23) |

### Temperature-Only Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `forecast_days` | number | `3` | Number of forecast days to append (1-7) |
| `forecast_dim` | number | `0.5` | How much dimmer hourly forecast cells are than live data: `0` = no dimming, `1` = fully transparent. Only applies when `forecast_type: hourly` |
| `forecast_entity` | string | | A `weather.*` entity supplying the forecast. When set, future forecast columns are appended to the grid |
| `forecast_offset` | number | `0` | Added to every forecast temperature (daily high/low and hourly cells) before display and coloring, e.g. `-2` for a forecast that runs 2 degrees warmer than your sensor. Decimals allowed. Measured values are unchanged |
| `forecast_type` | string | `"daily"` | `"daily"` appends future day columns with a forecast header row (condition icon + high/low); `"hourly"` fills the appended future day cells with hourly forecast temperatures |
| `show_degree_symbol` | boolean | `true` | Show degree symbol in cells |
| `unit` | string | auto-detect | Override unit (`"°F"`, `"°C"`) |

Forecast notes:

- Forecast is a temperature-only feature and is shown only on the current view (browsing to past periods hides it).
- Forecast data is fetched via the `weather.get_forecasts` service. The `forecast_entity` must be a weather entity that supports the requested forecast type (`daily` or `hourly`).
- Daily mode (`forecast_type: daily`): the forecast row covers the current day (over its existing history column) plus the appended future days. Appended future day columns show only the daily high/low in the forecast row; their hourly cells are left blank.
- Hourly mode (`forecast_type: hourly`): the appended future day columns' hourly cells are filled with forecast temperatures, rendered dimmer than live data (controlled by `forecast_dim`). Buckets the weather entity does not cover render blank. Use `forecast_days: 1` for the next day only, as most weather entities provide roughly one to two days of hourly forecast.
- `forecast_offset` corrects a forecast that is always warmer or colder than your sensor, for example when the forecast station is far from your home. It uses the forecast's own unit and changes forecast values only.
- Forecast values are excluded from the Min/Max/Avg footer statistics.
- Clicking a forecast cell opens the more-info dialog for the weather entity.

### Generic Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `color_thresholds` | array | none | **Required for useful output.** Define value-to-color mappings for your sensor's range |
| `decimals` | number | `1` | Decimal places shown (0-2) |
| `unit` | string | | Unit label shown in cells and tooltips (e.g. `"ppm"`, `"lux"`, `"W"`) |

### Wind Speed Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `decimals` | number | `1` | Decimal places shown (0-2) |
| `direction_entity` | string | | Entity ID for wind direction sensor |
| `direction_format` | string | `"arrow"` | Direction display: `"arrow"`, `"cardinal"`, or `"degrees"` |
| `show_direction` | boolean | `true` | Show direction overlay on cells |
| `unit` | string | auto-detect | Override unit (`"mph"`, `"km/h"`, `"m/s"`, `"kn"`) |

## Default Color Thresholds

### Temperature - Fahrenheit

```yaml
color_thresholds:
  - { value: 0,  color: "#1a237e" }  # Deep freeze
  - { value: 32, color: "#42a5f5" }  # Freezing
  - { value: 40, color: "#80deea" }  # Cold
  - { value: 50, color: "#66bb6a" }  # Cool
  - { value: 60, color: "#4caf50" }  # Comfortable
  - { value: 70, color: "#81c784" }  # Warm-comfortable
  - { value: 75, color: "#ffeb3b" }  # Getting warm
  - { value: 80, color: "#ff9800" }  # Warm
  - { value: 85, color: "#f44336" }  # Hot
```

### Temperature - Celsius

```yaml
color_thresholds:
  - { value: -18, color: "#1a237e" }
  - { value: 0,   color: "#42a5f5" }
  - { value: 4,   color: "#80deea" }
  - { value: 10,  color: "#66bb6a" }
  - { value: 16,  color: "#4caf50" }
  - { value: 21,  color: "#81c784" }
  - { value: 24,  color: "#ffeb3b" }
  - { value: 27,  color: "#ff9800" }
  - { value: 29,  color: "#f44336" }
```

### Humidity

```yaml
color_thresholds:
  - { value: 0,  color: "#1565c0" }  # Very dry
  - { value: 20, color: "#42a5f5" }  # Dry
  - { value: 30, color: "#80deea" }  # Slightly dry
  - { value: 45, color: "#4caf50" }  # Ideal
  - { value: 60, color: "#ffeb3b" }  # Slightly humid
  - { value: 70, color: "#ff9800" }  # Humid
  - { value: 85, color: "#f44336" }  # Very humid
```

### Wind Speed - Beaufort Scale

Thresholds are automatically selected based on the detected unit (mph, km/h, m/s, or knots). Custom `color_thresholds` override auto-detection.

## Card Height

By default the card is as tall as its content. To line it up with the cards beside it in a
sections view, give it a number of rows in the card's **Layout** tab (`grid_options.rows` in
YAML). The card then fills exactly that height: the header, month, dates, legend and footer
keep their size and the cells take the rest. While rows are set, `cell_height` is not used.

```yaml
type: custom:ha-weather-heatmap-card
entity: sensor.outdoor_temperature
grid_options:
  columns: 12
  rows: 8
```

Cells stay between 10px and 200px tall, the range `cell_height` allows. In a slot too short
for 10px cells the card is cut off at the bottom of its slot (it never draws over the next
card): give it more rows, or save space with `compact_header`, `show_footer: false` or
`show_month_year: false`.

## Data Aggregation

**Aggregation Mode** (`aggregation_mode`): what each cell shows, the average, minimum or maximum of the readings in its time interval. From long-term statistics (the default data source) that is the hourly mean, min or max that Home Assistant records; from history, the raw readings. With a 2-hour cell and `max`, the cell shows the highest value from 14:00-15:59. `aggregation_mode` sets the starting mode for every card type (default `average`, and `max` for wind, the peak gust); the **Avg/Min/Max button** in the card header switches it without refetching. Wind cards cycle Max/Avg/Min. The button label shows the current mode.

**Statistic Type** (`statistic_type`): an older option that `aggregation_mode` replaces. When `aggregation_mode` is not set, `statistic_type` picks the starting mode, so existing configs keep their behavior.

## Color Interpolation

By default, cell colors snap to the nearest threshold. Set `interpolate_colors: true` for smooth gradients:

| Method | Description |
|--------|-------------|
| `gamma` | Gamma-corrected RGB - perceptually more uniform than linear |
| `hsl` | HSL color space (default) - vibrant, takes shortest hue path |
| `lab` | LAB color space - perceptually uniform, best for scientific use |
| `rgb` | Linear RGB - simple, can produce muddy intermediate colors |

## License

This project is licensed under the MIT License.

## Support

For issues or feature requests, please visit the [GitHub repository](https://github.com/sxdjt/ha-weather-heatmap-card).
