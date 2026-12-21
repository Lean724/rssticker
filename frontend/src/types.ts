import type { ActionConfig } from './action-gesture-controller';

export type { ActionConfig };

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
}

export interface HomeAssistant {
  states: Record<string, HassEntity>;
  language?: string;
  locale?: {
    language?: string;
  };
}

export interface RssTickerItem {
  title?: string;
  description?: string;
  content?: string;
  link?: string;
  source?: string;
  category?: string;
  published?: string;
  color?: string;
}

export type TickerMode = 'single' | 'multi';
export type TickerDirection = 'left' | 'right';
export type TickerContentMode = 'title' | 'title_description' | 'title_content';

export interface RssTickerCardConfig {
  type: string;
  ticker?: string;
  tickers?: string[];
  mode?: TickerMode;
  speed?: number;
  direction?: TickerDirection;
  pause_on_hover?: boolean;
  content?: TickerContentMode;
  show_title?: boolean;
  show_date?: boolean;
  show_time?: boolean;
  show_source?: boolean;
  show_category?: boolean;
  show_description?: boolean;
  open_links?: boolean;
  separator?: string;
  height?: number;
  font_size?: number;
  font_weight?: string;
  width?: string;
  color?: string;
  background?: string;
  padding?: number;
  max_length?: number;
  rotate_seconds?: number;
  tap_action?: ActionConfig;
  double_tap_action?: ActionConfig;
  hold_action?: ActionConfig;
}

export interface LovelaceGridOptions {
  rows?: number | 'auto';
  columns?: number | 'auto';
  min_rows?: number;
  max_rows?: number;
  min_columns?: number;
  max_columns?: number;
}
