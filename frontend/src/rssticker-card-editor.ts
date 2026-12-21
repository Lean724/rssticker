import { LitElement, css, html, type TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { localize } from './localize';
import type { HomeAssistant, RssTickerCardConfig } from './types';

@customElement('rssticker-card-editor')
export class RssTickerCardEditor extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: RssTickerCardConfig;

  public static styles = css`
    ha-form {
      display: block;
    }
  `;

  public setConfig(config: RssTickerCardConfig): void {
    this._config = { ...config };
  }

  private _getLang(): string {
    return this.hass?.locale?.language || this.hass?.language || 'en';
  }

  private _t(key: string): string {
    return localize(key, this._getLang());
  }

  private _computeLabel = (schema: { label?: string; name: string }): string =>
    schema.label || schema.name;

  private _getSchema() {
    const mode = this._config?.mode === 'multi' ? 'multi' : 'single';
    const schema: Record<string, unknown>[] = [
      {
        name: 'mode',
        label: this._t('editor.mode'),
        selector: {
          select: {
            mode: 'dropdown',
            options: [
              { value: 'single', label: this._t('editor.mode_single') },
              { value: 'multi', label: this._t('editor.mode_multi') },
            ],
          },
        },
      },
    ];

    if (mode === 'multi') {
      schema.push(
        {
          name: 'tickers',
          label: this._t('editor.tickers'),
          selector: { entity: { domain: 'sensor', multiple: true } },
        },
        {
          name: 'rotate_seconds',
          label: this._t('editor.rotate_seconds'),
          selector: { number: { min: 2, max: 300, mode: 'box' } },
        },
      );
    } else {
      schema.push({
        name: 'ticker',
        label: this._t('editor.ticker'),
        selector: { entity: { domain: 'sensor' } },
      });
    }

    schema.push(
      {
        name: 'speed',
        label: this._t('editor.speed'),
        selector: { number: { min: 5, max: 200, mode: 'box' } },
      },
      {
        name: 'direction',
        label: this._t('editor.direction'),
        selector: {
          select: {
            mode: 'dropdown',
            options: [
              { value: 'left', label: this._t('editor.direction_left') },
              { value: 'right', label: this._t('editor.direction_right') },
            ],
          },
        },
      },
      {
        name: 'separator',
        label: this._t('editor.separator'),
        selector: { text: {} },
      },
      {
        name: 'height',
        label: this._t('editor.height'),
        selector: { number: { min: 20, max: 200, mode: 'box' } },
      },
      {
        name: 'font_size',
        label: this._t('editor.font_size'),
        selector: { number: { min: 10, max: 48, mode: 'box' } },
      },
      {
        name: 'font_weight',
        label: this._t('editor.font_weight'),
        selector: { text: {} },
      },
      {
        name: 'padding',
        label: this._t('editor.padding'),
        selector: { number: { min: 0, max: 48, mode: 'box' } },
      },
      {
        name: 'max_length',
        label: this._t('editor.max_length'),
        selector: { number: { min: 0, max: 500, mode: 'box' } },
      },
      {
        name: 'color',
        label: this._t('editor.color'),
        selector: { text: {} },
      },
      {
        name: 'background',
        label: this._t('editor.background'),
        selector: { text: {} },
      },
      {
        name: 'pause_on_hover',
        label: this._t('editor.pause_on_hover'),
        selector: { boolean: {} },
      },
      {
        name: 'open_links',
        label: this._t('editor.open_links'),
        selector: { boolean: {} },
      },
      {
        name: 'show_title',
        label: this._t('editor.show_title'),
        selector: { boolean: {} },
      },
      {
        name: 'show_source',
        label: this._t('editor.show_source'),
        selector: { boolean: {} },
      },
      {
        name: 'show_category',
        label: this._t('editor.show_category'),
        selector: { boolean: {} },
      },
      {
        name: 'show_description',
        label: this._t('editor.show_description'),
        selector: { boolean: {} },
      },
      {
        name: 'show_date',
        label: this._t('editor.show_date'),
        selector: { boolean: {} },
      },
      {
        name: 'show_time',
        label: this._t('editor.show_time'),
        selector: { boolean: {} },
      },
      {
        name: 'tap_action',
        label: this._t('editor.tap_action'),
        selector: { ui_action: { default_action: 'none' } },
      },
      {
        name: 'double_tap_action',
        label: this._t('editor.double_tap_action'),
        selector: { ui_action: { default_action: 'none' } },
      },
      {
        name: 'hold_action',
        label: this._t('editor.hold_action'),
        selector: { ui_action: { default_action: 'none' } },
      },
    );

    return schema;
  }

  private _valueChanged(ev: CustomEvent<{ value?: Record<string, unknown> }>): void {
    ev.stopPropagation();
    if (!this._config || !ev.detail?.value) return;
    const nextConfig: RssTickerCardConfig = {
      ...this._config,
      ...ev.detail.value,
      type: this._config.type || 'custom:rssticker-card',
    };
    this._config = nextConfig;
    this.dispatchEvent(
      new CustomEvent('config-changed', {
        bubbles: true,
        composed: true,
        detail: { config: nextConfig },
      }),
    );
  }

  protected render(): TemplateResult {
    if (!this.hass || !this._config) return html``;

    const formData = {
      mode: 'single',
      speed: 40,
      direction: 'left',
      separator: '  •  ',
      height: 40,
      font_size: 16,
      font_weight: 'normal',
      padding: 8,
      max_length: 0,
      rotate_seconds: 8,
      pause_on_hover: true,
      open_links: true,
      show_title: true,
      show_source: true,
      show_category: false,
      show_description: false,
      show_date: false,
      show_time: false,
      tap_action: { action: 'none' },
      double_tap_action: { action: 'none' },
      hold_action: { action: 'none' },
      ...this._config,
    };

    return html`
      <ha-form
        .hass=${this.hass}
        .data=${formData}
        .schema=${this._getSchema()}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `;
  }
}
