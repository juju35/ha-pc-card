// ── Mini card ────────────────────────────────────────────────────────────────
// The computer on two lines: a ring with the CPU load as the badge, the title and the state, then the CPU and the RAM
// as chips; the zoom button opens the full card in place.
import { PcCard } from "./card.js";
import { PC_BOOLEANS, PC_HELPERS, pcSchema } from "./editor.js";

export class PcMiniCard extends rcMini(
  PcCard,
  "pc-mini-card",
  `
    .ringb { width: 40px; height: 40px; }
    .mini > .badge { position: relative; background: none; }
    .mini > .badge .ringb { position: absolute; inset: 0; pointer-events: none; }
  `,
) {
  getCardSize() {
    return this._zoomed ? super.getCardSize() : 1;
  }

  // A confirmation asked from the compact view: the full card opens in place to show it.
  _zoomFor() {
    this._zoomed = true;
  }

  _drawMini(m) {
    // Folded back: a confirmation left open is dropped (the next zoom never shows a stale question).
    if (this._ask) {
      this._ask = null;
      this._askAct = null;
    }
    const night = this._night();
    if (!this._changed(["mini", m.state, m.name, m.cpu == null ? null : Math.round(m.cpu), m.ram == null ? null : Math.round(m.ram), m.since, night, this._dark()])) return;
    const status = this._t(`st_${m.state === "none" ? "offline" : m.state}`);
    // A chip opens its sensor; one without a sensor is text alone, never a button that does nothing.
    // A CPU or RAM chip follows `bar_tap_action`, like its bar.
    const chip = (text, id, role) => (id ? `<button class="r${role && this._barAction(role) ? " act" : ""}" data-id="${rcEsc(id)}"${role ? ` data-role="${role}"` : ""} title="${rcEsc(text)}"><span>${rcEsc(text)}</span></button>` : `<span class="r" title="${rcEsc(text)}"><span>${rcEsc(text)}</span></span>`);
    const chips = m.none
      ? chip(this._t("no_pc"))
      : m.awake
        ? [m.cpu != null && chip(this._t("chip_cpu", { v: this._pct(m.cpu) }), m.ids.cpu, "cpu"), m.ram != null && chip(this._t("chip_ram", { v: this._pct(m.ram) }), m.ids.ram, "ram")].filter(Boolean).join("")
        : m.since
          ? chip(this._t(m.state === "sleep" ? "asleep_since" : "off_since", { t: this._since(m.since) }))
          : "";
    // The ring around the badge: the CPU load (no arc at 0 %: a round cap would still draw a dot).
    const pct = m.cpu != null ? Math.min(100, Math.max(0, m.cpu)) : 0;
    const L = 2 * Math.PI * 17;
    const ring = `<svg class="ringb" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="none" stroke="color-mix(in srgb, var(--c) 18%, transparent)" stroke-width="4"/>${pct > 0 ? `<circle cx="20" cy="20" r="17" fill="none" stroke="var(--c)" stroke-width="4" stroke-linecap="round" stroke-dasharray="${((L * pct) / 100).toFixed(1)} 999" transform="rotate(-90 20 20)"/>` : ""}</svg>`;
    const c = this._config;
    // `illustration: false`: the plain mini card, like the full card's plain header, the ring around its badge.
    const banner = c.illustration !== false;
    if (banner)
      this.shadowRoot.innerHTML = `<style>${RC_BASE_STYLES}${this.constructor.styles}</style>
      <ha-card class="lvl-${m.state} bn${this._dark() ? " dk" : ""}">${this._banner(m, chips ? `<div class="rs">${chips}</div>` : "", ring, m.none ? "" : status)}</ha-card>`;
    else this._paintMini({ level: m.state, icon: PC_ICONS[m.state], status: m.none ? "" : status, chips, cls: this._dark() ? " dk" : "", ring, bindChips: false, title: m.name });
    const root = this.shadowRoot;
    if (banner && c.navigation_path) rcBindNav(root.querySelector(".head"), c.navigation_path);
    for (const el of root.querySelectorAll(".r[data-id]")) this._bindLoad(el);
    this._fitPill();
  }
}

export const PcMiniCardEditor = rcEditor({ card: PcMiniCard, helpers: PC_HELPERS, schema: pcSchema([...PC_BOOLEANS, "zoom"]) });

rcRegister(PcMiniCard, PcMiniCardEditor, "PC Mini Card", "The computer on two lines: its CPU load as a ring, its state, CPU and RAM, with a zoom to the full card");
