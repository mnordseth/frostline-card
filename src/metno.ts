import { dayKey, dayTitle, type TableDay, type TableRow } from "./table";

/**
 * Long-term table from MET Norway's Locationforecast 2.0 ("complete"), the data
 * behind Yr: hourly for about 2.5 days, then 6-hour steps to about 10 days, with
 * precipitation ranges. Data: MET Norway, CC BY 4.0.
 * https://api.met.no/weatherapi/locationforecast/2.0/documentation
 */

const ENDPOINT = "https://api.met.no/weatherapi/locationforecast/2.0/complete";

interface Period {
  summary?: { symbol_code?: string };
  details?: {
    precipitation_amount?: number;
    precipitation_amount_min?: number;
    precipitation_amount_max?: number;
    air_temperature_max?: number;
    air_temperature_min?: number;
  };
}

export interface MetnoEntry {
  time: string;
  data: {
    instant: {
      details: { air_temperature?: number; wind_speed?: number; wind_speed_of_gust?: number; wind_from_direction?: number };
    };
    next_1_hours?: Period;
    next_6_hours?: Period;
  };
}

export interface MetnoForecast {
  updated?: string;
  timeseries: MetnoEntry[];
}

const cache = new Map<string, { expires: number; data: MetnoForecast }>();

/**
 * Fetch the forecast. MET Norway asks for at most 4 decimals in coordinates and
 * no requests before the previous response expires; both are respected here.
 * Browsers cannot set a User-Agent; the Origin header identifies the dashboard.
 */
export async function fetchMetno(latitude: number, longitude: number): Promise<MetnoForecast> {
  const lat = latitude.toFixed(4), lon = longitude.toFixed(4);
  const key = `${lat},${lon}`;
  const hit = cache.get(key);
  if (hit && hit.expires > Date.now()) return hit.data;
  const r = await fetch(`${ENDPOINT}?lat=${lat}&lon=${lon}`);
  if (!r.ok) throw new Error(`api.met.no: HTTP ${r.status}`);
  const j = await r.json();
  const data: MetnoForecast = { updated: j.properties?.meta?.updated_at, timeseries: j.properties?.timeseries ?? [] };
  const expires = Date.parse(r.headers.get("Expires") ?? "");
  cache.set(key, { data, expires: Number.isFinite(expires) ? expires : Date.now() + 30 * 60e3 });
  return data;
}

/** Met.no symbol code to a Home Assistant condition, as HA's Met.no integration maps them. */
export function metnoCondition(symbol: string | undefined): { condition?: string; night: boolean } {
  if (!symbol) return { night: false };
  const night = symbol.endsWith("_night");
  const s = symbol.replace(/_(day|night|polartwilight)$/, "");
  const condition = s.includes("thunder") ? "lightning-rainy"
    : s === "clearsky" ? (night ? "clear-night" : "sunny")
    : s === "fair" || s === "partlycloudy" ? "partlycloudy"
    : s === "cloudy" ? "cloudy"
    : s === "fog" ? "fog"
    : s.includes("sleet") ? "snowy-rainy"
    : s.includes("snow") ? "snowy"
    : s.startsWith("heavyrain") ? "pouring"
    : s.includes("rain") ? "rainy"
    : undefined;
  return { condition, night };
}

const SEVERITY: Record<string, number> = {
  "clear-night": 0, sunny: 0, partlycloudy: 1, cloudy: 2, fog: 3,
  rainy: 4, "snowy-rainy": 5, snowy: 5, pouring: 6, "lightning-rainy": 8,
};
const WET = new Set(["rainy", "pouring", "snowy", "snowy-rainy", "lightning-rainy"]);

const H = 36e5;
const sum = (xs: (number | undefined)[]) => {
  const v = xs.filter((x): x is number => x != null);
  return v.length ? v.reduce((a, b) => a + b, 0) : undefined;
};
const max = (xs: (number | undefined)[]) => {
  const v = xs.filter((x): x is number => x != null);
  return v.length ? Math.max(...v) : undefined;
};

/** Wind for a period: the windiest instant in it, with the highest gust. */
function wind(entries: MetnoEntry[], k: number) {
  const windiest = entries.reduce<MetnoEntry | undefined>((a, e) => {
    const w = e.data.instant.details.wind_speed;
    return w != null && (a == null || w > (a.data.instant.details.wind_speed ?? -1)) ? e : a;
  }, undefined)?.data.instant.details;
  const gust = max(entries.map((e) => e.data.instant.details.wind_speed_of_gust));
  return {
    wind: windiest?.wind_speed != null ? windiest.wind_speed * k : undefined,
    gust: gust != null ? gust * k : undefined,
    bearing: windiest?.wind_from_direction,
  };
}

/** A row from Met.no's own 6-hour (or 1-hour) summary for an entry. */
function fromSummary(label: string, p: Period, entries: MetnoEntry[], k: number, hourly: boolean): TableRow {
  const { condition, night } = metnoCondition(p.summary?.symbol_code);
  const d = p.details ?? {};
  return {
    label, condition, night,
    temperature: hourly ? entries[0].data.instant.details.air_temperature : d.air_temperature_max ?? entries[0].data.instant.details.air_temperature,
    precipitation: d.precipitation_amount,
    precipitationMin: d.precipitation_amount_min,
    precipitationMax: d.precipitation_amount_max,
    ...wind(entries, k),
  };
}

/** A row aggregated from hourly entries, for periods Met.no has no 6-hour summary for. */
function fromHours(label: string, entries: MetnoEntry[], k: number): TableRow {
  const hours = entries.map((e) => ({ e, ...metnoCondition(e.data.next_1_hours?.summary?.symbol_code) }));
  const wet = hours.filter((h) => h.condition && WET.has(h.condition) && (h.e.data.next_1_hours?.details?.precipitation_amount ?? 0) > 0);
  const pool = wet.length ? wet : hours.filter((h) => h.condition);
  const count = new Map<string, number>();
  for (const h of pool) count.set(h.condition!, (count.get(h.condition!) ?? 0) + 1);
  let best: string | undefined;
  for (const [c, n] of count) {
    const b = best ? count.get(best)! : -1;
    if (n > b || (n === b && (SEVERITY[c] ?? 0) > (SEVERITY[best!] ?? 0))) best = c;
  }
  const chosen = pool.find((h) => h.condition === best);
  const det = entries.map((e) => e.data.next_1_hours?.details);
  return {
    label, condition: best, night: chosen?.night ?? false,
    temperature: max(entries.map((e) => e.data.instant.details.air_temperature)),
    precipitation: sum(det.map((d) => d?.precipitation_amount)),
    precipitationMin: sum(det.map((d) => d?.precipitation_amount_min)),
    precipitationMax: sum(det.map((d) => d?.precipitation_amount_max)),
    ...wind(entries, k),
  };
}

export interface MetnoTableOptions {
  language: string;
  hour12?: boolean;
  /** Multiply m/s by this to get the wind unit to show. */
  windFactor: number;
  now?: Date;
}

/**
 * Days with 6-hour periods, like Yr's table: local 00–06, 06–12, 12–18, 18–00
 * while hourly data lasts (the current period starts now), then Met.no's own
 * 6-hour steps, which in Norway fall at 01, 07, 13 and 19 local time.
 */
export function buildMetnoTable(f: MetnoForecast, o: MetnoTableOptions): TableDay[] {
  const now = o.now ?? new Date();
  const k = o.windFactor;
  const hourLabel = (d: Date) =>
    o.hour12
      ? d.toLocaleTimeString(o.language, { hour: "numeric", hour12: true })
      : String(d.getHours()).padStart(2, "0");
  const label = (a: number, b: number) => `${hourLabel(new Date(a))}–${hourLabel(new Date(b))}`;

  const series = f.timeseries
    .map((e) => ({ t: Date.parse(e.time), e }))
    .filter(({ t }) => t > now.getTime() - H);
  const at = new Map(series.map(({ t, e }) => [t, e]));
  const between = (a: number, b: number) => series.filter(({ t }) => t >= a && t < b).map(({ e }) => e);
  const nextBoundary = (t: number) => {
    const d = new Date(t);
    d.setHours(Math.floor(d.getHours() / 6) * 6 + 6, 0, 0, 0);
    return d.getTime();
  };

  const periods: { start: number; row: TableRow }[] = [];
  let cursor: number | undefined = series[0]?.t;
  const end = series.length ? series[series.length - 1].t + 6 * H : 0;
  while (cursor != null && cursor < end) {
    const e = at.get(cursor);
    if (!e) {
      cursor = series.find(({ t }) => t > cursor!)?.t;
      continue;
    }
    if (e.data.next_1_hours) {
      const boundary = nextBoundary(cursor);
      const onBoundary = new Date(cursor).getHours() % 6 === 0;
      if (onBoundary && e.data.next_6_hours) {
        periods.push({ start: cursor, row: fromSummary(label(cursor, cursor + 6 * H), e.data.next_6_hours, between(cursor, cursor + 6 * H), k, false) });
        cursor += 6 * H;
        continue;
      }
      const hours = between(cursor, boundary).filter((x) => x.data.next_1_hours);
      const last = Date.parse(hours[hours.length - 1].time) + H;
      // Skip a stub of an hour or two where the hourly data runs out, as Yr does.
      if (periods.length === 0 || last - cursor > 2 * H || last === boundary) {
        periods.push({ start: cursor, row: fromHours(label(cursor, last), hours, k) });
      }
      cursor = last;
      continue;
    }
    if (e.data.next_6_hours) {
      periods.push({ start: cursor, row: fromSummary(label(cursor, cursor + 6 * H), e.data.next_6_hours, [e], k, false) });
    }
    cursor += 6 * H;
  }

  const days = new Map<string, TableDay>();
  for (const { start, row } of periods) {
    const d = new Date(start);
    const key = dayKey(d);
    if (!days.has(key)) days.set(key, { key, title: dayTitle(d, now, o.language), rows: [] });
    days.get(key)!.rows.push(row);
  }
  // Hourly rows for "details", where the day has hourly data.
  for (const { t, e } of series) {
    if (!e.data.next_1_hours) continue;
    const day = days.get(dayKey(new Date(t)));
    if (!day) continue;
    (day.hours ??= []).push(fromSummary(hourLabel(new Date(t)), e.data.next_1_hours, [e], k, true));
  }
  return [...days.values()];
}
