# Frostline

A forecast chart card for Home Assistant, built with [Lit](https://lit.dev) and TypeScript.

Temperature, precipitation, wind and other forecast data in stacked charts. The temperature line and
background blend from red to blue around freezing, precipitation bars turn white for snow, and wind
gusts are shown as a band above the wind speed line.

Click the weather icon or the chart for a long-term forecast table, in the style of Yr's table view: about 10 days of 6-hour
periods from [MET Norway](https://api.met.no/weatherapi/locationforecast/2.0/documentation) (the data
behind Yr), with condition, temperature, precipitation range, and wind with gusts and direction.
Each day ends with its expected total precipitation. Expand a day for every hour. The card fetches it for Home Assistant's home location only while the
table is open, and honours Met.no's cache time. With `forecast_source: entity` the table uses the
weather entity instead (6-hour periods for the hourly part, then one row per day), which is also the
fallback if Met.no cannot be reached.

<img src="docs/screenshot-dark.png" width="568" alt="Frostline card in a dark theme: condition and temperature header, condition icons, temperature curve blending from blue below freezing to red above, white snow bars and blue rain bars, wind speed line with a shaded gust band, and a legend">

## Installation

### HACS (recommended)

1. In Home Assistant, open **HACS → ⋮ → Custom repositories**.
2. Add `https://github.com/mnordseth/frostline-card` with type **Dashboard**.
3. Find **Frostline** in HACS and click **Download**. HACS adds the dashboard resource for you.
4. Reload the browser, then add the card from the card picker ("Frostline") or with `type: custom:frostline-card`.

### Manual

1. Download `dist/frostline-card.js` from this repository and copy it to `<config>/www/frostline-card.js`.
2. Add it under **Settings → Dashboards → ⋮ → Resources** as `/local/frostline-card.js` (JavaScript module).
   The Resources menu only appears with **Advanced mode** enabled in your user profile.

## Credits

The long-term table's forecast data is from [MET Norway](https://www.met.no/), licensed under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

The weather condition icons are from the [Home Assistant frontend](https://github.com/home-assistant/frontend)
(Apache License 2.0), so they match Home Assistant's own weather card. Theme variables such as
`--weather-icon-sun-color` and `--weather-icon-cloud-front-color` recolour them here too.

## Development

Requires Node.js 20+.

```bash
npm install
npm run watch      # rebuilds dist/frostline-card.js on change
npm run preview    # rebuild on change + preview with mock data at http://localhost:5173/dev/preview.html
npm run deploy     # build, copy to $HA_WWW (default ~/hass/config/www), bump the HA resource URL
```

`npm run deploy` points the dashboard resource at `?v=<hash of the build>`, so browsers load the new
version after a normal reload. HA otherwise tells browsers to cache `/local` files for 31 days. This needs a
long-lived access token: copy `.env.example` to `.env` and fill in `HA_TOKEN`. Without a token the
deploy still copies the file, and you need to change the resource URL by hand.

### Local Home Assistant

```bash
cd dev
docker compose up
```

Open http://localhost:8123. The `demo` integration provides `weather.*` entities to test with,
and the card is already registered as a resource at `/local/frostline/frostline-card.js`.
Hard-refresh the browser (Ctrl+Shift+R) after each rebuild.

`dist/frostline-card.js` is committed, because HACS installs it from the repository. Run `npm run build`
before committing source changes so the two stay in step.

## Configuration

```yaml
type: custom:frostline-card
entity: weather.home
forecast_type: hourly        # hourly | daily | twice_daily
forecast_slots: 48           # how many forecast entries to plot
wind_speed_unit: m/s         # m/s | km/h | mph | kn | ft/s (default: the entity's unit)
snow_opacity: 60             # opacity of snow / sleet bars in % (10–100)
series:                      # what to plot, in this order
  - temperature
  - precipitation
  - wind_speed
  - wind_gust_speed
show_current_condition: false     # current condition (icon + name) at the top left
show_current_temperature: false   # large current temperature at the top right
current_temperature_entity: sensor.outdoor_temperature   # optional: read it from a sensor instead
show_conditions: true        # condition icons along the top
show_wind_speed: true        # quick toggle for the wind speed line
show_wind_gust: true         # quick toggle for the wind gust line
show_wind_direction: true    # wind arrows above the time axis
show_tooltip: true           # crosshair + values on hover (drag on touch screens)
show_legend: true            # click a legend entry to hide/show it
show_updated: true           # "Forecast received" timestamp
forecast_table: true         # click the icon or chart for the long-term table (false: more-info dialog)
forecast_source: metno       # metno (10 days) | entity (the weather entity's forecast)
latitude: 59.91              # optional position for Met.no (default: Home Assistant's home location)
longitude: 10.75
series_options:              # optional per-series overrides (YAML only)
  apparent_temperature:
    color: "#ffcc00"
    style: line              # line | dashed | area | bar | band
  temperature:
    color_below_zero: "#3d8bff"  # line + fill colour below freezing (default blue)
    color_transition: 2          # blend over ±2° around freezing (0 = hard switch)
  precipitation:
    snow_color: "#ffffff"        # bars for hours forecast as snow
    sleet_color: "#b9dcff"       # bars for hours forecast as sleet (snowy-rainy)
  humidity:
    panel: wind              # put it in another series' panel
    axis: right              # left | right
    name: RH
```

Everything except `series_options` can also be set in the visual editor.

### Available series

| Key | Default panel | Style |
| --- | --- | --- |
| `temperature` | temperature | area |
| `templow` | temperature | line |
| `apparent_temperature` | temperature | dashed |
| `dew_point` | temperature | dashed |
| `precipitation` | temperature (right axis) | bar |
| `precipitation_probability` | percent | line |
| `humidity` | percent | line |
| `cloud_coverage` | percent | area |
| `pressure` | pressure | line |
| `wind_speed` | wind | line |
| `wind_gust_speed` | wind | band (from wind speed up to gusts; dashed if wind speed is hidden) |
| `uv_index` | uv | area |

Series that share a panel are drawn in the same chart. Panels appear in the order their first
series is listed. Which fields have data depends on the weather integration: a series with no
data appears greyed out in the legend.

## Project layout

| Path | Purpose |
| --- | --- |
| `src/frostline-card.ts` | Card element: config, editor schema, legend, forecast subscription |
| `src/editor.ts` | Visual editor (shows defaults, saves only changed options) |
| `src/metno.ts` | Met.no Locationforecast client and its 6-hour table |
| `src/table.ts` | Long-term forecast table: 6-hour periods and daily rows |
| `src/chart.ts` | SVG chart renderer (panels, axes, curves, bars, icons, wind arrows) |
| `src/series.ts` | Series definitions (label, colour, style, panel, unit) |
| `src/forecast.ts` | `weather/subscribe_forecast` helper, condition icons, day/night |
| `src/styles.ts` | Card CSS |
| `src/types.ts` | Minimal HA types |
| `dev/` | Mock-data preview page, and a Docker-based HA instance for local testing |
| `hacs.json` | HACS metadata, for distributing via HACS later |
