import { LitElement, html, nothing, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { styles } from "./styles";
import { weatherIconLayers, weatherIconStyles } from "./weather-icons";
import { chartHeight, renderChart, type ChartResult } from "./chart";
import { compassDirection, conditionLabel, nightTester, subscribeForecast, supportsForecastType } from "./forecast";
import { SERIES, SERIES_KEYS, WIND_TO_MS, convertWind, precipitationKind, resolveSeries, type ResolvedSeries } from "./series";
import { buildTable, renderTable, type TableDay } from "./table";
import { buildMetnoTable, fetchMetno, type MetnoForecast } from "./metno";
import { mdiClose, mdiInformationOutline } from "@mdi/js";
import { DEFAULTS, EDITOR_TAG } from "./editor";
import type { ForecastEvent, ForecastItem, HassEntity, HomeAssistant, SeriesKey, FrostlineConfig } from "./types";

const CARD_TAG = "frostline-card";
const VERSION = "1.4.0";

console.info(
  `%c FROSTLINE %c v${VERSION} `,
  "color: white; background: #039be5; font-weight: 700;",
  "color: #039be5; background: white; font-weight: 700;",
);

window.customCards = window.customCards || [];
window.customCards.push({
  type: CARD_TAG,
  name: "Frostline",
  description: "Forecast chart with freezing-point colours, snow/rain bars and configurable data series",
  preview: true,
});


let instanceCounter = 0;

@customElement(CARD_TAG)
export class FrostlineCard extends LitElement {
  static styles = [styles, weatherIconStyles];

  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: FrostlineConfig;
  @state() private _forecast?: ForecastItem[];
  @state() private _received?: Date;
  @state() private _width = 0;
  @state() private _hidden = new Set<SeriesKey>();
  @state() private _hover?: number;
  @state() private _tableOpen = false;
  @state() private _tableHourly?: ForecastItem[];
  @state() private _tableDaily?: ForecastItem[];
  @state() private _expanded = new Set<string>();
  @state() private _metno?: MetnoForecast;
  @state() private _metnoError?: string;

  private _chart?: ChartResult;

  private _unsub?: Promise<() => Promise<void>>;
  private _tableUnsubs: Promise<() => Promise<void>>[] = [];
  private _pointerType?: string;
  private _touchStartX?: number;
  private _scrubbing = false;
  private _tapCloses = false;
  private _resizeObserver?: ResizeObserver;
  private readonly _id = `wc${++instanceCounter}`;

  // ---- Lovelace API ------------------------------------------------------

  public setConfig(config: FrostlineConfig): void {
    if (!config.entity || !config.entity.startsWith("weather.")) {
      throw new Error("You must specify a weather entity (weather.*)");
    }
    const unknown = (config.series ?? []).filter((k) => !SERIES_KEYS.includes(k));
    if (unknown.length) {
      throw new Error(`Unknown series: ${unknown.join(", ")}. Valid: ${SERIES_KEYS.join(", ")}`);
    }
    this._config = {
      ...DEFAULTS,
      ...config,
    };
  }

  public getCardSize(): number {
    return 2 + (this._config?.series?.length ?? 4);
  }

  public getGridOptions() {
    return { columns: 12, min_columns: 6 };
  }

  public static getStubConfig(hass: HomeAssistant): Partial<FrostlineConfig> {
    const entity = Object.keys(hass.states).find((e) => e.startsWith("weather."));
    return { entity: entity ?? "" };
  }

  /** Visual editor (see editor.ts). Per-series styling is YAML-only. */
  public static getConfigElement(): HTMLElement {
    return document.createElement(EDITOR_TAG);
  }


  // ---- Lifecycle -----------------------------------------------------------

  public connectedCallback(): void {
    super.connectedCallback();
    if (this.hasUpdated) {
      this._subscribe();
      this._observeSize();
    }
  }

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    this._unsubscribe();
    this._closeTable();
    this._resizeObserver?.disconnect();
  }

  protected firstUpdated(): void {
    this._observeSize();
  }

  /** Skip re-rendering when unrelated entities change. */
  protected shouldUpdate(changed: PropertyValues): boolean {
    if (changed.size > 1 || !changed.has("hass")) return true;
    const old = changed.get("hass") as HomeAssistant | undefined;
    if (!old || !this._config || !this.hass) return true;
    if (old.themes?.darkMode !== this.hass.themes?.darkMode || old.language !== this.hass.language) return true;
    return [this._config.entity, this._config.current_temperature_entity, "sun.sun"].some(
      (e) => e && old.states[e] !== this.hass!.states[e],
    );
  }

  protected updated(changed: PropertyValues): void {
    const dialog = this.renderRoot.querySelector<HTMLDialogElement>("dialog.ft-dialog");
    if (dialog && !dialog.open) dialog.showModal();
    if (changed.has("_config") || (changed.has("hass") && !this._unsub)) {
      this._unsubscribe();
      this._subscribe();
    }
  }

  private _observeSize(): void {
    this._resizeObserver ??= new ResizeObserver((entries) => {
      const w = Math.floor(entries[0].contentRect.width);
      if (w !== this._width) this._width = w;
    });
    const el = this.renderRoot.querySelector("ha-card");
    if (el) this._resizeObserver.observe(el);
  }

  // ---- Forecast subscription ---------------------------------------------

  private _subscribe(): void {
    if (!this.hass || !this._config || !this.isConnected) return;
    const stateObj = this.hass.states[this._config.entity];
    const type = this._config.forecast_type!;
    if (!stateObj || !supportsForecastType(stateObj.attributes.supported_features, type)) return;

    this._unsub = subscribeForecast(this.hass, this._config.entity, type, (ev: ForecastEvent) => {
      this._forecast = ev.forecast ?? undefined;
      this._received = new Date();
    }).catch((err) => {
      console.error("frostline-card: forecast subscription failed", err);
      return async () => {};
    });
  }

  private _unsubscribe(): void {
    this._unsub?.then((unsub) => unsub()).catch(() => {});
    this._unsub = undefined;
    this._forecast = undefined;
  }

  // ---- Rendering -----------------------------------------------------------

  protected render() {
    if (!this._config || !this.hass) return nothing;
    const cfg = this._config;
    const stateObj = this.hass.states[cfg.entity];

    if (!stateObj) {
      return html`<ha-card><div class="message warning">Entity not found: ${cfg.entity}</div></ha-card>`;
    }
    if (!supportsForecastType(stateObj.attributes.supported_features, cfg.forecast_type!)) {
      return html`<ha-card>
        <div class="message warning">${cfg.entity} does not provide a ${cfg.forecast_type} forecast.</div>
      </ha-card>`;
    }

    const items = convertWind(
      (this._forecast ?? []).slice(0, cfg.forecast_slots),
      stateObj.attributes.wind_speed_unit,
      cfg.wind_speed_unit,
    );
    const all = resolveSeries(cfg, stateObj).filter(
      (s) =>
        !(s.key === "wind_speed" && cfg.show_wind_speed === false) &&
        !(s.key === "wind_gust_speed" && cfg.show_wind_gust === false),
    );
    const hasData = (s: ResolvedSeries) => items.some((f) => f[s.key] != null);
    const visible = all.filter((s) => !this._hidden.has(s.key) && hasData(s));

    return html`
      <ha-card>
        ${cfg.show_current_condition || cfg.show_current_temperature ? this._renderHeader(stateObj) : nothing}
        ${items.length ? this._renderChart(items, visible) : html`<div class="message">Waiting for forecast…</div>`}
        ${cfg.show_legend && items.length ? this._renderLegend(all, hasData, items) : nothing}
        ${cfg.show_updated && this._received
          ? html`<div class="updated">
              Forecast received:
              ${this._received.toLocaleString(this._lang, { dateStyle: "short", timeStyle: "short" })}
            </div>`
          : nothing}
      </ha-card>
      ${this._tableOpen ? this._renderTableDialog(stateObj) : nothing}
    `;
  }

  /** Follows the user's HA time format setting (12h / 24h / language default). */
  private get _hour12(): boolean | undefined {
    const tf = this.hass?.locale?.time_format;
    return tf === "12" ? true : tf === "24" ? false : undefined;
  }

  private _renderHeader(weather: HassEntity) {
    const cfg = this._config!;
    return html`
      <div class="current">
        ${cfg.show_current_condition ? this._renderCurrentCondition(weather) : html`<span></span>`}
        ${cfg.show_current_temperature ? this._renderCurrentTemperature(weather) : nothing}
      </div>
    `;
  }

  private _renderCurrentCondition(weather: HassEntity) {
    const condition = weather.state;
    if (!condition || condition === "unavailable" || condition === "unknown") return html`<span></span>`;
    const sun = this.hass!.states["sun.sun"];
    const night = condition === "clear-night" || sun?.state === "below_horizon";
    return html`
      <button class="current-condition" title=${weather.attributes.friendly_name ?? weather.entity_id}
        @click=${() => this._primaryAction(weather.entity_id)}>
        <svg viewBox="0 0 17 17" aria-hidden="true">${weatherIconLayers(condition, night)}</svg>
        <span>${conditionLabel(this.hass!, condition)}</span>
      </button>
    `;
  }

  private _renderCurrentTemperature(weather: HassEntity) {
    const cfg = this._config!;
    const sensor = cfg.current_temperature_entity ? this.hass!.states[cfg.current_temperature_entity] : undefined;
    const sensorValue = sensor ? Number(sensor.state) : NaN;
    // Fall back to the weather entity if the sensor is missing or unavailable.
    const useSensor = sensor != null && sensor.state !== "" && Number.isFinite(sensorValue);
    const source = useSensor ? sensor! : weather;
    const value = useSensor ? sensorValue : Number(weather.attributes.temperature);
    const unit: string = useSensor
      ? sensor!.attributes.unit_of_measurement ?? ""
      : weather.attributes.temperature_unit ?? "";
    const text = Number.isFinite(value)
      ? value.toLocaleString(this._lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 })
      : "–";
    const fallbackNote =
      cfg.current_temperature_entity && !useSensor ? `${cfg.current_temperature_entity} is unavailable; showing ${cfg.entity}` : "";

    return html`
      <button
        class="current-temp"
        title=${fallbackNote || source.attributes.friendly_name || source.entity_id}
        @click=${() => this._moreInfo(source.entity_id)}
      >
        ${text}<span class="current-unit">${unit.startsWith("°") ? "°" : unit ? ` ${unit}` : ""}</span>
      </button>
    `;
  }

  /** Clicking the condition icon opens the long-term table, or more-info when that is turned off. */
  private _primaryAction(entityId: string): void {
    if (this._config?.forecast_table) this._openTable();
    else this._moreInfo(entityId);
  }

  private _onChartClick = () => {
    if (!this._config?.forecast_table) return;
    // Touch taps show the tooltip; open the table on touch only when there is no tooltip.
    if (this._pointerType === "touch" && this._config.show_tooltip) return;
    this._openTable();
  };

  // ---- Long-term table -----------------------------------------------------

  private _openTable(): void {
    if (this._tableOpen || !this.hass || !this._config) return;
    const entity = this._config.entity;
    const features = this.hass.states[entity]?.attributes.supported_features;
    const sub = (type: "hourly" | "daily", set: (f: ForecastItem[]) => void) => {
      if (!supportsForecastType(features, type)) return;
      this._tableUnsubs.push(
        subscribeForecast(this.hass!, entity, type, (ev) => set(ev.forecast ?? [])).catch((err) => {
          console.error(`frostline-card: ${type} forecast subscription failed`, err);
          return async () => {};
        }),
      );
    };
    const fromEntity = () => {
      sub("hourly", (f) => (this._tableHourly = f));
      sub("daily", (f) => (this._tableDaily = f));
    };
    this._expanded = new Set();
    this._metno = this._metnoError = undefined;
    this._tableOpen = true;

    const pos = this._position();
    if (this._config.forecast_source === "entity") return fromEntity();
    if (!pos) {
      this._metnoError = "No location: set latitude and longitude, or Home Assistant's home location";
      return fromEntity();
    }
    fetchMetno(pos.latitude, pos.longitude)
      .then((f) => {
        if (this._tableOpen) this._metno = f;
      })
      .catch((err) => {
        console.error("frostline-card: Met.no forecast failed", err);
        if (!this._tableOpen) return;
        this._metnoError = String(err.message ?? err);
        fromEntity();
      });
  }

  /** Card option, else Home Assistant's home location (also exposed as zone.home). */
  private _position(): { latitude: number; longitude: number } | undefined {
    const c = this._config!;
    const home = this.hass!.states["zone.home"]?.attributes;
    const latitude = Number(c.latitude ?? this.hass!.config?.latitude ?? home?.latitude);
    const longitude = Number(c.longitude ?? this.hass!.config?.longitude ?? home?.longitude);
    return Number.isFinite(latitude) && Number.isFinite(longitude) ? { latitude, longitude } : undefined;
  }

  private _closeTable(): void {
    this._tableUnsubs.forEach((u) => u.then((f) => f()).catch(() => {}));
    this._tableUnsubs = [];
    this._tableHourly = this._tableDaily = undefined;
    this._metno = undefined;
    this._tableOpen = false;
  }

  private _renderTableDialog(weather: HassEntity) {
    const cfg = this._config!;
    const unit = weather.attributes.wind_speed_unit;
    const hourly = convertWind(this._tableHourly ?? [], unit, cfg.wind_speed_unit);
    const daily = convertWind(this._tableDaily ?? [], unit, cfg.wind_speed_unit);
    const windUnit = cfg.wind_speed_unit ?? unit ?? "m/s";
    const useMetno = !!this._metno;
    const loading = !useMetno && !this._tableHourly && !this._tableDaily;
    const days: TableDay[] = useMetno
      ? buildMetnoTable(this._metno!, {
          language: this._lang, hour12: this._hour12, windFactor: 1 / (WIND_TO_MS[windUnit] ?? 1),
        })
      : buildTable(hourly, daily, {
          language: this._lang, hour12: this._hour12, isNight: nightTester(this.hass!.states["sun.sun"]),
        });
    const updated = this._metno?.updated
      ? new Date(this._metno.updated).toLocaleString(this._lang, { dateStyle: "short", timeStyle: "short", hour12: this._hour12 })
      : "";
    const footer = useMetno
      ? html`Forecast from <a href="https://www.met.no/" target="_blank" rel="noreferrer">MET Norway</a> (CC BY 4.0)${updated ? `, updated ${updated}` : ""}`
      : this._metnoError
        ? `Met.no unavailable (${this._metnoError}); showing ${weather.attributes.friendly_name ?? cfg.entity}`
        : undefined;
    const t = cfg.series_options?.temperature;
    const p = cfg.series_options?.precipitation;
    return html`
      <dialog class="ft-dialog" aria-label=${weather.attributes.friendly_name ?? cfg.entity}
        @close=${() => this._closeTable()}
        @click=${(e: Event) => e.target === e.currentTarget && (e.currentTarget as HTMLDialogElement).close()}>
        <div class="ft-panel">
          <header class="ft-header">
            <button title="Close" @click=${() => this.renderRoot.querySelector<HTMLDialogElement>("dialog.ft-dialog")?.close()}>
              <svg viewBox="0 0 24 24"><path d=${mdiClose} fill="currentColor" /></svg>
            </button>
            <h2>${weather.attributes.friendly_name ?? cfg.entity}</h2>
            <button title="More info" @click=${() => this._moreInfo(cfg.entity)}>
              <svg viewBox="0 0 24 24"><path d=${mdiInformationOutline} fill="currentColor" /></svg>
            </button>
          </header>
          <div class="ft-scroll" tabindex="-1" autofocus>
            ${loading
              ? html`<div class="message">Loading forecast…</div>`
              : renderTable(days, {
                  language: this._lang,
                  temperatureUnit: weather.attributes.temperature_unit ?? "°",
                  precipitationUnit: weather.attributes.precipitation_unit ?? "mm",
                  windUnit: useMetno ? windUnit : `${cfg.wind_speed_unit ?? unit ?? ""}`,
                  footer,
                  colorAbove: t?.color ?? SERIES.temperature.color,
                  colorBelow: t?.color_below_zero ?? SERIES.temperature.colorBelowZero!,
                  colorPrecipitation: p?.color ?? SERIES.precipitation.color,
                  expanded: this._expanded,
                  detailsLabel: this.hass!.localize?.("ui.common.details") || "Details",
                  totalLabel: "Expected precipitation for the day",
                  onToggle: (key) => {
                    const next = new Set(this._expanded);
                    if (!next.delete(key)) next.add(key);
                    this._expanded = next;
                  },
                })}
          </div>
        </div>
      </dialog>
    `;
  }

  private _moreInfo(entityId: string): void {
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }

  private get _lang(): string {
    return this.hass?.locale?.language ?? this.hass?.language ?? "en";
  }

  private _renderChart(items: ForecastItem[], series: ResolvedSeries[]) {
    const cfg = this._config!;
    const input = {
      items,
      series,
      forecastType: cfg.forecast_type!,
      language: this._lang,
      showConditions: !!cfg.show_conditions,
      showWindDirection: !!cfg.show_wind_direction,
      isNight: nightTester(this.hass!.states["sun.sun"]),
      idPrefix: this._id,
    };
    // Reserve the height before the width is known, to avoid layout jumps.
    if (!this._width) return html`<div class="chart" style="height:${chartHeight(input)}px"></div>`;

    const hover = cfg.show_tooltip && this._hover != null && this._hover < items.length ? this._hover : undefined;
    this._chart = renderChart({ ...input, width: this._width, hoverIndex: hover });
    return html`
      <div
        class="chart ${cfg.show_tooltip ? "interactive" : ""} ${cfg.forecast_table ? "clickable" : ""}"
        @pointermove=${this._onPointerMove}
        @pointerdown=${this._onPointerDown}
        @pointerup=${this._onPointerUp}
        @pointercancel=${this._onPointerUp}
        @pointerleave=${this._onPointerLeave}
        @click=${this._onChartClick}
      >
        ${this._chart.svg} ${hover != null ? this._renderTooltip(items[hover], hover, series) : nothing}
      </div>
    `;
  }

  // ---- Hover ---------------------------------------------------------------

  private _slotFromEvent(ev: PointerEvent): number | undefined {
    if (!this._config?.show_tooltip || !this._chart) return undefined;
    const rect = (ev.currentTarget as HTMLElement).getBoundingClientRect();
    return this._chart.slotAt(ev.clientX - rect.left);
  }

  private _onPointerMove = (ev: PointerEvent) => {
    if (ev.pointerType === "touch") {
      // On touch, only track while the finger is down, and only once it has really moved (a drag to
      // scrub): fingers jitter during a tap, which must not undo a tap that closes the tooltip.
      if (ev.buttons === 0 || this._touchStartX == null) return;
      if (!this._scrubbing && Math.abs(ev.clientX - this._touchStartX) < 8) return;
      this._scrubbing = true;
      this._tapCloses = false;
    }
    const i = this._slotFromEvent(ev);
    if (i !== this._hover) this._hover = i;
  };

  private _onPointerDown = (ev: PointerEvent) => {
    this._pointerType = ev.pointerType;
    if (ev.pointerType !== "touch") return;
    const i = this._slotFromEvent(ev);
    this._touchStartX = ev.clientX;
    this._scrubbing = false;
    // Tapping the hour that is already shown closes the tooltip when the finger lifts.
    this._tapCloses = i != null && i === this._hover;
    this._hover = i;
  };

  private _onPointerUp = (ev: PointerEvent) => {
    if (ev.pointerType !== "touch") return;
    if (this._tapCloses) this._hover = undefined;
    this._touchStartX = undefined;
    this._tapCloses = this._scrubbing = false;
  };

  private _onPointerLeave = (ev: PointerEvent) => {
    // A lifted finger also "leaves"; keep the tooltip visible after a tap.
    if (ev.pointerType !== "touch") this._hover = undefined;
  };

  private _renderTooltip(f: ForecastItem, i: number, series: ResolvedSeries[]) {
    const chart = this._chart!;
    const cfg = this._config!;
    const d = new Date(f.datetime);
    const time =
      cfg.forecast_type === "hourly"
        ? d.toLocaleString(this._lang, { weekday: "short", hour: "2-digit", minute: "2-digit", hour12: this._hour12 })
        : d.toLocaleDateString(this._lang, { weekday: "short", month: "short", day: "numeric" }) +
          (cfg.forecast_type === "twice_daily" && f.is_daytime === false ? " (night)" : "");
    const fmt = (v: number) => v.toLocaleString(this._lang, { maximumFractionDigits: 1 });
    const unit = (u: string) => (u.startsWith("°") || u === "%" ? u : ` ${u}`);

    // Flip to the left side of the crosshair in the right half of the chart.
    const x = chart.slotX(i);
    const pos = x > this._width / 2 ? `right:${this._width - x + 10}px` : `left:${x + 10}px`;

    return html`
      <div class="tooltip" style="${pos};top:${chart.plotTop}px">
        <div class="tt-time">${time}</div>
        ${f.condition ? html`<div class="tt-condition">${conditionLabel(this.hass!, f.condition)}</div>` : nothing}
        ${series.map((s) => {
          const v = f[s.key];
          if (v == null) return nothing;
          return html`<div class="tt-row">
            ${this._swatch(s)}
            <span class="tt-label">${s.label}</span>
            <span class="tt-value"
              >${fmt(v)}${unit(s.unit)}${s.key === "precipitation" && v > 0 && precipitationKind(f.condition) !== "rain"
                ? ` ${precipitationKind(f.condition)}`
                : ""}</span
            >
          </div>`;
        })}
        ${f.wind_bearing != null && (cfg.show_wind_direction || series.some((s) => s.panel === "wind"))
          ? html`<div class="tt-row">
              <span class="swatch none"></span>
              <span class="tt-label">Wind direction</span>
              <span class="tt-value">${compassDirection(f.wind_bearing)}</span>
            </div>`
          : nothing}
      </div>
    `;
  }

  private _renderLegend(series: ResolvedSeries[], hasData: (s: ResolvedSeries) => boolean, items: ForecastItem[]) {
    // Precipitation swatch shows rain + snow only when snow/sleet with precipitation is in the forecast
    const frozen = items.some((f) => (f.precipitation ?? 0) > 0 && precipitationKind(f.condition) !== "rain");
    return html`
      <div class="legend">
        ${series.map((s) => {
          const empty = !hasData(s);
          const hidden = this._hidden.has(s.key);
          return html`
            <button
              class=${empty ? "empty" : hidden ? "hidden" : ""}
              title=${empty ? "No data for this series from the weather entity" : "Click to show/hide"}
              @click=${() => !empty && this._toggle(s.key)}
            >
              ${this._swatch(s, frozen && s.key === "precipitation")}
              ${s.label}
            </button>
          `;
        })}
      </div>
    `;
  }

  private _swatch(s: ResolvedSeries, frozen = false) {
    if (frozen && s.style === "bar" && s.colorSnow) {
      return html`<span class="swatch bar frozen"
        style="background:linear-gradient(90deg, ${s.color} 50%, ${s.colorSnow} 50%)"></span>`;
    }
    if (s.colorBelowZero && s.style !== "bar") {
      // Two-tone: above / below freezing
      return html`<span class="swatch split" style="border-image:linear-gradient(90deg, ${s.color}, ${s.colorBelowZero}) 1"></span>`;
    }
    const bg = s.style === "bar" ? s.color : s.style === "band" ? `color-mix(in srgb, ${s.color} 35%, transparent)` : "none";
    return html`<span class="swatch ${s.style}" style="border-color:${s.color};background:${bg}"></span>`;
  }

  private _toggle(key: SeriesKey): void {
    const hidden = new Set(this._hidden);
    if (hidden.has(key)) hidden.delete(key);
    else hidden.add(key);
    this._hidden = hidden;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [CARD_TAG]: FrostlineCard;
  }
}
