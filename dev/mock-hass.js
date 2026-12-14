// Fake `hass` object for previewing the card outside Home Assistant.

const round = (v, d = 1) => Math.round(v * 10 ** d) / 10 ** d;

function hourly(n = 48) {
  const start = new Date();
  start.setMinutes(0, 0, 0);
  start.setHours(start.getHours() + 1);
  return Array.from({ length: n }, (_, i) => {
    const t = new Date(start.getTime() + i * 3600e3);
    const h = t.getHours();
    const precip = Math.max(0, round(Math.sin(i / 3) * 0.8 + (i > 34 && i < 40 ? 1 : 0) - 0.2));
    const wind = round((6 + 1.5 * Math.sin(i / 6) + 0.5 * Math.sin(i / 2)) * 3.6);
    const daytime = h >= 9 && h < 15;
    return {
      datetime: t.toISOString(),
      condition: precip > 0.3 ? (i > 30 ? "rainy" : i > 20 ? "snowy-rainy" : "snowy") : i % 5 === 0 && daytime ? "partlycloudy" : i % 7 === 0 ? "sunny" : "cloudy",
      temperature: i < 14 ? round(-5 + i * 0.36) : round(0.25 + 0.3 * Math.sin(i / 2.2) + Math.max(0, i - 30) * 0.12),
      apparent_temperature: round(-8 + 1.2 * Math.sin((h - 9) / 3.8) + i / 30),
      dew_point: round(-6 + Math.sin(i / 10)),
      precipitation: precip,
      precipitation_probability: Math.min(100, Math.round(precip * 60 + 10)),
      humidity: Math.round(80 + 10 * Math.sin(i / 8)),
      cloud_coverage: Math.round(70 + 30 * Math.sin(i / 5)),
      pressure: round(1008 + 6 * Math.sin(i / 20), 0),
      wind_speed: wind,
      wind_gust_speed: round(wind + (4 + Math.sin(i / 3)) * 3.6),
      wind_bearing: 300 + 40 * Math.sin(i / 10),
      uv_index: daytime ? round(Math.max(0, Math.sin(((h - 9) / 6) * Math.PI)), 1) : 0,
    };
  });
}

function daily(n = 7) {
  const start = new Date();
  start.setHours(12, 0, 0, 0);
  return Array.from({ length: n }, (_, i) => ({
    datetime: new Date(start.getTime() + i * 86400e3).toISOString(),
    condition: ["cloudy", "snowy", "partlycloudy", "sunny", "cloudy", "rainy", "fog"][i % 7],
    temperature: round(-1 + 2 * Math.sin(i)),
    templow: round(-6 + 2 * Math.sin(i)),
    precipitation: round(Math.max(0, 3 * Math.sin(i * 1.7))),
    wind_speed: round(5 + 2 * Math.cos(i)),
    wind_gust_speed: round(10 + 3 * Math.cos(i)),
    wind_bearing: 200 + i * 20,
  }));
}

export function createMockHass() {
  const today = new Date();
  const at = (h, m, addDays) => {
    const d = new Date(today);
    d.setDate(d.getDate() + addDays);
    d.setHours(h, m, 0, 0);
    return d.toISOString();
  };
  return {
    language: "en",
    locale: { language: "en-US", number_format: "language", time_format: "24" },
    themes: { darkMode: true },
    states: {
      "weather.home": {
        entity_id: "weather.home",
        state: "cloudy",
        attributes: {
          friendly_name: "Home",
          temperature: -5.1,
          temperature_unit: "°C",
          precipitation_unit: "mm",
          wind_speed_unit: "km/h",
          pressure_unit: "hPa",
          supported_features: 3, // daily + hourly
        },
      },
      "sensor.outdoor_temperature": {
        entity_id: "sensor.outdoor_temperature",
        state: "-4.6",
        attributes: { friendly_name: "Outdoor temperature", unit_of_measurement: "°C", device_class: "temperature" },
      },
      "sun.sun": {
        entity_id: "sun.sun",
        state: "below_horizon",
        attributes: { next_rising: at(9, 15, 1), next_setting: at(15, 15, 0) },
      },
    },
    connection: {
      subscribeMessage(callback, msg) {
        setTimeout(() => callback({ type: msg.forecast_type, forecast: msg.forecast_type === "daily" ? daily() : hourly() }));
        return Promise.resolve(async () => {});
      },
    },
  };
}
