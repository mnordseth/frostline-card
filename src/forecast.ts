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
