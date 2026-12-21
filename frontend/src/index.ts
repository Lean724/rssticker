import './rssticker-card';
import './rssticker-card-editor';

declare global {
  interface Window {
    customCards?: Array<{
      type: string;
      name: string;
      description: string;
      preview?: boolean;
    }>;
  }
}

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === 'rssticker-card')) {
  window.customCards.push({
    type: 'rssticker-card',
    name: 'RSS Ticker Card',
    description:
      'Displays a scrolling news ticker fed by the RSS Ticker integration (single or MultiTicker mode).',
    preview: false,
  });
}
