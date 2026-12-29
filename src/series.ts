import type { ForecastItem, HassEntity, SeriesKey, SeriesOptions, SeriesStyle, FrostlineConfig } from "./types";

interface SeriesDef {
  label: string;
  color: string;
  style: SeriesStyle;
  panel: string;
  axis: "left" | "right";
  /** Unit, read from the weather entity's attributes. */
  unit: (attrs: Record<string, any>) => string;
  /** Hard axis bounds. */
  min?: number;
  max?: number;
  /** Axis top is at least this high, so small values don't look huge. */
  softMax?: number;
  colorBelowZero?: string;
  /** Bar colours for hours forecast as snow / sleet (precipitation). */
  colorSnow?: string;
  colorSleet?: string;
  /** For style "band": the series the band starts from. */
  bandBase?: SeriesKey;
}

const tempUnit = (a: Record<string, any>) => a.temperature_unit ?? "°";

export const SERIES: Record<SeriesKey, SeriesDef> = {
  temperature: {
    label: "Temperature", color: "#ff4d4d", style: "area", panel: "temperature", axis: "left", unit: tempUnit,
    colorBelowZero: "#3d8bff",
  },
  templow: { label: "Low temperature", color: "#4fc3f7", style: "line", panel: "temperature", axis: "left", unit: tempUnit },
  apparent_temperature: { label: "Feels like", color: "#ff9e80", style: "dashed", panel: "temperature", axis: "left", unit: tempUnit },
  dew_point: { label: "Dew point", color: "#4dd0e1", style: "dashed", panel: "temperature", axis: "left", unit: tempUnit },
  precipitation: {
    label: "Precipitation", color: "#2196f3", style: "bar", panel: "temperature", axis: "right",
    unit: (a) => a.precipitation_unit ?? "mm", min: 0, softMax: 1,
    colorSnow: "#ffffff", colorSleet: "#b9dcff",
  },
  precipitation_probability: {
    label: "Precipitation probability", color: "#64b5f6", style: "line", panel: "percent", axis: "left",
    unit: () => "%", min: 0, max: 100,
  },
  humidity: { label: "Humidity", color: "#26a69a", style: "line", panel: "percent", axis: "left", unit: () => "%", min: 0, max: 100 },
  cloud_coverage: { label: "Cloud coverage", color: "#90a4ae", style: "area", panel: "percent", axis: "left", unit: () => "%", min: 0, max: 100 },
  pressure: { label: "Pressure", color: "#bcaaa4", style: "line", panel: "pressure", axis: "left", unit: (a) => a.pressure_unit ?? "hPa" },
  wind_speed: {
    label: "Wind speed", color: "#b44dff", style: "line", panel: "wind", axis: "left",
    unit: (a) => a.wind_speed_unit ?? "m/s", min: 0, softMax: 4,
  },
  wind_gust_speed: {
    label: "Wind gusts", color: "#c58cff", style: "band", panel: "wind", axis: "left",
    unit: (a) => a.wind_speed_unit ?? "m/s", min: 0, softMax: 4, bandBase: "wind_speed",
  },
  uv_index: { label: "UV index", color: "#ffb300", style: "area", panel: "uv", axis: "left", unit: () => "UV", min: 0, softMax: 3 },
};

export const SERIES_KEYS = Object.keys(SERIES) as SeriesKey[];

export const DEFAULT_SERIES: SeriesKey[] = ["temperature", "precipitation", "wind_speed", "wind_gust_speed"];

export interface ResolvedSeries {
  key: SeriesKey;
  label: string;
  color: string;
  style: SeriesStyle;
  panel: string;
  axis: "left" | "right";
  unit: string;
  min?: number;
  max?: number;
  softMax?: number;
  colorBelowZero?: string;
  colorTransition?: number;
  colorSnow?: string;
  colorSleet?: string;
  /** 0–1, for snow / sleet bars. */
  snowOpacity: number;
  bandBase?: SeriesKey;
}

export function resolveSeries(config: FrostlineConfig, entity: HassEntity): ResolvedSeries[] {
  const attrs = { ...entity.attributes, wind_speed_unit: config.wind_speed_unit ?? entity.attributes.wind_speed_unit };
  return (config.series ?? DEFAULT_SERIES).map((key) => {
    const def = SERIES[key];
    const o: SeriesOptions = config.series_options?.[key] ?? {};
    return {
      key,
      label: o.name ?? def.label,
      color: o.color ?? def.color,
      style: o.style ?? def.style,
      panel: o.panel ?? def.panel,
      axis: o.axis ?? def.axis,
      unit: def.unit(attrs),
      colorBelowZero: o.color_below_zero ?? def.colorBelowZero,
      colorTransition: o.color_transition,
      colorSnow: o.snow_color ?? def.colorSnow,
      colorSleet: o.sleet_color ?? def.colorSleet,
      snowOpacity: Math.min(100, Math.max(0, config.snow_opacity ?? 60)) / 100,
      bandBase: def.bandBase,
      min: def.min,
      max: def.max,
      softMax: def.softMax,
    };
  });
}

/** Factors to m/s. */
export const WIND_TO_MS: Record<string, number> = { "m/s": 1, "km/h": 1 / 3.6, mph: 0.44704, kn: 0.514444, "ft/s": 0.3048 };

/** Returns the forecast with wind speed and gusts converted between units. */
export function convertWind(items: ForecastItem[], from: string | undefined, to: string | undefined): ForecastItem[] {
  if (!from || !to || from === to || !(from in WIND_TO_MS) || !(to in WIND_TO_MS)) return items;
  const k = WIND_TO_MS[from] / WIND_TO_MS[to];
  const conv = (v?: number) => (v == null ? v : Math.round(v * k * 10) / 10);
  return items.map((f) => ({ ...f, wind_speed: conv(f.wind_speed), wind_gust_speed: conv(f.wind_gust_speed) }));
}

export type PrecipitationKind = "rain" | "snow" | "sleet";

export function precipitationKind(condition: string | undefined): PrecipitationKind {
  return condition === "snowy" ? "snow" : condition === "snowy-rainy" ? "sleet" : "rain";
}

/** Bar colour for a forecast entry: snow / sleet colours when the condition says so. */
export function precipitationColor(s: ResolvedSeries, condition: string | undefined): string {
  const kind = precipitationKind(condition);
  return (kind === "snow" ? s.colorSnow : kind === "sleet" ? s.colorSleet : undefined) ?? s.color;
}
