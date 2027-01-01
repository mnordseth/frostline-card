import { css } from "lit";

export const styles = css`
  ha-card {
    padding: 12px 12px 10px;
  }
  .current {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin: -2px 4px 4px 0;
  }
  .current-condition {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
    background: none;
    border: none;
    padding: 0;
    font: inherit;
    font-size: 1.15em;
    color: var(--primary-text-color);
    cursor: pointer;
    text-align: left;
  }
  .current-condition svg {
    flex: none;
    width: 40px;
    height: 40px;
  }
  .current-condition span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .current-temp {
    background: none;
    border: none;
    padding: 0;
    font: inherit;
    font-size: 2.2em;
    font-weight: 400;
    line-height: 1.1;
    color: var(--primary-text-color);
    cursor: pointer;
    font-variant-numeric: tabular-nums;
  }
  .current-unit {
    font-size: 0.8em;
    vertical-align: top;
  }
  .chart {
    position: relative;
    width: 100%;
  }
  .chart.interactive {
    cursor: crosshair;
    touch-action: pan-y;
    -webkit-tap-highlight-color: transparent;
  }
  .bar {
    opacity: 0.85;
  }
  /* Snow / sleet bars are light: outline them so they show on light themes too. */
  .bar.frozen {
    opacity: 1;
    stroke: var(--secondary-text-color);
    stroke-opacity: 0.5;
    stroke-width: 0.75;
  }
  .band {
    fill-opacity: 0.28;
    stroke: none;
  }
  .band-edge {
    fill: none;
    stroke-width: 1;
    stroke-opacity: 0.7;
  }
  .crosshair {
    stroke: var(--primary-text-color);
    stroke-opacity: 0.5;
    stroke-width: 1;
  }
  .dot {
    stroke: var(--card-background-color, var(--ha-card-background, #1c1c1c));
    stroke-width: 2;
  }
  .tooltip {
    position: absolute;
    z-index: 1;
    pointer-events: none;
    min-width: 150px;
    padding: 8px 10px;
    border-radius: 8px;
    background: var(--card-background-color, #1c1c1c);
    border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
    font-size: 12px;
    color: var(--primary-text-color);
    white-space: nowrap;
  }
  .tt-time {
    font-weight: 500;
  }
  .tt-condition {
    color: var(--secondary-text-color);
    margin-bottom: 4px;
  }
  .tt-row {
    display: flex;
    align-items: center;
    gap: 6px;
    line-height: 1.6;
  }
  .tt-label {
    flex: 1;
    color: var(--secondary-text-color);
  }
  .tt-value {
    font-variant-numeric: tabular-nums;
    margin-left: 12px;
  }
  svg {
    display: block;
    font-family: inherit;
  }
  .grid line {
    stroke: var(--divider-color, rgba(127, 127, 127, 0.25));
    stroke-dasharray: 3 3;
  }
  .day-separators line {
    stroke: var(--secondary-text-color);
    stroke-opacity: 0.6;
    stroke-dasharray: 4 3;
  }
  .line {
    fill: none;
    stroke-width: 2.5;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  text {
    fill: var(--secondary-text-color);
    font-size: 10px;
  }
  text.day {
    fill: var(--primary-text-color);
    font-size: 11px;
    font-weight: 500;
  }
  text.time {
    fill: var(--primary-text-color);
    font-size: 11px;
  }
  text.unit {
    font-size: 9px;
  }
  .wind {
    fill: var(--primary-text-color);
  }
  .legend {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 16px;
    margin-top: 12px;
    padding-top: 10px;
    border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
    font-size: 13px;
  }
  .legend button {
    display: flex;
    align-items: center;
    gap: 6px;
    background: none;
    border: none;
    padding: 2px 0;
    color: var(--primary-text-color);
    font: inherit;
    cursor: pointer;
  }
  .legend button.hidden {
    opacity: 0.4;
    text-decoration: line-through;
  }
  .legend button.empty {
    opacity: 0.4;
    cursor: default;
  }
  .swatch {
    width: 18px;
    height: 0;
    border-top: 3px solid;
    border-radius: 2px;
  }
  .swatch.dashed {
    border-top-style: dashed;
  }
  .swatch.none {
    border-color: transparent;
  }
  .swatch.bar.frozen {
    box-shadow: inset 0 0 0 1px rgba(127, 127, 127, 0.5);
  }
  .swatch.band {
    height: 8px;
    border-top-width: 1px;
    opacity: 0.8;
  }
  .swatch.bar {
    width: 10px;
    height: 10px;
    border: none;
  }
  .updated {
    margin-top: 10px;
    font-size: 11px;
    color: var(--secondary-text-color);
  }
  .message {
    padding: 8px;
    color: var(--secondary-text-color);
  }
  .warning {
    color: var(--error-color);
  }

  /* ---- Long-term table dialog ---- */
  .chart.clickable:not(.interactive) { cursor: pointer; }
  dialog.ft-dialog {
    padding: 0;
    border: none;
    border-radius: var(--ha-card-border-radius, 12px);
    width: min(560px, 96vw);
    max-height: 90vh;
    background: var(--card-background-color, var(--ha-card-background, #fff));
    color: var(--primary-text-color);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
    overflow: hidden;
  }
  dialog.ft-dialog::backdrop {
    background: rgba(0, 0, 0, 0.55);
  }
  .ft-panel {
    display: flex;
    flex-direction: column;
    max-height: 90vh;
  }
  @media (max-width: 600px) {
    dialog.ft-dialog {
      width: 92vw;
      max-width: 92vw;
      height: 90dvh;
      max-height: 90dvh;
      margin: auto;
    }
    .ft-panel {
      height: 90dvh;
      max-height: 90dvh;
    }
  }
  .ft-header {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 10px 8px 6px 8px;
  }
  .ft-header h2 {
    flex: 1;
    margin: 0;
    font-size: 1.2em;
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .ft-header button {
    background: none;
    border: none;
    color: var(--secondary-text-color);
    padding: 8px;
    border-radius: 50%;
    cursor: pointer;
    line-height: 0;
  }
  .ft-header button:hover {
    background: var(--secondary-background-color);
  }
  .ft-header svg {
    width: 24px;
    height: 24px;
  }
  .ft-scroll {
    overflow-y: auto;
    overscroll-behavior: contain;
    outline: none;
    padding: 0 12px 16px;
  }
  .ft-row {
    display: grid;
    grid-template-columns: 4.6em 44px 1fr 1fr 1.25fr;
    align-items: center;
    gap: 8px;
    min-height: 48px;
    border-bottom: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
    font-variant-numeric: tabular-nums;
  }
  .ft-head {
    position: sticky;
    top: 0;
    z-index: 1;
    min-height: 28px;
    margin: 0 4px;
    padding: 0 12px;
    border: none;
    background: var(--card-background-color, var(--ha-card-background, #fff));
    color: var(--secondary-text-color);
    font-size: 0.8em;
  }
  .ft-day {
    margin: 10px 4px 0;
    padding: 4px 12px 0;
    border-radius: 10px;
    background: var(--secondary-background-color, rgba(127, 127, 127, 0.08));
  }
  .ft-day h3 {
    margin: 10px 0 4px;
    font-size: 0.95em;
    font-weight: 600;
    color: var(--secondary-text-color);
  }
  .ft-dayfoot {
    display: grid;
    grid-template-columns: 4.6em 44px 1fr 1fr 1.25fr;
    gap: 8px;
    align-items: center;
    min-height: 44px;
    font-variant-numeric: tabular-nums;
  }
  .ft-dayfoot > :first-child {
    grid-column: 1 / 4;
  }
  .ft-total {
    font-weight: 600;
  }
  .ft-day .ft-row:last-of-type {
    border-bottom: none;
  }
  .ft-time {
    color: var(--secondary-text-color);
    white-space: nowrap;
  }
  .ft-icon svg {
    width: 38px;
    height: 38px;
    display: block;
  }
  .ft-temp,
  .ft-precip,
  .ft-wind {
    text-align: right;
    white-space: nowrap;
  }
  .ft-temp {
    text-align: center;
    font-size: 1.05em;
  }
  .ft-temp span {
    color: color-mix(in srgb, var(--c, var(--ft-temp-above)) 80%, var(--primary-text-color));
  }
  .ft-sep {
    color: var(--secondary-text-color) !important;
  }
  .ft-precip {
    color: color-mix(in srgb, var(--ft-precip) 75%, var(--primary-text-color));
  }
  .ft-wind {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 6px;
  }
  .wind-arrow {
    width: 20px;
    height: 20px;
    flex: none;
  }
  .ft-details {
    display: flex;
    align-items: center;
    justify-self: start;
    gap: 4px;
    padding: 10px 0;
    border: none;
    background: none;
    color: var(--secondary-text-color);
    font: inherit;
    font-size: 0.9em;
    cursor: pointer;
  }
  .ft-details svg {
    width: 18px;
    height: 18px;
  }
  .ft-footer {
    margin: 14px 4px 0;
    font-size: 0.8em;
    color: var(--secondary-text-color);
  }
  .ft-footer a {
    color: inherit;
  }
`;
