import { svg, type SVGTemplateResult } from "lit";
import { mdiNavigation } from "@mdi/js";
import { weatherIconLayers } from "./weather-icons";
import { precipitationColor, type ResolvedSeries } from "./series";
import type { ForecastItem, ForecastType } from "./types";

export interface ChartInput {
  width: number;
  items: ForecastItem[];
  series: ResolvedSeries[];
  forecastType: ForecastType;
  language: string;
  showConditions: boolean;
  showWindDirection: boolean;
  isNight: (d: Date) => boolean;
  /** Unique per card instance, for gradient ids. */
  idPrefix: string;
  /** Slot to highlight with a crosshair, if any. */
  hoverIndex?: number;
}

export interface ChartResult {
  svg: SVGTemplateResult;
  /** Nearest slot for an x coordinate (px, relative to the chart). */
  slotAt: (x: number) => number;
  /** Centre x of a slot. */
  slotX: (i: number) => number;
  /** Top of the first panel, for placing the tooltip. */
  plotTop: number;
}

interface Axis {
  lo: number;
  hi: number;
  step: number;
  n: number;
}

interface Panel {
  name: string;
  series: ResolvedSeries[];
  top: number;
  height: number;
  left?: Axis;
  right?: Axis;
}

const CHAR_W = 6.5; // approx. width of a 10px tick-label character
const DAY_ROW = 18;
const ICON_ROW = 26;
const ICON_SIZE = 22;
const PANEL_LABEL = 20; // room above each panel for unit labels
const MAIN_PANEL_HEIGHT = 96;
const PANEL_HEIGHT = 56;
const PANEL_GAP = 10;
const WIND_ROW = 18;
const TIME_ROW = 16;

// ---- Scales ----------------------------------------------------------------

/** Smallest "nice" number (1, 2, 2.5, 5 × 10^k) that is >= raw. */
function niceStep(raw: number): number {
  const mag = 10 ** Math.floor(Math.log10(raw));
  for (const m of [1, 2, 5, 10]) {
    if (m * mag >= raw * (1 - 1e-9)) return Number((m * mag).toPrecision(6));
  }
  return 10 * mag;
}

function extent(series: ResolvedSeries[], items: ForecastItem[]): [number, number] | undefined {
  let lo = Infinity;
  let hi = -Infinity;
  for (const s of series) {
    for (const f of items) {
      const v = f[s.key];
      if (v == null) continue;
      lo = Math.min(lo, v);
      hi = Math.max(hi, v);
    }
    if (s.min != null) lo = Math.min(lo, s.min);
    if (s.max != null) hi = Math.max(hi, s.max);
    if (s.softMax != null) hi = Math.max(hi, s.softMax);
  }
  if (!isFinite(lo)) return undefined;
  // Respect hard bounds (e.g. 0–100 %)
  const hardMin = Math.max(...series.map((s) => s.min ?? -Infinity));
  const hardMax = Math.min(...series.map((s) => s.max ?? Infinity));
  if (isFinite(hardMin)) lo = Math.max(lo, hardMin);
  if (isFinite(hardMax)) hi = Math.min(hi, hardMax);
  if (hi - lo < 1e-9) hi = lo + 1;
  return [lo, hi];
}

/** Primary axis: pick a nice step for roughly `target` intervals. */
function primaryAxis([lo, hi]: [number, number], target: number): Axis {
  const step = niceStep((hi - lo) / target);
  const l = Math.floor(lo / step + 1e-9) * step;
  const h = Math.ceil(hi / step - 1e-9) * step;
  return { lo: l, hi: h, step, n: Math.max(1, Math.round((h - l) / step)) };
}

/** Secondary axis: same number of intervals as the primary so grid lines line up. */
function secondaryAxis([lo, hi]: [number, number], n: number): Axis {
  let step = niceStep((hi - lo) / n);
  for (let i = 0; i < 20; i++) {
    const l = Math.floor(lo / step + 1e-9) * step;
    if (l + n * step >= hi - 1e-9) return { lo: l, hi: l + n * step, step, n };
    step = niceStep(step * 1.001);
  }
  return { lo, hi, step: (hi - lo) / n, n };
}

function scaleY(axis: Axis, panel: Panel, v: number): number {
  return panel.top + panel.height - ((v - axis.lo) / (axis.hi - axis.lo)) * panel.height;
}

function fmtTick(v: number, step: number): string {
  const decimals = Number.isInteger(step) ? 0 : Math.min(2, (String(step).split(".")[1] ?? "").length);
  return String(Number(v.toFixed(decimals)));
}

function tickLabels(axis: Axis, unit: string): string[] {
  const deg = unit.startsWith("°") ? "°" : "";
  return Array.from({ length: axis.n + 1 }, (_, k) => fmtTick(axis.lo + k * axis.step, axis.step) + deg);
}

export function freezingPoint(unit: string): number {
  return unit === "°F" ? 32 : unit === "K" ? 273.15 : 0;
}

function parseHex(c: string): [number, number, number] | undefined {
  const m = c.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!m) return undefined;
  const h = m[1].length === 3 ? [...m[1]].map((ch) => ch + ch).join("") : m[1];
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number];
}

/**
 * Colour for a value of a series with colorBelowZero: blends from colorBelowZero
 * (at freezing − band) to color (at freezing + band). Non-hex colours switch hard at freezing.
 */
export function temperatureColor(s: ResolvedSeries, v: number): string {
  if (!s.colorBelowZero) return s.color;
  const freezing = freezingPoint(s.unit);
  const band = s.colorTransition ?? (s.unit === "°F" ? 3.6 : 2);
  const warm = parseHex(s.color);
  const cold = parseHex(s.colorBelowZero);
  if (!warm || !cold || band <= 0) return v < freezing ? s.colorBelowZero : s.color;
  const t = Math.min(1, Math.max(0, (v - freezing + band) / (2 * band)));
  const rgb = cold.map((c, i) => Math.round(c + (warm[i] - c) * t));
  return `rgb(${rgb.join(",")})`;
}

// ---- Styles --------------------------------------------------------------------

/** A band needs its base series in the same panel; otherwise draw it as a dashed line. */
export function effectiveStyle(s: ResolvedSeries, p: { series: ResolvedSeries[] }): ResolvedSeries["style"] {
  if (s.style !== "band") return s.style;
  return s.bandBase && p.series.some((o) => o.key === s.bandBase) ? "band" : "dashed";
}

function drawOrder(style: ResolvedSeries["style"]): number {
  return style === "bar" ? 0 : style === "band" ? 1 : 2;
}

// ---- Paths -------------------------------------------------------------------

type Cubic = [number, number, number, number, number, number, number, number]; // x0 y0 c1 c2 x1 y1

/** Cubic segments of a monotone interpolation through pts. */
function monotoneCubics(pts: Array<[number, number]>): Cubic[] {
  const n = pts.length;
  if (n < 2) return [];
  const dx: number[] = [];
  const m: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    dx[i] = pts[i + 1][0] - pts[i][0];
    m[i] = (pts[i + 1][1] - pts[i][1]) / dx[i];
  }
  const t: number[] = [m[0]];
  for (let i = 1; i < n - 1; i++) {
    t[i] =
      m[i - 1] * m[i] <= 0
        ? 0
        : (3 * (dx[i - 1] + dx[i])) / ((2 * dx[i] + dx[i - 1]) / m[i - 1] + (dx[i] + 2 * dx[i - 1]) / m[i]);
  }
  t[n - 1] = m[n - 2];
  const out: Cubic[] = [];
  for (let i = 0; i < n - 1; i++) {
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[i + 1];
    const h = dx[i] / 3;
    out.push([x0, y0, x0 + h, y0 + t[i] * h, x1 - h, y1 - t[i + 1] * h, x1, y1]);
  }
  return out;
}

/** Monotone cubic interpolation (no overshoot), like d3.curveMonotoneX. */
function monotonePath(pts: Array<[number, number]>): string {
  if (pts.length === 0) return "";
  if (pts.length === 1) return `M${pts[0][0]},${pts[0][1]}`;
  return `M${pts[0][0]},${pts[0][1]}` + monotoneCubics(pts).map((c) => `C${c[2]},${c[3]},${c[4]},${c[5]},${c[6]},${c[7]}`).join("");
}

/** Closed shape between an upper and a lower curve over the same x positions. */
function bandPath(upper: Array<[number, number]>, lower: Array<[number, number]>): string {
  if (upper.length < 2) return "";
  const back = monotoneCubics(lower)
    .reverse()
    .map((c) => `C${c[4]},${c[5]},${c[2]},${c[3]},${c[0]},${c[1]}`)
    .join("");
  const last = lower[lower.length - 1];
  return `${monotonePath(upper)}L${last[0]},${last[1]}${back}Z`;
}

/** Split into runs of consecutive non-null points. */
function segments(items: ForecastItem[], s: ResolvedSeries, x: (i: number) => number, y: (v: number) => number) {
  const out: Array<Array<[number, number]>> = [];
  let cur: Array<[number, number]> = [];
  items.forEach((f, i) => {
    const v = f[s.key];
    if (v == null) {
      if (cur.length) out.push(cur);
      cur = [];
    } else cur.push([x(i), y(v)]);
  });
  if (cur.length) out.push(cur);
  return out;
}

// ---- Rendering ---------------------------------------------------------------

export function chartHeight(input: Omit<ChartInput, "width">): number {
  return layout({ ...input, width: 100 }).height;
}

function layout(input: ChartInput) {
  const { items, series, forecastType, showConditions, showWindDirection } = input;
  const showDays = forecastType !== "daily";
  const hasBearing = items.some((f) => f.wind_bearing != null);

  // Group series into panels, in order of first appearance
  const panels: Panel[] = [];
  for (const s of series) {
    let p = panels.find((p) => p.name === s.panel);
    if (!p) panels.push((p = { name: s.panel, series: [], top: 0, height: 0 }));
    p.series.push(s);
  }

  let y = (showDays ? DAY_ROW : 0) + (showConditions ? ICON_ROW : 0);
  panels.forEach((p, idx) => {
    p.top = y + PANEL_LABEL;
    p.height = idx === 0 ? MAIN_PANEL_HEIGHT : PANEL_HEIGHT;
    y = p.top + p.height + PANEL_GAP;

    const target = idx === 0 ? 4 : 3;
    const leftExt = extent(p.series.filter((s) => s.axis === "left"), items);
    const rightExt = extent(p.series.filter((s) => s.axis === "right"), items);
    if (leftExt) {
      p.left = primaryAxis(leftExt, target);
      if (rightExt) p.right = secondaryAxis(rightExt, p.left.n);
    } else if (rightExt) {
      p.right = primaryAxis(rightExt, target);
    }
  });
  y -= PANEL_GAP;
  const windY = y + 4;
  if (showWindDirection && hasBearing) y += WIND_ROW;
  const timeY = y + 4;
  y += TIME_ROW + 4;

  return { panels, showDays, hasBearing, windY, timeY, height: y };
}

export function renderChart(input: ChartInput): ChartResult {
  const { width, items, forecastType, language, showConditions, showWindDirection, isNight, idPrefix, hoverIndex } =
    input;
  const { panels, showDays, hasBearing, windY, timeY, height } = layout(input);

  // Margins sized to the widest tick / unit label on each side
  const labelWidth = (side: "left" | "right") => {
    let max = 0;
    for (const p of panels) {
      const axis = p[side];
      if (!axis) continue;
      const unit = (p.series.find((s) => s.axis === side) ?? p.series[0]).unit;
      for (const l of [...tickLabels(axis, unit), unit.startsWith("°") ? "" : unit]) max = Math.max(max, l.length);
    }
    return max * CHAR_W;
  };
  const MARGIN_LEFT = Math.max(12, labelWidth("left") + 10);
  const MARGIN_RIGHT = Math.max(12, labelWidth("right") + 10);

  const n = items.length;
  const plotW = Math.max(10, width - MARGIN_LEFT - MARGIN_RIGHT);
  const step = plotW / n;
  const x = (i: number) => MARGIN_LEFT + (i + 0.5) * step;
  const dates = items.map((f) => new Date(f.datetime));
  const chartTop = panels.length ? panels[0].top : 0;
  const chartBottom = panels.length ? panels[panels.length - 1].top + panels[panels.length - 1].height : 0;

  // Which slots get a time label / icon, keeping a minimum spacing in px
  const hourly = forecastType === "hourly";
  const pick = (minPx: number, steps: number[]) => steps.find((k) => k * step >= minPx) ?? steps[steps.length - 1];
  const labelEvery = hourly ? pick(34, [1, 2, 3, 4, 6, 8, 12, 24]) : pick(30, [1, 2, 3, 4, 7]);
  const iconEvery = hourly ? pick(24, [1, 2, 3, 4, 6, 8, 12]) : pick(24, [1, 2, 3, 4]);
  const onGrid = (i: number, k: number) => (hourly ? dates[i].getHours() % k === 0 : i % k === 0);
  const labelSlots = items.map((_, i) => i).filter((i) => onGrid(i, labelEvery));
  const iconSlots = items.map((_, i) => i).filter((i) => onGrid(i, iconEvery));

  // Day groups (hourly / twice daily)
  const days: Array<{ start: number; end: number; date: Date }> = [];
  if (showDays) {
    dates.forEach((d, i) => {
      const last = days[days.length - 1];
      if (last && last.date.toDateString() === d.toDateString()) last.end = i;
      else days.push({ start: i, end: i, date: d });
    });
  }

  const timeLabel = (d: Date, f: ForecastItem) => {
    if (hourly) return String(d.getHours()).padStart(2, "0");
    if (forecastType === "twice_daily" && f.is_daytime === false) return "";
    return d.toLocaleDateString(language, { weekday: "short" });
  };

  const grid = svg`
    <g class="grid">
      ${labelSlots.map((i) => svg`<line x1=${x(i)} x2=${x(i)} y1=${chartTop} y2=${chartBottom} />`)}
      ${panels.map((p) => {
        const axis = p.left ?? p.right!;
        return Array.from({ length: axis.n + 1 }, (_, k) => {
          const yy = scaleY(axis, p, axis.lo + k * axis.step);
          return svg`<line x1=${MARGIN_LEFT} x2=${MARGIN_LEFT + plotW} y1=${yy} y2=${yy} />`;
        });
      })}
    </g>
    <g class="day-separators">
      ${days.slice(1).map((d) => svg`<line x1=${x(d.start)} x2=${x(d.start)} y1=${DAY_ROW} y2=${chartBottom} />`)}
    </g>
  `;

  const dayLabels = days.map((d) => {
    const x0 = x(d.start) - step / 2;
    const x1 = x(d.end) + step / 2;
    const half = 36;
    if (x1 - x0 < half * 2) return null;
    const cx = Math.min(Math.max((x0 + x1) / 2, x0 + half), x1 - half);
    const text = d.date.toLocaleDateString(language, { weekday: "short", month: "short", day: "numeric" });
    return svg`<text class="day" x=${cx} y=${12} text-anchor="middle">${text}</text>`;
  });

  const icons = showConditions
    ? iconSlots.map((i) => {
        const f = items[i];
        const night = f.is_daytime != null ? !f.is_daytime : hourly && isNight(dates[i]);
        const top = (showDays ? DAY_ROW : 0) + 1;
        return svg`<svg x=${x(i) - ICON_SIZE / 2} y=${top} width=${ICON_SIZE} height=${ICON_SIZE} viewBox="0 0 17 17">
          ${weatherIconLayers(f.condition, night)}
        </svg>`;
      })
    : [];

  const axes = panels.map((p) => {
    const out: SVGTemplateResult[] = [];
    for (const side of ["left", "right"] as const) {
      const axis = p[side];
      if (!axis) continue;
      const s = p.series.find((s) => s.axis === side) ?? p.series[0];
      const degrees = s.unit.startsWith("°");
      const tx = side === "left" ? MARGIN_LEFT - 6 : MARGIN_LEFT + plotW + 6;
      const anchor = side === "left" ? "end" : "start";
      const color = p.series.length > 1 && side === "right" ? s.color : "";
      tickLabels(axis, s.unit).forEach((label, k) => {
        const v = axis.lo + k * axis.step;
        out.push(svg`<text class="tick" x=${tx} y=${scaleY(axis, p, v) + 3.5} text-anchor=${anchor}
          style=${color ? `fill:${color}` : ""}>${label}</text>`);
      });
      if (!degrees) {
        out.push(svg`<text class="unit" x=${tx} y=${p.top - 10} text-anchor=${anchor}
          style=${color ? `fill:${color}` : ""}>${s.unit}</text>`);
      }
    }
    return out;
  });

  const defs: SVGTemplateResult[] = [];
  const plots = panels.map((p) =>
    // Bars first, then bands, so lines draw on top
    [...p.series].sort((a, b) => drawOrder(effectiveStyle(a, p)) - drawOrder(effectiveStyle(b, p))).map((s) => {
      const axis = s.axis === "right" ? p.right ?? p.left! : p.left ?? p.right!;
      const yOf = (v: number) => scaleY(axis, p, v);
      const bottom = p.top + p.height;
      const style = effectiveStyle(s, p);

      if (style === "band") {
        // Shaded from the base series (e.g. wind speed) up to this one (e.g. gusts)
        const runs: Array<{ upper: Array<[number, number]>; lower: Array<[number, number]> }> = [];
        let cur: (typeof runs)[number] | undefined;
        items.forEach((f, i) => {
          const hi = f[s.key];
          const lo = f[s.bandBase!];
          if (hi == null || lo == null) {
            cur = undefined;
            return;
          }
          if (!cur) runs.push((cur = { upper: [], lower: [] }));
          cur.upper.push([x(i), yOf(hi)]);
          cur.lower.push([x(i), yOf(lo)]);
        });
        return runs.map(
          (r) => svg`<path class="band" d=${bandPath(r.upper, r.lower)} fill=${s.color} />
            <path class="band-edge" d=${monotonePath(r.upper)} stroke=${s.color} />`,
        );
      }

      if (s.style === "bar") {
        const bw = Math.min(14, Math.max(1, step * 0.65));
        return items.map((f, i) => {
          const v = f[s.key];
          if (v == null || v <= 0) return null;
          const yy = yOf(v);
          const fill = precipitationColor(s, f.condition);
          const frozen = fill !== s.color;
          return svg`<rect class="bar ${frozen ? "frozen" : ""}" x=${x(i) - bw / 2} y=${yy} width=${bw}
            height=${bottom - yy} fill=${fill} fill-opacity=${frozen ? s.snowOpacity : 1} />`;
        });
      }

      const segs = segments(items, s, x, yOf);
      const id = `${idPrefix}-${s.key}`;
      let stroke = s.color;
      if (s.colorBelowZero) {
        // Colour by time: s.color while above freezing, colorBelowZero while below,
        // switching where the curve crosses the freezing point. Used by both line and area.
        // One stop per data point, coloured by its temperature, so the colour
        // blends smoothly instead of flipping when the curve grazes freezing.
        const x0 = MARGIN_LEFT;
        const stops: SVGTemplateResult[] = [];
        items.forEach((f, i) => {
          const v = f[s.key];
          if (v == null) return;
          stops.push(svg`<stop offset=${(x(i) - x0) / plotW} stop-color=${temperatureColor(s, v)} />`);
        });
        defs.push(svg`<linearGradient id="${id}-split" gradientUnits="userSpaceOnUse"
            x1=${x0} x2=${x0 + plotW} y1="0" y2="0">${stops}</linearGradient>`);
        stroke = `url(#${id}-split)`;
      }
      let area = null;
      if (s.style === "area") {
        if (s.colorBelowZero) {
          // Split colours from the gradient above, faded vertically with a mask.
          defs.push(svg`
            <linearGradient id="${id}-fade" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1=${p.top} y2=${bottom}>
              <stop offset="0" stop-color="white" stop-opacity="0.45" />
              <stop offset="1" stop-color="white" stop-opacity="0.06" />
            </linearGradient>
            <mask id="${id}-mask">
              <rect x="0" y=${p.top} width=${width} height=${p.height} fill="url(#${id}-fade)" />
            </mask>`);
          area = segs.map((pts) => {
            const d = `${monotonePath(pts)}L${pts[pts.length - 1][0]},${bottom}L${pts[0][0]},${bottom}Z`;
            return svg`<path d=${d} fill="url(#${id}-split)" mask="url(#${id}-mask)" stroke="none" />`;
          });
        } else {
          defs.push(svg`<linearGradient id=${id} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stop-color=${s.color} stop-opacity="0.35" />
              <stop offset="1" stop-color=${s.color} stop-opacity="0.03" />
            </linearGradient>`);
          area = segs.map((pts) => {
            const d = `${monotonePath(pts)}L${pts[pts.length - 1][0]},${bottom}L${pts[0][0]},${bottom}Z`;
            return svg`<path d=${d} fill="url(#${id})" stroke="none" />`;
          });
        }
      }
      return svg`${area}${segs.map(
        (pts) => svg`<path class="line" d=${monotonePath(pts)} stroke=${stroke}
          stroke-dasharray=${style === "dashed" ? "6 4" : "none"} />`,
      )}`;
    }),
  );

  const windArrows =
    showWindDirection && hasBearing
      ? labelSlots.map((i) => {
          const b = items[i].wind_bearing;
          if (b == null) return null;
          // Bearing is where the wind comes FROM; the arrow points where it blows.
          return svg`<path class="wind" d=${mdiNavigation}
            transform="translate(${x(i)},${windY + 7}) rotate(${b + 180}) translate(-7,-7) scale(${14 / 24})" />`;
        })
      : [];

  const timeLabels = labelSlots.map(
    (i) => svg`<text class="time" x=${x(i)} y=${timeY + 11} text-anchor="middle">${timeLabel(dates[i], items[i])}</text>`,
  );

  let hover: SVGTemplateResult | null = null;
  if (hoverIndex != null && hoverIndex >= 0 && hoverIndex < n) {
    const hx = x(hoverIndex);
    const dots = panels.flatMap((p) =>
      p.series.map((s) => {
        const v = items[hoverIndex][s.key];
        if (v == null) return null;
        const axis = s.axis === "right" ? p.right ?? p.left! : p.left ?? p.right!;
        return svg`<circle class="dot" cx=${hx} cy=${scaleY(axis, p, v)} r="4" fill=${temperatureColor(s, v)} />`;
      }),
    );
    hover = svg`<g class="hover">
      <line class="crosshair" x1=${hx} x2=${hx} y1=${chartTop} y2=${chartBottom} />
      ${dots}
    </g>`;
  }

  const result = svg`
    <svg width=${width} height=${height} viewBox="0 0 ${width} ${height}">
      <defs>${defs}</defs>
      ${grid}
      ${dayLabels}
      ${icons}
      ${plots}
      ${axes}
      ${hover}
      ${windArrows}
      ${timeLabels}
    </svg>
  `;
  return {
    svg: result,
    slotAt: (px) => Math.min(n - 1, Math.max(0, Math.floor((px - MARGIN_LEFT) / step))),
    slotX: x,
    plotTop: chartTop,
  };
}
