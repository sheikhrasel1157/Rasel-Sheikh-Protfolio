import React, { createContext, useContext, useEffect, useState, useMemo } from 'react';
import { Theme, MONKEYTYPE_THEMES, DEFAULT_THEME_ID, getThemeById, applyThemeToDocument } from '../lib/themes';

interface ThemeContextType {
  theme: Theme;
  themeId: string;
  setThemeId: (id: string) => void;
  previewThemeId: string | null;
  setPreviewThemeId: (id: string | null) => void;
  isThemeModalOpen: boolean;
  openThemeModal: () => void;
  closeThemeModal: () => void;
  toggleThemeModal: () => void;
  themes: Theme[];
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const STORAGE_KEY = 'monkeytype_portfolio_theme_v4';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeId, setThemeIdState] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && MONKEYTYPE_THEMES.some((t) => t.id === saved)) {
        return saved;
      }
    } catch {
      // fallback
    }
    return DEFAULT_THEME_ID;
  });

  const [previewThemeId, setPreviewThemeId] = useState<string | null>(null);
  const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);

  // Active theme to display (preview if active, otherwise saved theme)
  const currentTheme = useMemo(() => {
    return getThemeById(previewThemeId || themeId);
  }, [previewThemeId, themeId]);

  // Apply theme to document whenever currentTheme changes
  useEffect(() => {
    applyThemeToDocument(currentTheme);
  }, [currentTheme]);

  const setThemeId = (id: string) => {
    if (MONKEYTYPE_THEMES.some((t) => t.id === id)) {
      setThemeIdState(id);
      setPreviewThemeId(null);
      try {
        localStorage.setItem(STORAGE_KEY, id);
      } catch {
        // ignore
      }
    }
  };

  const openThemeModal = () => setIsThemeModalOpen(true);
  const closeThemeModal = () => {
    setIsThemeModalOpen(false);
    setPreviewThemeId(null);
  };
  const toggleThemeModal = () => {
    setIsThemeModalOpen((prev) => {
      if (prev) setPreviewThemeId(null);
      return !prev;
    });
  };

  // Keyboard shortcut listener: Ctrl+Shift+P or Cmd+Shift+P or Alt+T
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl+Shift+P or Cmd+Shift+P
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'p' || e.key === 'P')) {
        e.preventDefault();
        toggleThemeModal();
        return;
      }
      // Escape closes modal
      if (e.key === 'Escape' && isThemeModalOpen) {
        e.preventDefault();
        closeThemeModal();
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isThemeModalOpen]);

  return (
    <ThemeContext.Provider
      value={{
        theme: currentTheme,
        themeId,
        setThemeId,
        previewThemeId,
        setPreviewThemeId,
        isThemeModalOpen,
        openThemeModal,
        closeThemeModal,
        toggleThemeModal,
        themes: MONKEYTYPE_THEMES,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
