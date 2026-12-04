import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Check, X, Palette, Sparkles, RotateCcw } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { Theme } from '../lib/themes';

export default function ThemeModal() {
  const {
    isThemeModalOpen,
    closeThemeModal,
    themes,
    themeId,
    setThemeId,
    previewThemeId,
    setPreviewThemeId,
  } = useTheme();

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'dark' | 'light'>('all');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const selectedItemRef = useRef<HTMLButtonElement>(null);

  // Filter themes based on search & category
  const filteredThemes = useMemo(() => {
    return themes.filter((t) => {
      const matchesSearch = t.name.toLowerCase().includes(search.toLowerCase());
      const matchesFilter = filter === 'all' || t.category === filter;
      return matchesSearch && matchesFilter;
    });
  }, [themes, search, filter]);

  // Reset selected index when search/filter changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [search, filter]);

  // Focus search input when modal opens
  useEffect(() => {
    if (isThemeModalOpen) {
      setSearch('');
      setFilter('all');
      setTimeout(() => {
        inputRef.current?.focus();
        // find current theme index
        const currIndex = filteredThemes.findIndex((t) => t.id === themeId);
        if (currIndex >= 0) setSelectedIndex(currIndex);
      }, 50);
    }
  }, [isThemeModalOpen, themeId]);

  // Scroll active item into view
  useEffect(() => {
    if (selectedItemRef.current) {
      selectedItemRef.current.scrollIntoView({
        block: 'nearest',
        behavior: 'smooth',
      });
    }
  }, [selectedIndex]);

  // Keyboard navigation within the modal
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => {
        const next = prev < filteredThemes.length - 1 ? prev + 1 : 0;
        if (filteredThemes[next]) {
          setPreviewThemeId(filteredThemes[next].id);
        }
        return next;
      });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => {
        const next = prev > 0 ? prev - 1 : filteredThemes.length - 1;
        if (filteredThemes[next]) {
          setPreviewThemeId(filteredThemes[next].id);
        }
        return next;
      });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const chosen = filteredThemes[selectedIndex];
      if (chosen) {
        setThemeId(chosen.id);
        closeThemeModal();
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeThemeModal();
    }
  };

  const handleSelect = (t: Theme) => {
    setThemeId(t.id);
    closeThemeModal();
  };

  if (!isThemeModalOpen) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-label="Theme selector"
      >
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={closeThemeModal}
          className="fixed inset-0 bg-black/65 backdrop-blur-md"
        />

        {/* Modal Window: Styled directly inspired by Monkeytype */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 14 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border border-[var(--theme-border)] shadow-2xl flex flex-col max-h-[85vh]"
          style={{
            backgroundColor: 'var(--theme-bg)',
            color: 'var(--theme-text)',
            boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.6), 0 0 40px -5px var(--theme-card-border)',
          }}
          onKeyDown={handleKeyDown}
        >
          {/* Header search bar */}
          <div className="p-4 sm:p-5 border-b border-[var(--theme-border)]">
            <div className="relative flex items-center">
              <Search
                className="absolute left-3.5 h-5 w-5 pointer-events-none"
                style={{ color: 'var(--theme-sub)' }}
              />
              <input
                ref={inputRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Theme..."
                className="w-full rounded-2xl py-3 pl-11 pr-10 text-base sm:text-lg font-medium outline-hidden transition-all"
                style={{
                  backgroundColor: 'var(--theme-card-bg)',
                  color: 'var(--theme-text)',
                  border: '1px solid var(--theme-card-border)',
                }}
              />
              {search ? (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="absolute right-3.5 p-1 rounded-full hover:opacity-80"
                  style={{ color: 'var(--theme-sub)' }}
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : null}
            </div>

            {/* Filter tags & quick stats */}
            <div className="flex items-center justify-between mt-3 px-1 text-xs sm:text-sm">
              <div className="flex items-center gap-1.5">
                {(['all', 'dark', 'light'] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className="capitalize px-3 py-1 rounded-full font-semibold transition-all text-xs"
                    style={{
                      backgroundColor:
                        filter === cat
                          ? 'var(--theme-accent)'
                          : 'var(--theme-card-bg)',
                      color:
                        filter === cat
                          ? 'var(--theme-pill-text)'
                          : 'var(--theme-sub)',
                      border: '1px solid var(--theme-card-border)',
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2" style={{ color: 'var(--theme-sub)' }}>
                <span className="font-mono text-xs">
                  {filteredThemes.length} {filteredThemes.length === 1 ? 'theme' : 'themes'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setThemeId('aurora');
                  }}
                  title="Reset to default theme (aurora)"
                  className="flex items-center gap-1 text-xs hover:underline ml-2"
                  style={{ color: 'var(--theme-accent)' }}
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset</span>
                </button>
              </div>
            </div>
          </div>

          {/* Theme item list */}
          <div
            ref={listRef}
            className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-1.5 max-h-[52vh] focus:outline-hidden"
            tabIndex={-1}
          >
            {filteredThemes.length === 0 ? (
              <div className="py-12 text-center" style={{ color: 'var(--theme-sub)' }}>
                <Palette className="h-10 w-10 mx-auto mb-2 opacity-40" />
                <p className="text-base font-semibold">No themes found matching "{search}"</p>
                <p className="text-xs mt-1 opacity-70">Try searching for "aurora", "dracula", "nord", "paper"...</p>
              </div>
            ) : (
              filteredThemes.map((t, idx) => {
                const isSelected = t.id === themeId;
                const isFocused = idx === selectedIndex;

                return (
                  <button
                    key={t.id}
                    ref={isFocused ? selectedItemRef : null}
                    onClick={() => handleSelect(t)}
                    onMouseEnter={() => {
                      setSelectedIndex(idx);
                      setPreviewThemeId(t.id);
                    }}
                    onMouseLeave={() => {
                      setPreviewThemeId(null);
                    }}
                    className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-left transition-all group font-mono text-sm sm:text-base cursor-pointer ${
                      isSelected
                        ? 'font-bold shadow-md'
                        : isFocused
                        ? 'font-semibold'
                        : ''
                    }`}
                    style={
                      isSelected
                        ? {
                            backgroundColor: 'var(--theme-accent)',
                            color: 'var(--theme-pill-text)',
                          }
                        : isFocused
                        ? {
                            backgroundColor: 'var(--theme-card-hover)',
                            color: 'var(--theme-main)',
                            border: '1px solid var(--theme-card-border)',
                          }
                        : {
                            backgroundColor: 'transparent',
                            color: 'var(--theme-text)',
                            opacity: 0.88,
                          }
                    }
                  >
                    {/* Left side: checkmark icon & theme name */}
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-5 flex items-center justify-center shrink-0">
                        {isSelected ? (
                          <Check className="h-4 w-4 stroke-[3]" style={{ color: 'var(--theme-pill-text)' }} />
                        ) : isFocused ? (
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: 'var(--theme-accent)' }}
                          />
                        ) : null}
                      </div>
                      <span className="truncate tracking-wide lowercase font-bold">
                        {t.name}
                      </span>
                    </div>

                    {/* Right side: 3-dot capsule pill preview (exact replica of Monkeytype screenshot!) */}
                    <div
                      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full shrink-0 shadow-xs"
                      style={{
                        backgroundColor: isSelected
                          ? '#011926'
                          : 'var(--theme-card-bg)',
                        border: isSelected
                          ? '1px solid rgba(0,0,0,0.2)'
                          : '1px solid var(--theme-card-border)',
                      }}
                      title={`${t.name}: bg ${t.bg}, main ${t.main}, sub ${t.sub}`}
                    >
                      {/* Dot 1: Background color */}
                      <span
                        className="h-3 w-3 rounded-full border border-black/20"
                        style={{ backgroundColor: t.bg }}
                      />
                      {/* Dot 2: Main accent color */}
                      <span
                        className="h-3 w-3 rounded-full border border-black/20"
                        style={{ backgroundColor: t.main }}
                      />
                      {/* Dot 3: Sub / secondary color */}
                      <span
                        className="h-3 w-3 rounded-full border border-black/20"
                        style={{ backgroundColor: t.sub }}
                      />
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Footer command line keyboard hint (exact replica of screenshot: "escape or ctrl + shift + p - command line") */}
          <div
            className="p-3 sm:p-4 border-t border-[var(--theme-border)] flex flex-wrap items-center justify-between gap-2 text-xs font-mono"
            style={{
              backgroundColor: 'var(--theme-card-bg)',
              color: 'var(--theme-sub)',
            }}
          >
            <div className="flex items-center gap-1.5 flex-wrap">
              <span
                className="px-2 py-0.5 rounded-md font-semibold text-[11px]"
                style={{
                  backgroundColor: 'var(--theme-bg)',
                  border: '1px solid var(--theme-card-border)',
                }}
              >
                escape
              </span>
              <span>or</span>
              <span
                className="px-2 py-0.5 rounded-md font-semibold text-[11px]"
                style={{
                  backgroundColor: 'var(--theme-bg)',
                  border: '1px solid var(--theme-card-border)',
                }}
              >
                ctrl + shift + p
              </span>
              <span>- command line</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="opacity-75">preview:</span>
              <span
                className="font-bold underline"
                style={{ color: 'var(--theme-accent)' }}
              >
                {previewThemeId || themeId}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
