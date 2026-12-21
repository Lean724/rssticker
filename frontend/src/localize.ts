export const SUPPORTED_LANGUAGES = [
  'en',
  'es',
  'zh-Hans',
  'de',
  'it',
  'fr',
  'pt',
  'ru',
  'pl',
  'nl',
] as const;

export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

export interface TranslationSchema {
  card: {
    configure_ticker: string;
    entity_not_found: string;
    no_items: string;
  };
  editor: {
    ticker: string;
    tickers: string;
    mode: string;
    mode_single: string;
    mode_multi: string;
    speed: string;
    direction: string;
    direction_left: string;
    direction_right: string;
    rotate_seconds: string;
    separator: string;
    height: string;
    font_size: string;
    font_weight: string;
    padding: string;
    max_length: string;
    color: string;
    background: string;
    pause_on_hover: string;
    open_links: string;
    show_title: string;
    show_source: string;
    show_category: string;
    show_description: string;
    show_date: string;
    show_time: string;
    tap_action: string;
    double_tap_action: string;
    hold_action: string;
  };
}

export const TRANSLATIONS: Record<SupportedLanguage, TranslationSchema> = {
  en: {
    card: {
      configure_ticker: 'Configure a valid ticker entity',
      entity_not_found: 'Entity not found',
      no_items: 'No news items available',
    },
    editor: {
      ticker: 'Ticker entity',
      tickers: 'Ticker entities (MultiTicker)',
      mode: 'Mode',
      mode_single: 'Single ticker',
      mode_multi: 'MultiTicker (rotating)',
      speed: 'Scroll speed',
      direction: 'Direction',
      direction_left: 'Left',
      direction_right: 'Right',
      rotate_seconds: 'Rotation interval (seconds)',
      separator: 'Separator',
      height: 'Height (px)',
      font_size: 'Font size (px)',
      font_weight: 'Font weight',
      padding: 'Horizontal padding (px)',
      max_length: 'Max title length (0 = unlimited)',
      color: 'Text color',
      background: 'Background color',
      pause_on_hover: 'Pause on hover',
      open_links: 'Open links on click',
      show_title: 'Show fixed title',
      show_source: 'Show source',
      show_category: 'Show category',
      show_description: 'Show description',
      show_date: 'Show date',
      show_time: 'Show time',
      tap_action: 'Tap action',
      double_tap_action: 'Double tap action',
      hold_action: 'Hold action',
    },
  },
  es: {
    card: {
      configure_ticker: 'Configura una entidad de ticker válida',
      entity_not_found: 'Entidad no encontrada',
      no_items: 'Sin noticias disponibles',
    },
    editor: {
      ticker: 'Entidad del ticker',
      tickers: 'Entidades de ticker (MultiTicker)',
      mode: 'Modo',
      mode_single: 'Ticker individual',
      mode_multi: 'MultiTicker (rotativo)',
      speed: 'Velocidad de desplazamiento',
      direction: 'Dirección',
      direction_left: 'Izquierda',
      direction_right: 'Derecha',
      rotate_seconds: 'Intervalo de rotación (segundos)',
      separator: 'Separador',
      height: 'Alto (px)',
      font_size: 'Tamaño de fuente (px)',
      font_weight: 'Grosor de fuente',
      padding: 'Relleno horizontal (px)',
      max_length: 'Longitud máxima del título (0 = sin límite)',
      color: 'Color de texto',
      background: 'Color de fondo',
      pause_on_hover: 'Pausar al pasar el cursor',
      open_links: 'Abrir enlaces al hacer clic',
      show_title: 'Mostrar título fijo',
      show_source: 'Mostrar fuente',
      show_category: 'Mostrar categoría',
      show_description: 'Mostrar descripción',
      show_date: 'Mostrar fecha',
      show_time: 'Mostrar hora',
      tap_action: 'Acción al tocar',
      double_tap_action: 'Acción al doble toque',
      hold_action: 'Acción al mantener pulsado',
    },
  },
  'zh-Hans': {
    card: {
      configure_ticker: '请配置有效的滚动条实体',
      entity_not_found: '未找到实体',
      no_items: '暂无可用新闻',
    },
    editor: {
      ticker: '滚动条实体',
      tickers: '滚动条实体列表 (MultiTicker)',
      mode: '模式',
      mode_single: '单个滚动条',
      mode_multi: '多滚动条轮播',
      speed: '滚动速度',
      direction: '方向',
      direction_left: '向左',
      direction_right: '向右',
      rotate_seconds: '轮播间隔（秒）',
      separator: '分隔符',
      height: '高度 (px)',
      font_size: '字体大小 (px)',
      font_weight: '字重',
      padding: '水平内边距 (px)',
      max_length: '最大标题长度（0 = 不限）',
      color: '文字颜色',
      background: '背景颜色',
      pause_on_hover: '悬停暂停',
      open_links: '点击打开链接',
      show_title: '显示固定标题',
      show_source: '显示来源',
      show_category: '显示分类',
      show_description: '显示描述',
      show_date: '显示日期',
      show_time: '显示时间',
      tap_action: '点击操作',
      double_tap_action: '双击操作',
      hold_action: '长按操作',
    },
  },
  de: {
    card: {
      configure_ticker: 'Gültige Ticker-Entität konfigurieren',
      entity_not_found: 'Entität nicht gefunden',
      no_items: 'Keine Nachrichten verfügbar',
    },
    editor: {
      ticker: 'Ticker-Entität',
      tickers: 'Ticker-Entitäten (MultiTicker)',
      mode: 'Modus',
      mode_single: 'Einzelner Ticker',
      mode_multi: 'MultiTicker (rotierend)',
      speed: 'Laufgeschwindigkeit',
      direction: 'Richtung',
      direction_left: 'Links',
      direction_right: 'Rechts',
      rotate_seconds: 'Wechselintervall (Sekunden)',
      separator: 'Trennzeichen',
      height: 'Höhe (px)',
      font_size: 'Schriftgröße (px)',
      font_weight: 'Schriftstärke',
      padding: 'Horizontaler Abstand (px)',
      max_length: 'Max. Titellänge (0 = unbegrenzt)',
      color: 'Textfarbe',
      background: 'Hintergrundfarbe',
      pause_on_hover: 'Bei Hover pausieren',
      open_links: 'Links beim Klicken öffnen',
      show_title: 'Festen Titel anzeigen',
      show_source: 'Quelle anzeigen',
      show_category: 'Kategorie anzeigen',
      show_description: 'Beschreibung anzeigen',
      show_date: 'Datum anzeigen',
      show_time: 'Uhrzeit anzeigen',
      tap_action: 'Tipp-Aktion',
      double_tap_action: 'Doppeltipp-Aktion',
      hold_action: 'Gedrückthalten-Aktion',
    },
  },
  it: {
    card: {
      configure_ticker: 'Configura un’entità ticker valida',
      entity_not_found: 'Entità non trovata',
      no_items: 'Nessuna notizia disponibile',
    },
    editor: {
      ticker: 'Entità ticker',
      tickers: 'Entità ticker (MultiTicker)',
      mode: 'Modalità',
      mode_single: 'Ticker singolo',
      mode_multi: 'MultiTicker (a rotazione)',
      speed: 'Velocità di scorrimento',
      direction: 'Direzione',
      direction_left: 'Sinistra',
      direction_right: 'Destra',
      rotate_seconds: 'Intervallo rotazione (secondi)',
      separator: 'Separatore',
      height: 'Altezza (px)',
      font_size: 'Dimensione testo (px)',
      font_weight: 'Peso carattere',
      padding: 'Spaziatura orizzontale (px)',
      max_length: 'Lunghezza max titolo (0 = illimitata)',
      color: 'Colore testo',
      background: 'Colore sfondo',
      pause_on_hover: 'Pausa al passaggio del mouse',
      open_links: 'Apri link al clic',
      show_title: 'Mostra titolo fisso',
      show_source: 'Mostra fonte',
      show_category: 'Mostra categoria',
      show_description: 'Mostra descrizione',
      show_date: 'Mostra data',
      show_time: 'Mostra ora',
      tap_action: 'Azione tocco',
      double_tap_action: 'Azione doppio tocco',
      hold_action: 'Azione pressione prolungata',
    },
  },
  fr: {
    card: {
      configure_ticker: 'Configurez une entité ticker valide',
      entity_not_found: 'Entité introuvable',
      no_items: 'Aucune actualité disponible',
    },
    editor: {
      ticker: 'Entité ticker',
      tickers: 'Entités ticker (MultiTicker)',
      mode: 'Mode',
      mode_single: 'Ticker unique',
      mode_multi: 'MultiTicker (rotatif)',
      speed: 'Vitesse de défilement',
      direction: 'Direction',
      direction_left: 'Gauche',
      direction_right: 'Droite',
      rotate_seconds: 'Intervalle de rotation (secondes)',
      separator: 'Séparateur',
      height: 'Hauteur (px)',
      font_size: 'Taille de police (px)',
      font_weight: 'Graisse de police',
      padding: 'Marge interne horizontale (px)',
      max_length: 'Longueur max du titre (0 = illimitée)',
      color: 'Couleur du texte',
      background: 'Couleur de fond',
      pause_on_hover: 'Pause au survol',
      open_links: 'Ouvrir les liens au clic',
      show_title: 'Afficher le titre fixe',
      show_source: 'Afficher la source',
      show_category: 'Afficher la catégorie',
      show_description: 'Afficher la description',
      show_date: 'Afficher la date',
      show_time: "Afficher l'heure",
      tap_action: 'Action appui',
      double_tap_action: 'Action double appui',
      hold_action: 'Action appui long',
    },
  },
  pt: {
    card: {
      configure_ticker: 'Configure uma entidade ticker válida',
      entity_not_found: 'Entidade não encontrada',
      no_items: 'Sem notícias disponíveis',
    },
    editor: {
      ticker: 'Entidade do ticker',
      tickers: 'Entidades de ticker (MultiTicker)',
      mode: 'Modo',
      mode_single: 'Ticker único',
      mode_multi: 'MultiTicker (rotativo)',
      speed: 'Velocidade de rolagem',
      direction: 'Direção',
      direction_left: 'Esquerda',
      direction_right: 'Direita',
      rotate_seconds: 'Intervalo de rotação (segundos)',
      separator: 'Separador',
      height: 'Altura (px)',
      font_size: 'Tamanho da fonte (px)',
      font_weight: 'Peso da fonte',
      padding: 'Espaçamento horizontal (px)',
      max_length: 'Comprimento máx. do título (0 = ilimitado)',
      color: 'Cor do texto',
      background: 'Cor de fundo',
      pause_on_hover: 'Pausar ao passar o cursor',
      open_links: 'Abrir links ao clicar',
      show_title: 'Mostrar título fixo',
      show_source: 'Mostrar fonte',
      show_category: 'Mostrar categoria',
      show_description: 'Mostrar descrição',
      show_date: 'Mostrar data',
      show_time: 'Mostrar hora',
      tap_action: 'Ação de toque',
      double_tap_action: 'Ação de toque duplo',
      hold_action: 'Ação ao manter pressionado',
    },
  },
  ru: {
    card: {
      configure_ticker: 'Укажите корректную сущность тикера',
      entity_not_found: 'Сущность не найдена',
      no_items: 'Нет доступных новостей',
    },
    editor: {
      ticker: 'Сущность тикера',
      tickers: 'Сущности тикера (MultiTicker)',
      mode: 'Режим',
      mode_single: 'Один тикер',
      mode_multi: 'MultiTicker (по очереди)',
      speed: 'Скорость прокрутки',
      direction: 'Направление',
      direction_left: 'Влево',
      direction_right: 'Вправо',
      rotate_seconds: 'Интервал смены (сек.)',
      separator: 'Разделитель',
      height: 'Высота (px)',
      font_size: 'Размер шрифта (px)',
      font_weight: 'Насыщенность шрифта',
      padding: 'Горизонтальный отступ (px)',
      max_length: 'Макс. длина заголовка (0 = без ограничений)',
      color: 'Цвет текста',
      background: 'Цвет фона',
      pause_on_hover: 'Пауза при наведении',
      open_links: 'Открывать ссылки по клику',
      show_title: 'Показать фиксированный заголовок',
      show_source: 'Показать источник',
      show_category: 'Показать категорию',
      show_description: 'Показать описание',
      show_date: 'Показать дату',
      show_time: 'Показать время',
      tap_action: 'Действие нажатия',
      double_tap_action: 'Действие двойного нажатия',
      hold_action: 'Действие удержания',
    },
  },
  pl: {
    card: {
      configure_ticker: 'Skonfiguruj poprawną encję paska',
      entity_not_found: 'Nie znaleziono encji',
      no_items: 'Brak dostępnych wiadomości',
    },
    editor: {
      ticker: 'Encja paska',
      tickers: 'Encje paska (MultiTicker)',
      mode: 'Tryb',
      mode_single: 'Pojedynczy pasek',
      mode_multi: 'MultiTicker (rotacyjny)',
      speed: 'Prędkość przewijania',
      direction: 'Kierunek',
      direction_left: 'W lewo',
      direction_right: 'W prawo',
      rotate_seconds: 'Interwał zmiany (sekundy)',
      separator: 'Separator',
      height: 'Wysokość (px)',
      font_size: 'Rozmiar czcionki (px)',
      font_weight: 'Grubość czcionki',
      padding: 'Odstęp poziomy (px)',
      max_length: 'Maks. długość tytułu (0 = bez limitu)',
      color: 'Kolor tekstu',
      background: 'Kolor tła',
      pause_on_hover: 'Wstrzymaj po najechaniu',
      open_links: 'Otwieraj linki po kliknięciu',
      show_title: 'Pokaż stały tytuł',
      show_source: 'Pokaż źródło',
      show_category: 'Pokaż kategorię',
      show_description: 'Pokaż opis',
      show_date: 'Pokaż datę',
      show_time: 'Pokaż godzinę',
      tap_action: 'Akcja dotknięcia',
      double_tap_action: 'Akcja podwójnego dotknięcia',
      hold_action: 'Akcja przytrzymania',
    },
  },
  nl: {
    card: {
      configure_ticker: 'Configureer een geldige ticker-entiteit',
      entity_not_found: 'Entiteit niet gevonden',
      no_items: 'Geen nieuwsberichten beschikbaar',
    },
    editor: {
      ticker: 'Ticker-entiteit',
      tickers: 'Ticker-entiteiten (MultiTicker)',
      mode: 'Modus',
      mode_single: 'Enkele ticker',
      mode_multi: 'MultiTicker (roterend)',
      speed: 'Scrollsnelheid',
      direction: 'Richting',
      direction_left: 'Links',
      direction_right: 'Rechts',
      rotate_seconds: 'Rotatie-interval (seconden)',
      separator: 'Scheidingsteken',
      height: 'Hoogte (px)',
      font_size: 'Lettergrootte (px)',
      font_weight: 'Letterdikte',
      padding: 'Horizontale opvulling (px)',
      max_length: 'Max. titellengte (0 = onbeperkt)',
      color: 'Tekstkleur',
      background: 'Achtergrondkleur',
      pause_on_hover: 'Pauzeren bij aanwijzen',
      open_links: 'Links openen bij klik',
      show_title: 'Vaste titel tonen',
      show_source: 'Bron tonen',
      show_category: 'Categorie tonen',
      show_description: 'Beschrijving tonen',
      show_date: 'Datum tonen',
      show_time: 'Tijd tonen',
      tap_action: 'Tik-actie',
      double_tap_action: 'Dubbeltik-actie',
      hold_action: 'Ingedrukt houden-actie',
    },
  },
};

export function resolveLanguage(hassLang?: string): SupportedLanguage {
  if (!hassLang) return 'en';
  const normalized = hassLang.trim().replace(/_/g, '-').toLowerCase();
  if (
    normalized === 'zh-hans' ||
    normalized === 'zh-cn' ||
    normalized === 'zh-sg' ||
    normalized === 'zh'
  ) {
    return 'zh-Hans';
  }
  const direct = SUPPORTED_LANGUAGES.find((l) => l.toLowerCase() === normalized);
  if (direct) return direct;
  const base = normalized.split('-')[0];
  return SUPPORTED_LANGUAGES.find((l) => l.toLowerCase() === base) ?? 'en';
}

export function toIntlLocale(lang: SupportedLanguage): string {
  return lang === 'zh-Hans' ? 'zh-CN' : lang;
}

export function localize(key: string, hassLang?: string): string {
  const lang = resolveLanguage(hassLang);
  const parts = key.split('.');
  let cur: unknown = TRANSLATIONS[lang];
  for (const p of parts) {
    if (cur && typeof cur === 'object' && p in cur) {
      cur = (cur as Record<string, unknown>)[p];
    } else {
      cur = undefined;
      break;
    }
  }
  if (typeof cur === 'string') return cur;
  let fallback: unknown = TRANSLATIONS.en;
  for (const p of parts) {
    if (fallback && typeof fallback === 'object' && p in fallback) {
      fallback = (fallback as Record<string, unknown>)[p];
    } else {
      return key;
    }
  }
  return typeof fallback === 'string' ? fallback : key;
}
