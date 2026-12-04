export interface Theme {
  id: string;
  name: string;
  category: 'dark' | 'light';
  bg: string;
  main: string;
  sub: string;
  text: string;
  card: string;
  cardBorder: string;
  cardHover: string;
  accent: string;
  accentSecondary: string;
  border: string;
  navBg: string;
  pillBg: string;
  pillText: string;
  btnBg: string;
  btnHover: string;
  btnText: string;
  isDark: boolean;
}

export const MONKEYTYPE_THEMES: Theme[] = [
  // Curated Dark Themes (High contrast, professional, clear readability)
  {
    id: 'aurora',
    name: 'aurora',
    category: 'dark',
    bg: '#011926',
    main: '#00e980',
    sub: '#76c8d7',
    text: '#e6faf2',
    card: 'rgba(3, 33, 51, 0.85)',
    cardBorder: 'rgba(0, 233, 128, 0.25)',
    cardHover: 'rgba(5, 46, 70, 0.95)',
    accent: '#00e980',
    accentSecondary: '#38bdf8',
    border: 'rgba(56, 189, 248, 0.25)',
    navBg: 'rgba(1, 25, 38, 0.94)',
    pillBg: '#00e980',
    pillText: '#011926',
    btnBg: 'rgba(3, 33, 51, 0.85)',
    btnHover: '#00e980',
    btnText: '#00e980',
    isDark: true,
  },
  {
    id: 'tokyo-night',
    name: 'tokyo night',
    category: 'dark',
    bg: '#1a1b26',
    main: '#7aa2f7',
    sub: '#a9b1d6',
    text: '#c0caf5',
    card: 'rgba(22, 22, 30, 0.85)',
    cardBorder: 'rgba(122, 162, 247, 0.25)',
    cardHover: 'rgba(32, 33, 46, 0.95)',
    accent: '#7aa2f7',
    accentSecondary: '#bb9af7',
    border: 'rgba(65, 72, 104, 0.45)',
    navBg: 'rgba(26, 27, 38, 0.94)',
    pillBg: '#7aa2f7',
    pillText: '#1a1b26',
    btnBg: 'rgba(22, 22, 30, 0.85)',
    btnHover: '#7aa2f7',
    btnText: '#7aa2f7',
    isDark: true,
  },
  {
    id: 'one-dark',
    name: 'one dark',
    category: 'dark',
    bg: '#282c34',
    main: '#61afef',
    sub: '#abb2bf',
    text: '#d7dae0',
    card: 'rgba(33, 37, 43, 0.85)',
    cardBorder: 'rgba(97, 175, 239, 0.25)',
    cardHover: 'rgba(44, 49, 58, 0.95)',
    accent: '#61afef',
    accentSecondary: '#98c379',
    border: 'rgba(92, 99, 112, 0.45)',
    navBg: 'rgba(40, 44, 52, 0.94)',
    pillBg: '#61afef',
    pillText: '#282c34',
    btnBg: 'rgba(33, 37, 43, 0.85)',
    btnHover: '#61afef',
    btnText: '#61afef',
    isDark: true,
  },
  {
    id: 'dracula',
    name: 'dracula',
    category: 'dark',
    bg: '#282a36',
    main: '#50fa7b',
    sub: '#bd93f9',
    text: '#f8f8f2',
    card: 'rgba(33, 34, 44, 0.85)',
    cardBorder: 'rgba(80, 250, 123, 0.25)',
    cardHover: 'rgba(45, 47, 61, 0.95)',
    accent: '#50fa7b',
    accentSecondary: '#bd93f9',
    border: 'rgba(98, 114, 164, 0.45)',
    navBg: 'rgba(40, 42, 54, 0.94)',
    pillBg: '#50fa7b',
    pillText: '#282a36',
    btnBg: 'rgba(33, 34, 44, 0.85)',
    btnHover: '#50fa7b',
    btnText: '#50fa7b',
    isDark: true,
  },
  {
    id: 'nord',
    name: 'nord',
    category: 'dark',
    bg: '#2e3440',
    main: '#88c0d0',
    sub: '#d8dee9',
    text: '#eceff4',
    card: 'rgba(36, 41, 51, 0.85)',
    cardBorder: 'rgba(136, 192, 208, 0.28)',
    cardHover: 'rgba(46, 52, 64, 0.95)',
    accent: '#88c0d0',
    accentSecondary: '#81a1c1',
    border: 'rgba(76, 86, 106, 0.45)',
    navBg: 'rgba(46, 52, 64, 0.94)',
    pillBg: '#88c0d0',
    pillText: '#2e3440',
    btnBg: 'rgba(36, 41, 51, 0.85)',
    btnHover: '#88c0d0',
    btnText: '#88c0d0',
    isDark: true,
  },
  {
    id: 'catppuccin',
    name: 'catppuccin mocha',
    category: 'dark',
    bg: '#1e1e2e',
    main: '#cdd6f4',
    sub: '#89b4fa',
    text: '#cdd6f4',
    card: 'rgba(24, 24, 37, 0.85)',
    cardBorder: 'rgba(137, 180, 250, 0.25)',
    cardHover: 'rgba(34, 34, 52, 0.95)',
    accent: '#89b4fa',
    accentSecondary: '#f5c2e7',
    border: 'rgba(88, 91, 112, 0.45)',
    navBg: 'rgba(30, 30, 46, 0.94)',
    pillBg: '#89b4fa',
    pillText: '#1e1e2e',
    btnBg: 'rgba(24, 24, 37, 0.85)',
    btnHover: '#89b4fa',
    btnText: '#89b4fa',
    isDark: true,
  },

  // All Light Themes (High contrast, elegant, crisp)
  {
    id: 'ivory-olive',
    name: 'ivory & olive',
    category: 'light',
    bg: '#F5F3E8',
    main: '#253016',
    sub: '#4a5c36',
    text: '#253016',
    card: 'rgba(234, 231, 210, 0.85)',
    cardBorder: 'rgba(37, 48, 22, 0.16)',
    cardHover: 'rgba(224, 220, 198, 0.95)',
    accent: '#3f5823', // Deep high-contrast forest olive (replaces low-contrast neon yellow)
    accentSecondary: '#2DD4BF',
    border: 'rgba(37, 48, 22, 0.16)',
    navBg: 'rgba(245, 243, 232, 0.92)',
    pillBg: '#3f5823',
    pillText: '#ffffff',
    btnBg: 'rgba(245, 243, 232, 0.85)',
    btnHover: '#3f5823',
    btnText: '#ffffff',
    isDark: false,
  },
  {
    id: '9009',
    name: '9009',
    category: 'light',
    bg: '#eeebe2',
    main: '#080909',
    sub: '#555242',
    text: '#1a1b1c',
    card: 'rgba(242, 239, 232, 0.92)',
    cardBorder: 'rgba(153, 148, 124, 0.35)',
    cardHover: 'rgba(235, 232, 224, 0.98)',
    accent: '#47633b',
    accentSecondary: '#c05a46',
    border: 'rgba(153, 148, 124, 0.28)',
    navBg: 'rgba(238, 235, 226, 0.94)',
    pillBg: '#47633b',
    pillText: '#ffffff',
    btnBg: 'rgba(242, 239, 232, 0.92)',
    btnHover: '#47633b',
    btnText: '#ffffff',
    isDark: false,
  },
  {
    id: 'paper',
    name: 'paper',
    category: 'light',
    bg: '#f6f5f1',
    main: '#111827',
    sub: '#4b5563',
    text: '#1f2937',
    card: 'rgba(255, 255, 255, 0.88)',
    cardBorder: 'rgba(0, 0, 0, 0.12)',
    cardHover: 'rgba(255, 255, 255, 0.98)',
    accent: '#0284c7',
    accentSecondary: '#475569',
    border: 'rgba(0, 0, 0, 0.10)',
    navBg: 'rgba(246, 245, 241, 0.94)',
    pillBg: '#0284c7',
    pillText: '#ffffff',
    btnBg: 'rgba(255, 255, 255, 0.9)',
    btnHover: '#0284c7',
    btnText: '#ffffff',
    isDark: false,
  },
  {
    id: 'beach',
    name: 'beach',
    category: 'light',
    bg: '#ffeead',
    main: '#1e3a2b',
    sub: '#8a3b36',
    text: '#1c2321',
    card: 'rgba(245, 228, 154, 0.85)',
    cardBorder: 'rgba(138, 59, 54, 0.3)',
    cardHover: 'rgba(238, 220, 142, 0.95)',
    accent: '#c85a3c',
    accentSecondary: '#2a9d8f',
    border: 'rgba(138, 59, 54, 0.25)',
    navBg: 'rgba(255, 238, 173, 0.95)',
    pillBg: '#c85a3c',
    pillText: '#ffffff',
    btnBg: 'rgba(245, 228, 154, 0.85)',
    btnHover: '#c85a3c',
    btnText: '#ffffff',
    isDark: false,
  },
  {
    id: 'blueberry-light',
    name: 'blueberry light',
    category: 'light',
    bg: '#dae0f5',
    main: '#162766',
    sub: '#35488e',
    text: '#121a36',
    card: 'rgba(202, 206, 222, 0.85)',
    cardBorder: 'rgba(22, 39, 102, 0.3)',
    cardHover: 'rgba(190, 195, 214, 0.95)',
    accent: '#1e3a8a',
    accentSecondary: '#4f68d6',
    border: 'rgba(53, 72, 142, 0.35)',
    navBg: 'rgba(218, 224, 245, 0.94)',
    pillBg: '#1e3a8a',
    pillText: '#ffffff',
    btnBg: 'rgba(202, 206, 222, 0.85)',
    btnHover: '#1e3a8a',
    btnText: '#ffffff',
    isDark: false,
  },
];

export const DEFAULT_THEME_ID = 'paper';

export function getThemeById(id: string): Theme {
  return MONKEYTYPE_THEMES.find((t) => t.id === id) || MONKEYTYPE_THEMES[0];
}

export function applyThemeToDocument(theme: Theme) {
  const root = document.documentElement;
  root.style.setProperty('--theme-bg', theme.bg);
  root.style.setProperty('--theme-main', theme.main);
  root.style.setProperty('--theme-sub', theme.sub);
  root.style.setProperty('--theme-text', theme.text);
  root.style.setProperty('--theme-card-bg', theme.card);
  root.style.setProperty('--theme-card-border', theme.cardBorder);
  root.style.setProperty('--theme-card-hover', theme.cardHover);
  root.style.setProperty('--theme-accent', theme.accent);
  root.style.setProperty('--theme-accent-secondary', theme.accentSecondary);
  root.style.setProperty('--theme-border', theme.border);
  root.style.setProperty('--theme-nav-bg', theme.navBg);
  root.style.setProperty('--theme-pill-bg', theme.pillBg);
  root.style.setProperty('--theme-pill-text', theme.pillText);
  root.style.setProperty('--theme-btn-bg', theme.btnBg);
  root.style.setProperty('--theme-btn-hover', theme.btnHover);
  root.style.setProperty('--theme-btn-text', theme.btnText);
  root.style.setProperty('--is-dark', theme.isDark ? '1' : '0');

  // Also toggle dark class for Tailwind if needed
  if (theme.isDark) {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
}
