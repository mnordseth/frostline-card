import { LitElement, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { DEFAULT_SERIES, SERIES, SERIES_KEYS } from "./series";
import type { HomeAssistant, FrostlineConfig } from "./types";

export const EDITOR_TAG = "frostline-card-editor";

/** Values the card uses when an option is not set. The editor shows these too. */
export const DEFAULTS: Omit<FrostlineConfig, "type" | "entity"> = {
  forecast_type: "hourly",
  forecast_slots: 48,
  snow_opacity: 60,
  series: DEFAULT_SERIES,
  show_current_condition: false,
  show_current_temperature: false,
  show_conditions: true,
  show_wind_direction: true,
  show_wind_speed: true,
  show_wind_gust: true,
  show_tooltip: true,
  show_legend: true,
  show_updated: true,
  forecast_table: true,
  forecast_source: "metno",
};

const LABELS: Record<string, string> = {
  entity: "Weather entity",
  forecast_type: "Forecast type",
  forecast_slots: "Number of forecast entries",
  snow_opacity: "Snow bar opacity",
  wind_speed_unit: "Wind speed unit",
  series: "Data to show in the chart",
  show_current_condition: "Show current condition",
  show_current_temperature: "Show current temperature",
  current_temperature_entity: "Current temperature from sensor (optional)",
  show_conditions: "Show condition icons",
  show_wind_direction: "Show wind direction",
  show_wind_speed: "Show wind speed",
  show_wind_gust: "Show wind gusts",
  show_tooltip: "Show values on hover",
  show_legend: "Show legend",
  show_updated: "Show 'forecast received' time",
  forecast_table: "Open long-term table on click",
  forecast_source: "Long-term table data",
};

const SCHEMA = [
        { name: "entity", required: true, selector: { entity: { domain: "weather" } } },
        {
          type: "grid",
          name: "",
          schema: [
            {
              name: "forecast_type",
              selector: {
                select: {
                  mode: "dropdown",
                  options: [
                    { value: "hourly", label: "Hourly" },
                    { value: "daily", label: "Daily" },
                    { value: "twice_daily", label: "Twice daily" },
                  ],
                },
              },
            },
            { name: "forecast_slots", selector: { number: { min: 1, max: 168, mode: "box" } } },
          ],
        },
        {
          name: "wind_speed_unit",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "m/s", label: "m/s" },
                { value: "km/h", label: "km/h" },
                { value: "mph", label: "mph" },
                { value: "kn", label: "knots" },
                { value: "ft/s", label: "ft/s" },
              ],
            },
          },
        },
        {
          name: "series",
          selector: {
            select: {
              multiple: true,
              reorder: true,
              options: SERIES_KEYS.map((k) => ({ value: k, label: SERIES[k].label })),
            },
          },
        },
        {
          name: "snow_opacity",
          selector: { number: { min: 10, max: 100, step: 5, mode: "slider", unit_of_measurement: "%" } },
        },
        {
          type: "grid",
          name: "",
          schema: [
            { name: "show_current_condition", selector: { boolean: {} } },
            { name: "show_current_temperature", selector: { boolean: {} } },
            { name: "show_conditions", selector: { boolean: {} } },
            { name: "show_wind_speed", selector: { boolean: {} } },
            { name: "show_wind_gust", selector: { boolean: {} } },
            { name: "show_wind_direction", selector: { boolean: {} } },
            { name: "show_tooltip", selector: { boolean: {} } },
            { name: "show_legend", selector: { boolean: {} } },
            { name: "show_updated", selector: { boolean: {} } },
            { name: "forecast_table", selector: { boolean: {} } },
          ],
        },
        {
          name: "forecast_source",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "metno", label: "Met.no (10 days, 6-hour periods)" },
                { value: "entity", label: "Weather entity" },
              ],
            },
          },
        },
        {
          name: "current_temperature_entity",
          selector: { entity: { filter: { domain: "sensor", device_class: "temperature" } } },
        },
      ];

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/**
 * Card editor: shows the effective value of every option (defaults filled in),
 * and saves only the options that differ from the defaults.
 */
@customElement(EDITOR_TAG)
export class FrostlineCardEditor extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: FrostlineConfig;

  public setConfig(config: FrostlineConfig): void {
    this._config = config;
  }

  /** The weather entity's own wind unit: what the card uses when wind_speed_unit is unset. */
  private _entityWindUnit(config: Record<string, unknown>): string | undefined {
    const e = typeof config.entity === "string" ? this.hass?.states[config.entity] : undefined;
    return e?.attributes.wind_speed_unit;
  }

  protected render() {
    if (!this.hass || !this._config) return nothing;
    const data = { ...DEFAULTS, ...this._config } as Record<string, unknown>;
    data.wind_speed_unit ??= this._entityWindUnit(data);
    return html`
      <ha-form
        .hass=${this.hass}
        .data=${data}
        .schema=${SCHEMA}
        .computeLabel=${(s: { name: string }) => LABELS[s.name] ?? s.name}
        .computeHelper=${(s: { name: string }) =>
          s.name === "current_temperature_entity"
            ? "Used when 'Show current temperature' is on. Leave empty to use the weather entity."
            : undefined}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `;
  }

  private _valueChanged(ev: CustomEvent<{ value: Record<string, unknown> }>): void {
    ev.stopPropagation();
    const value = ev.detail.value;
    const config: Record<string, unknown> = { type: this._config!.type };
    for (const [key, v] of Object.entries(value)) {
      if (v === undefined || v === "" || key === "type") continue;
      if (key in DEFAULTS && same(v, DEFAULTS[key as keyof typeof DEFAULTS])) continue;
      if (key === "wind_speed_unit" && v === this._entityWindUnit(value)) continue;
      config[key] = v;
    }
    this._config = config as unknown as FrostlineConfig;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }
}
