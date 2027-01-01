import { html, nothing, type TemplateResult } from "lit";
import { weatherIconLayers } from "./weather-icons";
import type { ForecastItem } from "./types";

/**
 * Long-term forecast table, laid out like Yr's "Tabell" view: one block per day
 * with 6-hour periods (00–06, 06–12, 12–18, 18–00) built from the hourly
 * forecast, and one row per day for the days only the daily forecast covers.
 */

export interface TableRow {
  label: string;
  condition?: string;
  night: boolean;
  temperature?: number;
  templow?: number;
  precipitation?: number;
  /** Likely range, when the source gives one (Met.no). */
  precipitationMin?: number;
  precipitationMax?: number;
  wind?: number;
  gust?: number;
  bearing?: number;
}

export interface TableDay {
  key: string;
  title: string;
  rows: TableRow[];
  /** Hourly rows for the day's "details" expansion. */
  hours?: TableRow[];
}

export interface TableOptions {
  language: string;
  hour12?: boolean;
  isNight: (d: Date) => boolean;
  now?: Date;
}

const PRECIPITATING = new Set(["rainy", "pouring", "snowy", "snowy-rainy", "hail", "lightning-rainy", "lightning"]);
// Tie-break: the more notable condition wins.
const WEIGHT: Record<string, number> = {
  "clear-night": 0, sunny: 0, partlycloudy: 1, cloudy: 2, fog: 3, windy: 2, "windy-variant": 2,
  rainy: 4, "snowy-rainy": 5, snowy: 5, pouring: 6, hail: 7, lightning: 7, "lightning-rainy": 8,
};

export const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
const max = (xs: (number | undefined)[]) => {
  const v = xs.filter((x): x is number => x != null);
  return v.length ? Math.max(...v) : undefined;
};
const sum = (xs: (number | undefined)[]) => {
  const v = xs.filter((x): x is number => x != null);
  return v.length ? v.reduce((a, b) => a + b, 0) : undefined;
};

/** The condition that best describes a period: wet hours first, then the most common. */
function periodCondition(items: ForecastItem[]): string | undefined {
  const wet = items.filter((f) => f.condition && PRECIPITATING.has(f.condition) && (f.precipitation ?? 1) > 0);
  const pool = wet.length ? wet : items.filter((f) => f.condition);
  const count = new Map<string, number>();
  for (const f of pool) count.set(f.condition!, (count.get(f.condition!) ?? 0) + 1);
  let best: string | undefined;
  for (const [c, n] of count) {
    const b = best ? count.get(best)! : -1;
    if (n > b || (n === b && (WEIGHT[c] ?? 0) > (WEIGHT[best!] ?? 0))) best = c;
  }
  return best;
}

function row(label: string, items: ForecastItem[], night: boolean): TableRow {
  const windiest = items.reduce<ForecastItem | undefined>(
    (a, f) => (f.wind_speed != null && (a?.wind_speed == null || f.wind_speed > a.wind_speed) ? f : a),
    undefined,
  );
  return {
    label,
    condition: periodCondition(items),
    night,
    temperature: max(items.map((f) => f.temperature)),
    precipitation: sum(items.map((f) => f.precipitation)),
    wind: windiest?.wind_speed,
    gust: max(items.map((f) => f.wind_gust_speed)),
    bearing: windiest?.wind_bearing ?? items.find((f) => f.wind_bearing != null)?.wind_bearing,
  };
}

export function dayTitle(d: Date, now: Date, language: string): string {
  const date = d.toLocaleDateString(language, { day: "numeric", month: "long" });
  const days = Math.round((new Date(d).setHours(0, 0, 0, 0) - new Date(now).setHours(0, 0, 0, 0)) / 864e5);
  const prefix = days === 0
    ? new Intl.RelativeTimeFormat(language, { numeric: "auto" }).format(0, "day")
    : d.toLocaleDateString(language, { weekday: "long" });
  return `${prefix.charAt(0).toLocaleUpperCase(language)}${prefix.slice(1)} ${date}`;
}

export function buildTable(hourly: ForecastItem[], daily: ForecastItem[], opts: TableOptions): TableDay[] {
  const now = opts.now ?? new Date();
  const hourLabel = (h: number) =>
    opts.hour12
      ? new Date(2000, 0, 1, h % 24).toLocaleTimeString(opts.language, { hour: "numeric", hour12: true })
      : String(h % 24).padStart(2, "0");

  // Drop hours that have already passed.
  const hours = hourly.filter((f) => new Date(f.datetime).getTime() > now.getTime() - 36e5);
  const byDay = new Map<string, { date: Date; items: ForecastItem[] }>();
  for (const f of hours) {
    const d = new Date(f.datetime);
    const k = dayKey(d);
    if (!byDay.has(k)) byDay.set(k, { date: d, items: [] });
    byDay.get(k)!.items.push(f);
  }
  const dailyByDay = new Map(daily.map((f) => [dayKey(new Date(f.datetime)), f]));
  const todayKey = dayKey(now);

  const days: TableDay[] = [];
  for (const [k, { date, items }] of byDay) {
    // A day that the hourly forecast covers only partly reads better as one daily row.
    if (k !== todayKey && items.length < 18 && dailyByDay.has(k)) continue;
    const periods = new Map<number, ForecastItem[]>();
    for (const f of items) {
      const p = Math.floor(new Date(f.datetime).getHours() / 6);
      if (!periods.has(p)) periods.set(p, []);
      periods.get(p)!.push(f);
    }
    const rows = [...periods].map(([p, list]) => {
      const first = new Date(list[0].datetime).getHours();
      const last = new Date(list[list.length - 1].datetime).getHours();
      // The forecast's last period may stop early: label it with the real end.
      const end = list[list.length - 1] === hours[hours.length - 1] ? Math.min(last + 1, 6 * (p + 1)) : 6 * (p + 1);
      const mid = new Date(list[Math.floor(list.length / 2)].datetime);
      return row(`${hourLabel(first)}–${hourLabel(end)}`, list, opts.isNight(mid));
    });
    const hourRows = items.map((f) => {
      const d = new Date(f.datetime);
      return row(hourLabel(d.getHours()), [f], opts.isNight(d));
    });
    days.push({ key: k, title: dayTitle(date, now, opts.language), rows, hours: hourRows });
    dailyByDay.delete(k);
  }

  // Remaining days from the daily forecast: one row per day, in one block.
  const startOfToday = new Date(now).setHours(0, 0, 0, 0);
  const rest = [...dailyByDay].filter(([, f]) => new Date(f.datetime).getTime() >= startOfToday);
  if (rest.length) {
    const dates = rest.map(([, f]) => new Date(f.datetime));
    const fmt = new Intl.DateTimeFormat(opts.language, { day: "numeric", month: "long" });
    const title = dates.length > 1 ? fmt.formatRange(dates[0], dates[dates.length - 1]) : dayTitle(dates[0], now, opts.language);
    days.push({
      key: "rest",
      title: title.charAt(0).toLocaleUpperCase(opts.language) + title.slice(1),
      rows: rest.map(([, f]) => ({
        ...row(new Date(f.datetime).toLocaleDateString(opts.language, { weekday: "short", day: "numeric" }), [f], false),
        templow: f.templow,
      })),
    });
  }
  return days;
}

/* ---------------------------------------------------------------- rendering */

export interface TableRenderOptions {
  language: string;
  temperatureUnit: string;
  precipitationUnit: string;
  windUnit: string;
  colorAbove: string;
  colorBelow: string;
  colorPrecipitation: string;
  expanded: Set<string>;
  onToggle: (key: string) => void;
  detailsLabel: string;
  /** Tooltip for the day's precipitation total. */
  totalLabel: string;
  /** Line under the table, e.g. the data source. */
  footer?: TemplateResult | string;
}

function arrow(bearing: number | undefined): TemplateResult | typeof nothing {
  if (bearing == null) return nothing;
  // Points the way the wind blows (from the bearing, towards the opposite side), like Yr.
  return html`<svg class="wind-arrow" viewBox="0 0 24 24" aria-hidden="true"
    style="transform:rotate(${(bearing + 180) % 360}deg)">
    <path d="M12 3 L17 11 H13.2 V21 H10.8 V11 H7 Z" fill="currentColor" />
  </svg>`;
}

/**
 * The day's expected total precipitation: the sum of its periods' expected amounts. Not a range: the
 * periods' high ends rarely all happen on the same day, so summing them would overstate it.
 */
export function dayTotal(rows: TableRow[]): TableRow {
  const v = rows.map((r) => r.precipitation);
  return {
    label: "",
    night: false,
    precipitation: v.some((x) => x != null) ? v.reduce<number>((a, x) => a + (x ?? 0), 0) : undefined,
  };
}

export function renderTable(days: TableDay[], o: TableRenderOptions): TemplateResult {
  const num = (v: number, digits = 0) => v.toLocaleString(o.language, { maximumFractionDigits: digits, minimumFractionDigits: digits });
  const temp = (v: number | undefined) =>
    v == null
      ? nothing
      : html`<span style="--c:var(--ft-temp-${v < 0 ? "below" : "above"})">${num(Math.round(v) + 0)}°</span>`;
  // Like Yr: "0,2–3,0" for a range, "0–1,0" when the low end is zero; blank when dry.
  const mm = (v: number) => (v < 0.05 ? "0" : num(v, 1));
  const precip = (r: TableRow) => {
    const hi = r.precipitationMax ?? r.precipitation;
    if (hi == null || hi < 0.05) return "";
    const lo = r.precipitationMin;
    return lo != null && r.precipitationMax != null && mm(lo) !== mm(hi) ? `${mm(lo)}–${mm(hi)}` : mm(hi);
  };
  const rowHtml = (r: TableRow) => html`
    <div class="ft-row">
      <span class="ft-time">${r.label}</span>
      <span class="ft-icon">${r.condition
        ? html`<svg viewBox="0 0 17 17" aria-hidden="true">${weatherIconLayers(r.condition, r.night)}</svg>`
        : nothing}</span>
      <span class="ft-temp">${temp(r.temperature)}${r.templow != null ? html`<span class="ft-sep"> / </span>${temp(r.templow)}` : nothing}</span>
      <span class="ft-precip">${precip(r)}</span>
      <span class="ft-wind">${r.wind != null ? num(r.wind) : ""}${r.gust != null ? ` (${num(r.gust)})` : ""}${arrow(r.bearing)}</span>
    </div>`;

  const dayFooter = (d: TableDay, open: boolean) => {
    const details = d.hours && d.hours.length > d.rows.length;
    // The "rest" block has a row per day already: no total.
    const total = d.key === "rest" ? "" : precip(dayTotal(d.rows));
    if (!details && !total) return nothing;
    return html`<div class="ft-dayfoot">
      ${details
        ? html`<button class="ft-details" aria-expanded=${open} @click=${() => o.onToggle(d.key)}>
            ${o.detailsLabel}
            <svg viewBox="0 0 24 24" aria-hidden="true" style=${open ? "transform:rotate(180deg)" : ""}>
              <path d="M7 10l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2.2" />
            </svg>
          </button>`
        : html`<span></span>`}
      <span class="ft-precip ft-total" title=${o.totalLabel}>${total}</span>
    </div>`;
  };

  return html`
    <div class="ft" style="--ft-temp-above:${o.colorAbove};--ft-temp-below:${o.colorBelow};--ft-precip:${o.colorPrecipitation}">
      <div class="ft-row ft-head">
        <span></span><span></span>
        <span class="ft-temp">${o.temperatureUnit}</span>
        <span class="ft-precip">${o.precipitationUnit}</span>
        <span class="ft-wind">${o.windUnit}</span>
      </div>
      ${days.map((d) => {
        const open = o.expanded.has(d.key);
        return html`
          <section class="ft-day">
            <h3>${d.title}</h3>
            ${(open && d.hours ? d.hours : d.rows).map(rowHtml)}
            ${dayFooter(d, open)}
          </section>`;
      })}
      ${o.footer ? html`<div class="ft-footer">${o.footer}</div>` : nothing}
    </div>`;
}
