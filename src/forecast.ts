import {
  mdiAlertCircleOutline,
  mdiWeatherCloudy,
  mdiWeatherCloudyAlert,
  mdiWeatherFog,
  mdiWeatherHail,
  mdiWeatherLightning,
  mdiWeatherLightningRainy,
  mdiWeatherNight,
  mdiWeatherNightPartlyCloudy,
  mdiWeatherPartlyCloudy,
  mdiWeatherPouring,
  mdiWeatherRainy,
  mdiWeatherSnowy,
  mdiWeatherSnowyRainy,
  mdiWeatherSunny,
  mdiWeatherWindy,
  mdiWeatherWindyVariant,
} from "@mdi/js";
import type { ForecastEvent, ForecastType, HassEntity, HomeAssistant } from "./types";

/**
 * Subscribe to forecast updates for a weather entity.
 * Since HA 2023.9 the forecast is no longer an entity attribute;
 * it must be fetched via the `weather/subscribe_forecast` websocket command.
 */
export function subscribeForecast(
  hass: HomeAssistant,
  entityId: string,
  forecastType: ForecastType,
  callback: (event: ForecastEvent) => void,
): Promise<() => Promise<void>> {
  return hass.connection.subscribeMessage<ForecastEvent>(callback, {
    type: "weather/subscribe_forecast",
    entity_id: entityId,
    forecast_type: forecastType,
  });
}

/** Bitmask values from homeassistant.components.weather.WeatherEntityFeature */
const FEATURE: Record<ForecastType, number> = { daily: 1, hourly: 2, twice_daily: 4 };

export function supportsForecastType(supportedFeatures: number | undefined, type: ForecastType): boolean {
  return ((supportedFeatures ?? 0) & FEATURE[type]) !== 0;
}

const ICONS: Record<string, { path: string; color: string }> = {
  "clear-night": { path: mdiWeatherNight, color: "#c5cae9" },
  cloudy: { path: mdiWeatherCloudy, color: "#cfd8dc" },
  exceptional: { path: mdiAlertCircleOutline, color: "#ff7043" },
  fog: { path: mdiWeatherFog, color: "#b0bec5" },
  hail: { path: mdiWeatherHail, color: "#b3e5fc" },
  lightning: { path: mdiWeatherLightning, color: "#ffd54f" },
  "lightning-rainy": { path: mdiWeatherLightningRainy, color: "#ffd54f" },
  partlycloudy: { path: mdiWeatherPartlyCloudy, color: "#ffe082" },
  pouring: { path: mdiWeatherPouring, color: "#64b5f6" },
  rainy: { path: mdiWeatherRainy, color: "#90caf9" },
  snowy: { path: mdiWeatherSnowy, color: "#e3f2fd" },
  "snowy-rainy": { path: mdiWeatherSnowyRainy, color: "#bbdefb" },
  sunny: { path: mdiWeatherSunny, color: "#fdd835" },
  windy: { path: mdiWeatherWindy, color: "#cfd8dc" },
  "windy-variant": { path: mdiWeatherWindyVariant, color: "#cfd8dc" },
};

const NIGHT: Record<string, string> = { sunny: "clear-night", partlycloudy: "partlycloudy-night" };
ICONS["partlycloudy-night"] = { path: mdiWeatherNightPartlyCloudy, color: "#c5cae9" };

/** Darker variants of the pale icon colours, for light themes. */
const LIGHT_THEME_COLORS: Record<string, string> = {
  "clear-night": "#7986cb",
  "partlycloudy-night": "#7986cb",
  cloudy: "#90a4ae",
  fog: "#90a4ae",
  hail: "#4fc3f7",
  partlycloudy: "#ffb300",
  rainy: "#42a5f5",
  snowy: "#4fc3f7",
  "snowy-rainy": "#64b5f6",
  sunny: "#f9a825",
  windy: "#90a4ae",
  "windy-variant": "#90a4ae",
};

export function conditionIcon(
  condition: string | undefined,
  night: boolean,
  darkMode = true,
): { path: string; color: string } {
  const c = condition && night && NIGHT[condition] ? NIGHT[condition] : condition;
  const icon = (c && ICONS[c]) || { path: mdiWeatherCloudyAlert, color: "#9e9e9e" };
  return !darkMode && c && LIGHT_THEME_COLORS[c] ? { ...icon, color: LIGHT_THEME_COLORS[c] } : icon;
}

/**
 * Returns a night test based on sun.sun's next rising/setting times
 * (time of day only, which is accurate enough for a 2-day forecast).
 */
export function nightTester(sun: HassEntity | undefined): (d: Date) => boolean {
  const rising = sun?.attributes.next_rising ? new Date(sun.attributes.next_rising) : undefined;
  const setting = sun?.attributes.next_setting ? new Date(sun.attributes.next_setting) : undefined;
  if (!rising || !setting) return (d) => d.getHours() < 6 || d.getHours() >= 20;
  const rise = rising.getHours() * 60 + rising.getMinutes();
  const set = setting.getHours() * 60 + setting.getMinutes();
  return (d) => {
    const m = d.getHours() * 60 + d.getMinutes();
    return rise < set ? m < rise || m >= set : m >= set && m < rise;
  };
}

const CONDITION_LABELS: Record<string, string> = {
  "clear-night": "Clear, night",
  cloudy: "Cloudy",
  exceptional: "Exceptional",
  fog: "Fog",
  hail: "Hail",
  lightning: "Lightning",
  "lightning-rainy": "Lightning, rainy",
  partlycloudy: "Partly cloudy",
  pouring: "Pouring",
  rainy: "Rainy",
  snowy: "Snowy",
  "snowy-rainy": "Snowy, rainy",
  sunny: "Sunny",
  windy: "Windy",
  "windy-variant": "Windy, cloudy",
};

/** Condition name in the user's language when HA can translate it. */
export function conditionLabel(hass: HomeAssistant, condition: string): string {
  const translated = hass.localize?.(`component.weather.entity_component._.state.${condition}`);
  return translated || CONDITION_LABELS[condition] || condition;
}

const COMPASS = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];

export function compassDirection(bearing: number): string {
  return COMPASS[Math.round((((bearing % 360) + 360) % 360) / 22.5) % 16];
}
