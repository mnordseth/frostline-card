// Minimal Home Assistant types — enough for this card without pulling in a big dependency.

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
  last_changed: string;
  last_updated: string;
}

export interface HomeAssistant {
  states: Record<string, HassEntity>;
  language: string;
  locale: { language: string; number_format: string; time_format: string };
  themes: { darkMode: boolean };
  config?: { latitude?: number; longitude?: number };
  localize?: (key: string, ...args: unknown[]) => string;
  connection: {
    subscribeMessage<T>(
      callback: (msg: T) => void,
      msg: Record<string, unknown>,
    ): Promise<() => Promise<void>>;
  };
}

export type ForecastType = "daily" | "hourly" | "twice_daily";

/** Forecast fields that can be plotted. */
export type SeriesKey =
  | "temperature"
  | "templow"
  | "apparent_temperature"
  | "dew_point"
  | "precipitation"
  | "precipitation_probability"
  | "humidity"
  | "cloud_coverage"
  | "pressure"
  | "wind_speed"
  | "wind_gust_speed"
  | "uv_index";

export type SeriesStyle = "line" | "dashed" | "area" | "bar" | "band";

/** Per-series overrides (YAML only). */
export interface SeriesOptions {
  name?: string;
  color?: string;
  style?: SeriesStyle;
  /** Series with the same panel name share a chart panel. */
  panel?: string;
  axis?: "left" | "right";
  /** Area fill colour below freezing (temperature series). */
  color_below_zero?: string;
  /** Degrees either side of freezing over which the colours blend (default 2 °C / 3.6 °F; 0 = hard switch). */
  color_transition?: number;
  /** Bar colours when the hour is forecast as snow / sleet (precipitation). */
  snow_color?: string;
  sleet_color?: string;
}

export type WindSpeedUnit = "m/s" | "km/h" | "mph" | "kn" | "ft/s";

export interface FrostlineConfig {
  type: string;
  entity: string;
  forecast_type?: ForecastType;
  forecast_slots?: number;
  /** Opacity of snow / sleet bars, in percent. */
  snow_opacity?: number;
  /** Convert wind speed and gusts to this unit. Default: the entity's unit. */
  wind_speed_unit?: WindSpeedUnit;
  series?: SeriesKey[];
  series_options?: Partial<Record<SeriesKey, SeriesOptions>>;
  /** Show the current condition (icon + name) at the top left of the card. */
  show_current_condition?: boolean;
  /** Show the current temperature at the top of the card. */
  show_current_temperature?: boolean;
  /** Sensor to read the current temperature from, instead of the weather entity. */
  current_temperature_entity?: string;
  show_conditions?: boolean;
  show_wind_direction?: boolean;
  show_wind_speed?: boolean;
  show_wind_gust?: boolean;
  show_tooltip?: boolean;
  show_legend?: boolean;
  show_updated?: boolean;
  /** Clicking the card opens a long-term forecast table (otherwise: more-info). */
  forecast_table?: boolean;
  /** Where the long-term table gets its data: Met.no (10 days, default) or the weather entity. */
  forecast_source?: "metno" | "entity";
  /** Position for the Met.no forecast. Default: Home Assistant's home location. */
  latitude?: number;
  longitude?: number;
}

export interface ForecastItem {
  datetime: string;
  condition?: string;
  is_daytime?: boolean;
  temperature?: number;
  templow?: number;
  apparent_temperature?: number;
  dew_point?: number;
  precipitation?: number;
  precipitation_probability?: number;
  humidity?: number;
  cloud_coverage?: number;
  pressure?: number;
  wind_speed?: number;
  wind_gust_speed?: number;
  wind_bearing?: number;
  uv_index?: number;
}

export interface ForecastEvent {
  type: ForecastType;
  forecast: ForecastItem[] | null;
}

declare global {
  interface Window {
    customCards?: Array<{
      type: string;
      name: string;
      description?: string;
      preview?: boolean;
      documentationURL?: string;
    }>;
  }
}
