import { LitElement, css, html, nothing, type TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import {
  ActionGestureController,
  type ActionTargetConfig,
  type ActionTrigger,
  fireHassAction,
  hasAction,
  hasAnyAction,
} from './action-gesture-controller';
import { localize, resolveLanguage, toIntlLocale } from './localize';
import type {
  HomeAssistant,
  LovelaceGridOptions,
  RssTickerCardConfig,
  RssTickerItem,
} from './types';

function isInteractiveLink(ev: Event): boolean {
  const path = typeof ev.composedPath === 'function' ? ev.composedPath() : [];
  for (const node of path) {
    if (!(node instanceof Element)) continue;
    if (node.tagName === 'A' || node.getAttribute('data-interactive-slot') === 'true') {
      return true;
    }
  }
  return false;
}

@customElement('rssticker-card')
export class RssTickerCard extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: RssTickerCardConfig;
  @state() private _currentIndex = 0;

  private _rotationTimer?: number;
  private _lastSignature = '';
  private _durationSec = 20;
  private _gestures = new ActionGestureController();

  public static styles = css`
    :host {
      display: block;
    }
    ha-card {
      overflow: hidden;
    }
    ha-card.interactive {
      cursor: pointer;
    }
    ha-card.interactive:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: -2px;
    }
    .rssticker-empty {
      display: block;
      padding: 12px;
      color: var(--secondary-text-color);
      font-style: italic;
    }
    .rssticker-fixed-title {
      white-space: nowrap;
      font-weight: bold;
    }
    .rssticker-viewport {
      box-sizing: border-box;
      overflow: hidden;
      position: relative;
      display: flex;
      align-items: center;
    }
    .rssticker-track {
      display: inline-flex;
      white-space: nowrap;
      gap: 3em;
      animation-name: rssticker-scroll;
      animation-timing-function: linear;
      animation-iteration-count: infinite;
    }
    .rssticker-track.reverse {
      animation-direction: reverse;
    }
    .pause-on-hover:hover .rssticker-track {
      animation-play-state: paused;
    }
    .rssticker-item-link {
      color: inherit;
      text-decoration: none;
    }
    .rssticker-item-link:hover {
      text-decoration: underline;
    }
    .rssticker-sep {
      opacity: 0.7;
    }
    @keyframes rssticker-scroll {
      from {
        transform: translateX(0);
      }
      to {
        transform: translateX(-50%);
      }
    }
  `;

  public static getConfigElement(): HTMLElement {
    return document.createElement('rssticker-card-editor');
  }

  public static getStubConfig(hass?: HomeAssistant): RssTickerCardConfig {
    const firstTicker = hass
      ? Object.keys(hass.states).find((id) => id.startsWith('sensor.rssticker_'))
      : undefined;
    return {
      type: 'custom:rssticker-card',
      ticker: firstTicker || '',
      mode: 'single',
      speed: 40,
      direction: 'left',
      pause_on_hover: true,
      content: 'title_description',
      show_title: true,
      show_date: false,
      show_time: false,
      show_source: true,
      show_category: false,
      show_description: false,
      open_links: true,
      separator: '  •  ',
      height: 40,
      font_size: 16,
      font_weight: 'normal',
      width: '100%',
      color: '',
      background: '',
      padding: 8,
      max_length: 0,
      rotate_seconds: 8,
      tap_action: { action: 'none' },
      double_tap_action: { action: 'none' },
      hold_action: { action: 'none' },
    };
  }

  public setConfig(config: RssTickerCardConfig): void {
    if (!config) {
      throw new Error('Missing card configuration');
    }
    this._config = {
      mode: 'single',
      speed: 40,
      direction: 'left',
      pause_on_hover: true,
      content: 'title_description',
      show_title: true,
      show_date: false,
      show_time: false,
      show_source: true,
      show_category: false,
      show_description: false,
      open_links: true,
      separator: '  •  ',
      height: 40,
      font_size: 16,
      font_weight: 'normal',
      width: '100%',
      color: '',
      background: '',
      padding: 8,
      max_length: 0,
      rotate_seconds: 8,
      tap_action: { action: 'none' },
      double_tap_action: { action: 'none' },
      hold_action: { action: 'none' },
      ...config,
    };
    this._currentIndex = 0;
    this._lastSignature = '';
    this._restartRotationTimer();
  }

  public getCardSize(): number {
    return 1;
  }

  public getGridOptions(): LovelaceGridOptions {
    return {
      rows: 1,
      columns: 12,
      min_rows: 1,
      min_columns: 3,
    };
  }

  public connectedCallback(): void {
    super.connectedCallback();
    this._restartRotationTimer();
  }

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this._rotationTimer !== undefined) {
      window.clearInterval(this._rotationTimer);
      this._rotationTimer = undefined;
    }
    this._gestures.destroy();
  }

  private _restartRotationTimer(): void {
    if (this._rotationTimer !== undefined) {
      window.clearInterval(this._rotationTimer);
      this._rotationTimer = undefined;
    }
    if (this._config?.mode === 'multi') {
      const intervalMs = Math.max(2, Number(this._config.rotate_seconds) || 8) * 1000;
      this._rotationTimer = window.setInterval(() => {
        const total = this._tickerRefs().length;
        if (total > 0) {
          this._currentIndex = (this._currentIndex + 1) % total;
        }
      }, intervalMs);
    }
  }

  private _getLang(): string {
    return this.hass?.locale?.language || this.hass?.language || 'en';
  }

  private _tickerRefs(): string[] {
    if (!this._config) return [];
    if (Array.isArray(this._config.tickers) && this._config.tickers.length > 0) {
      return this._config.tickers;
    }
    if (this._config.ticker) return [this._config.ticker];
    return [];
  }

  private _resolveEntityId(idOrName: string): string | null {
    if (!this.hass) return null;
    if (this.hass.states[idOrName]) return idOrName;
    const needle = String(idOrName).toLowerCase();
    return (
      Object.keys(this.hass.states).find(
        (eid) =>
          eid.startsWith('sensor.') &&
          eid.includes('rssticker') &&
          String(this.hass!.states[eid].attributes.friendly_name || '')
            .toLowerCase()
            .includes(needle),
      ) || null
    );
  }

  private _activeEntityId(): string | null {
    const refs = this._tickerRefs();
    if (refs.length === 0) return null;
    if (this._config?.mode === 'multi') {
      return this._resolveEntityId(refs[this._currentIndex % refs.length]);
    }
    return this._resolveEntityId(refs[0]);
  }

  private _getActionConfig(entityId: string | null): ActionTargetConfig {
    return {
      entity: entityId ?? undefined,
      tap_action: this._config?.tap_action ?? { action: 'none' },
      double_tap_action: this._config?.double_tap_action ?? { action: 'none' },
      hold_action: this._config?.hold_action ?? { action: 'none' },
    };
  }

  private _dispatchAction(entityId: string | null, action: ActionTrigger): void {
    fireHassAction(this, this._getActionConfig(entityId), action);
  }

  private _handlePointerDown(ev: PointerEvent, entityId: string | null): void {
    if (isInteractiveLink(ev)) return;
    const cfg = this._getActionConfig(entityId);
    if (!hasAnyAction(cfg)) return;
    this._gestures.handlePointerDown(ev, 'card', cfg, (action) =>
      this._dispatchAction(entityId, action),
    );
  }

  private _handlePointerMove(ev: PointerEvent): void {
    this._gestures.handlePointerMove(ev, 'card');
  }

  private _handlePointerUp(ev: PointerEvent, entityId: string | null): void {
    if (isInteractiveLink(ev)) {
      this._gestures.handlePointerCancel('card');
      return;
    }
    const cfg = this._getActionConfig(entityId);
    if (!hasAnyAction(cfg)) return;
    this._gestures.handlePointerUp(ev, 'card', cfg, (action) =>
      this._dispatchAction(entityId, action),
    );
  }

  private _handlePointerCancel(): void {
    this._gestures.handlePointerCancel('card');
  }

  private _handleContextMenu(ev: Event, entityId: string | null): void {
    if (isInteractiveLink(ev)) return;
    this._gestures.handleContextMenu(ev, 'card', this._getActionConfig(entityId));
  }

  private _handleKeyDown(ev: KeyboardEvent, entityId: string | null): void {
    if (isInteractiveLink(ev)) return;
    const cfg = this._getActionConfig(entityId);
    if (!hasAction(cfg.tap_action)) return;
    if (ev.key === 'Enter' || ev.key === ' ') {
      ev.preventDefault();
      this._dispatchAction(entityId, 'tap');
    }
  }

  private _formatItemText(item: RssTickerItem, contentMode?: string): string {
    const cfg = this._config!;
    const parts: string[] = [];
    const locale = toIntlLocale(resolveLanguage(this._getLang()));

    if (cfg.show_date || cfg.show_time) {
      const d = item.published ? new Date(item.published) : null;
      if (d && !Number.isNaN(d.getTime())) {
        const dateStr = cfg.show_date ? d.toLocaleDateString(locale) : '';
        const timeStr = cfg.show_time
          ? d.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' })
          : '';
        const stamp = [dateStr, timeStr].filter(Boolean).join(' ');
        if (stamp) parts.push(stamp);
      }
    }

    if (cfg.show_category && item.category) {
      parts.push(`[${item.category}]`);
    }

    let title = item.title || '';
    if (cfg.max_length && cfg.max_length > 0 && title.length > cfg.max_length) {
      title = `${title.slice(0, cfg.max_length - 1).trimEnd()}…`;
    }
    parts.push(title);

    if (cfg.show_description && item.description) {
      parts.push(`— ${item.description}`);
    } else if (
      cfg.show_description !== false &&
      contentMode === 'title_description' &&
      !cfg.content &&
      item.description
    ) {
      parts.push(`— ${item.description}`);
    } else if (
      (cfg.content === 'title_content' || (!cfg.content && contentMode === 'title_content')) &&
      item.content
    ) {
      parts.push(`— ${item.content}`);
    }

    if (cfg.show_source && item.source) {
      parts.push(`(${item.source})`);
    }

    return parts.join(' ');
  }

  private _renderItems(items: RssTickerItem[], sep: string, contentMode?: string): TemplateResult[] {
    const cfg = this._config!;
    const openLinks = cfg.open_links !== false;
    return items.map((item, idx) => {
      const text = this._formatItemText(item, contentMode);
      const colorStyle = item.color ? `color:${item.color};` : '';
      return html`
        ${idx > 0 ? html`<span class="rssticker-sep">${sep}</span>` : nothing}
        ${openLinks && item.link
          ? html`<a
              class="rssticker-item-link"
              data-interactive-slot="true"
              href=${item.link}
              target="_blank"
              rel="noopener noreferrer"
              style=${colorStyle}
              @pointerdown=${(e: Event) => e.stopPropagation()}
              @pointerup=${(e: Event) => e.stopPropagation()}
              @click=${(e: Event) => e.stopPropagation()}
              >${text}</a
            >`
          : html`<span style=${colorStyle}>${text}</span>`}
      `;
    });
  }

  protected render(): TemplateResult {
    if (!this._config) return html``;

    const lang = this._getLang();
    const refs = this._tickerRefs();
    const entityId = this._activeEntityId();
    const stateObj = entityId && this.hass ? this.hass.states[entityId] : null;
    const actionCfg = this._getActionConfig(entityId);
    const isInteractive = hasAnyAction(actionCfg);

    if (refs.length === 0 || !stateObj) {
      return html`
        <ha-card class=${isInteractive ? 'interactive' : ''}>
          <div class="rssticker-empty">
            ${entityId
              ? `${localize('card.entity_not_found', lang)}: ${entityId}`
              : localize('card.configure_ticker', lang)}
          </div>
        </ha-card>
      `;
    }

    const items = (stateObj.attributes.items as RssTickerItem[] | undefined) || [];
    if (items.length === 0) {
      return html`
        <ha-card
          class=${isInteractive ? 'interactive' : ''}
          tabindex=${isInteractive ? '0' : nothing}
          role=${isInteractive ? 'button' : nothing}
          @pointerdown=${isInteractive ? (e: PointerEvent) => this._handlePointerDown(e, entityId) : nothing}
          @pointermove=${isInteractive ? (e: PointerEvent) => this._handlePointerMove(e) : nothing}
          @pointerup=${isInteractive ? (e: PointerEvent) => this._handlePointerUp(e, entityId) : nothing}
          @pointercancel=${isInteractive ? () => this._handlePointerCancel() : nothing}
          @contextmenu=${isInteractive ? (e: Event) => this._handleContextMenu(e, entityId) : nothing}
          @keydown=${isInteractive ? (e: KeyboardEvent) => this._handleKeyDown(e, entityId) : nothing}
        >
          <div class="rssticker-empty">${localize('card.no_items', lang)}</div>
        </ha-card>
      `;
    }

    const cfg = this._config;
    const sep = cfg.separator ?? '  •  ';
    const contentMode = stateObj.attributes.content_mode as string | undefined;
    const title = cfg.show_title !== false ? String(stateObj.attributes.title || '') : '';
    const speed = Math.max(5, Number(cfg.speed) || 40);
    const plainLength = items
      .map((i) => this._formatItemText(i, contentMode))
      .join(sep).length;
    const signature = `${entityId}|${plainLength}|${speed}`;
    if (signature !== this._lastSignature) {
      this._lastSignature = signature;
      this._durationSec = Math.max(5, (plainLength || 1) / (speed / 10));
    }

    const titleStyle = `font-size:${cfg.font_size ?? 16}px;color:${cfg.color || 'var(--primary-text-color)'};background:${cfg.background || 'var(--secondary-background-color)'};padding:4px ${cfg.padding ?? 8}px;`;
    const viewportStyle = `height:${cfg.height ?? 40}px;width:${cfg.width || '100%'};padding:0 ${cfg.padding ?? 8}px;background:${cfg.background || 'var(--card-background-color)'};`;
    const trackStyle = `font-size:${cfg.font_size ?? 16}px;font-weight:${cfg.font_weight || 'normal'};color:${cfg.color || 'var(--primary-text-color)'};animation-duration:${this._durationSec}s;`;

    return html`
      <ha-card
        class=${[cfg.pause_on_hover ? 'pause-on-hover' : '', isInteractive ? 'interactive' : '']
          .filter(Boolean)
          .join(' ')}
        tabindex=${isInteractive ? '0' : nothing}
        role=${isInteractive ? 'button' : nothing}
        @pointerdown=${isInteractive ? (e: PointerEvent) => this._handlePointerDown(e, entityId) : nothing}
        @pointermove=${isInteractive ? (e: PointerEvent) => this._handlePointerMove(e) : nothing}
        @pointerup=${isInteractive ? (e: PointerEvent) => this._handlePointerUp(e, entityId) : nothing}
        @pointercancel=${isInteractive ? () => this._handlePointerCancel() : nothing}
        @contextmenu=${isInteractive ? (e: Event) => this._handleContextMenu(e, entityId) : nothing}
        @keydown=${isInteractive ? (e: KeyboardEvent) => this._handleKeyDown(e, entityId) : nothing}
      >
        ${title ? html`<div class="rssticker-fixed-title" part="title" style=${titleStyle}>${title}</div>` : nothing}
        <div class="rssticker-viewport" style=${viewportStyle}>
          <div
            class="rssticker-track ${cfg.direction === 'right' ? 'reverse' : ''}"
            style=${trackStyle}
          >
            <span class="rssticker-content">${this._renderItems(items, sep, contentMode)}</span>
            <span class="rssticker-content" aria-hidden="true">${this._renderItems(items, sep, contentMode)}</span>
          </div>
        </div>
      </ha-card>
    `;
  }
}
