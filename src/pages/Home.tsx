import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { useTable } from '../hooks/useTable';
import { Async } from '../components/States';
import Reveal from '../components/Reveal';
import LiquidCard from '../components/LiquidCard';
import LiquidButton from '../components/LiquidButton';
import TechnicalSkillsSection from '../components/TechnicalSkillsSection';
import Projects from '../components/Projects';
import { useTheme } from '../context/ThemeContext';
import {
  Palette,
  X,
  ArrowUpRight,
  Filter,
  Sparkles,
  BookOpen,
  FolderGit2,
  Home as HomeIcon,
  User,
  FlaskConical,
  Folder,
  Star,
  Award,
  GraduationCap,
  Mail,
  Sun,
  Moon,
  ArrowDownToLine,
  Menu,
} from 'lucide-react';

const ease = [0.16, 1, 0.3, 1] as const;
const NAV = ['Home', 'About', 'Research', 'Projects', 'Skills', 'Certificates', 'Education', 'Contact'];

interface SecProps {
  id: string;
  n: number;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

const Sec = ({ id, n, title, subtitle, children }: SecProps) => (
  <section id={id} className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 xl:px-20 py-20 lg:py-28">
    <Reveal>
      {/* Refined Section Index Kicker */}
      <div className="flex items-center gap-3 select-none">
        <span className="relative flex h-2.5 w-2.5">
          <span
            className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
            style={{ backgroundColor: 'var(--theme-accent)' }}
          />
          <span
            className="relative inline-flex rounded-full h-2.5 w-2.5 shadow-sm"
            style={{ backgroundColor: 'var(--theme-accent)' }}
          />
        </span>
        <span
          className="font-mono text-xs sm:text-sm font-black tracking-[0.24em] uppercase"
          style={{ color: 'var(--theme-accent)' }}
        >
          // 0{n} &middot; SECTION
        </span>
      </div>

      {/* Large, Stylish, High-Contrast Section Title */}
      <h2
        className="mt-3.5 sm:mt-4 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] transition-colors"
        style={{ color: 'var(--theme-main)' }}
      >
        {title}
      </h2>

      {/* Prominent, Highly-Readable Subtitle */}
      {subtitle && (
        <p
          className="mt-3.5 sm:mt-4 max-w-3xl text-lg sm:text-xl lg:text-2xl font-medium leading-relaxed opacity-85 transition-colors"
          style={{ color: 'var(--theme-sub)' }}
        >
          {subtitle}
        </p>
      )}

      {/* Sleek Glowing Accent Divider */}
      <div className="mt-7 sm:mt-8 mb-12 sm:mb-16 flex items-center gap-3">
        <div
          className="h-[3px] w-20 sm:w-28 rounded-full"
          style={{
            background: `linear-gradient(90deg, var(--theme-accent) 0%, rgba(56, 189, 248, 0.4) 70%, transparent 100%)`,
            boxShadow: `0 0 12px var(--theme-accent)`,
          }}
        />
        <div
          className="h-px flex-1"
          style={{
            backgroundColor: 'var(--theme-border)',
            opacity: 0.65,
          }}
        />
      </div>
    </Reveal>
    {children}
  </section>
);

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: HomeIcon },
  { id: 'about', label: 'About', icon: User },
  { id: 'research', label: 'Research', icon: FlaskConical },
  { id: 'projects', label: 'Projects', icon: Folder },
  { id: 'skills', label: 'Skills', icon: Star },
  { id: 'certificates', label: 'Certificates', icon: Award },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'contact', label: 'Contact', icon: Mail },
];

function Nav() {
  const [active, setActive] = useState('Home');
  const [open, setOpen] = useState(false);
  const { theme, setThemeId, openThemeModal } = useTheme();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((x) => {
          if (x.isIntersecting) {
            const found = NAV_ITEMS.find((item) => item.id === x.target.id);
            if (found) setActive(found.label);
          }
        });
      },
      { rootMargin: '-30% 0px -40% 0px' }
    );

    NAV_ITEMS.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const toggleThemeMode = () => {
    if (theme.isDark) {
      setThemeId('9009');
    } else {
      setThemeId('one-dark');
    }
  };

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease }}
      className="sticky top-3 sm:top-5 z-40 px-3 sm:px-6 pointer-events-none"
    >
      <div
        className="mx-auto max-w-7xl rounded-full border backdrop-blur-2xl px-3 sm:px-5 py-2 sm:py-2.5 flex items-center justify-between shadow-[0_16px_40px_-10px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.15)] pointer-events-auto transition-all duration-300"
        style={{
          backgroundColor: 'var(--theme-nav-bg)',
          borderColor: 'rgba(56, 189, 248, 0.35)',
        }}
      >
        {/* Left Side: Avatar + Name + Verified Badge */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 sm:gap-3 text-base sm:text-lg font-bold tracking-tight transition-transform hover:scale-[1.02] shrink-0 pr-1"
        >
          {/* Avatar with glowing cyan circular border as in screenshot */}
          <div
            className="relative h-9 w-9 sm:h-10 sm:w-10 shrink-0 aspect-square rounded-full p-[2px] transition-all"
            style={{
              border: '2px solid #38bdf8',
              boxShadow: '0 0 14px rgba(56, 189, 248, 0.55)',
            }}
          >
            <img
              src="/rasel_sheikh.png"
              alt="Rasel Sheikh"
              className="h-full w-full shrink-0 aspect-square rounded-full object-cover object-top block"
            />
          </div>

          <div className="flex items-center">
            <span
              className="transition-colors font-extrabold text-sm sm:text-base tracking-tight"
              style={{ color: 'var(--theme-main)' }}
            >
              Rasel Sheikh
            </span>
          </div>
        </a>

        {/* Center / Navigation Links with Icons */}
        <nav className="hidden items-center gap-1 xl:gap-2 lg:flex">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.label;

            // Adaptive active color: crisp white in dark mode, rich dark main text in light mode
            const activeTextColor = theme.isDark ? '#ffffff' : 'var(--theme-main)';
            const activeIconColor = theme.isDark ? '#38bdf8' : '#0284c7';
            const inactiveTextColor = 'var(--theme-text)';

            return (
              <a
                key={item.id}
                href={'#' + item.id}
                className="relative rounded-full px-3.5 xl:px-4 py-2 text-xs xl:text-sm tracking-wide transition-all duration-200 flex items-center gap-2"
                style={{
                  color: isActive ? activeTextColor : inactiveTextColor,
                  opacity: isActive ? 1 : (theme.isDark ? 0.85 : 0.95),
                  fontWeight: isActive ? 800 : 600,
                }}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-island-nav-pill"
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: theme.isDark
                        ? 'linear-gradient(180deg, rgba(56, 189, 248, 0.28) 0%, rgba(14, 165, 233, 0.14) 100%)'
                        : 'linear-gradient(180deg, rgba(14, 165, 233, 0.18) 0%, rgba(2, 132, 199, 0.08) 100%)',
                      border: theme.isDark
                        ? '1px solid rgba(56, 189, 248, 0.85)'
                        : '1px solid rgba(2, 132, 199, 0.65)',
                      boxShadow: theme.isDark
                        ? '0 0 18px rgba(56, 189, 248, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.25)'
                        : '0 0 14px rgba(2, 132, 199, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.6)',
                    }}
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  >
                    {/* Glowing bottom flare line */}
                    <span
                      className="absolute -bottom-[2px] left-3 right-3 h-[2px] rounded-full blur-[1px]"
                      style={{
                        backgroundColor: theme.isDark ? '#38bdf8' : '#0284c7',
                        boxShadow: theme.isDark
                          ? '0 0 8px #38bdf8, 0 0 14px #38bdf8'
                          : '0 0 8px #0284c7',
                      }}
                    />
                  </motion.div>
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <Icon
                    className={`w-4 h-4 shrink-0 transition-transform ${isActive ? 'scale-110' : ''}`}
                    style={{
                      color: isActive ? activeIconColor : 'currentColor',
                    }}
                  />
                  <span>{item.label}</span>
                </span>
              </a>
            );
          })}
        </nav>

        {/* Right side controls: Unified Day/Night/Color Capsule & Glowing Resume Button */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {/* Unified Mode & Theme Control: Day, Night, and Custom Color all in ONE single border */}
          <div
            className="flex items-center rounded-full p-1 border shadow-xs gap-1"
            style={{
              backgroundColor: theme.isDark ? 'rgba(0, 0, 0, 0.45)' : 'rgba(255, 255, 255, 0.75)',
              borderColor: theme.isDark ? 'rgba(255, 255, 255, 0.18)' : 'rgba(0, 0, 0, 0.15)',
            }}
          >
            {/* Day Mode Button (Sun) -> selects 9009 theme */}
            <button
              type="button"
              onClick={() => setThemeId('9009')}
              className="flex items-center justify-center h-8 w-8 sm:h-9 sm:w-9 rounded-full transition-all duration-200 cursor-pointer"
              style={{
                backgroundColor: !theme.isDark && theme.id === '9009' ? 'rgba(245, 158, 11, 0.22)' : 'transparent',
                border: !theme.isDark && theme.id === '9009' ? '1px solid rgba(245, 158, 11, 0.75)' : '1px solid transparent',
                color: !theme.isDark && theme.id === '9009' ? '#d97706' : (theme.isDark ? 'rgba(255, 255, 255, 0.5)' : 'rgba(0, 0, 0, 0.5)'),
                boxShadow: !theme.isDark && theme.id === '9009' ? '0 0 10px rgba(245, 158, 11, 0.45)' : 'none',
              }}
              title="Day mode (9009)"
              aria-label="Day mode (9009)"
            >
              <Sun className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            </button>

            {/* Night Mode Button (Moon) -> selects one-dark theme */}
            <button
              type="button"
              onClick={() => setThemeId('one-dark')}
              className="flex items-center justify-center h-8 w-8 sm:h-9 sm:w-9 rounded-full transition-all duration-200 cursor-pointer"
              style={{
                backgroundColor: theme.isDark && theme.id === 'one-dark' ? 'rgba(56, 189, 248, 0.25)' : 'transparent',
                border: theme.isDark && theme.id === 'one-dark' ? '1px solid rgba(56, 189, 248, 0.8)' : '1px solid transparent',
                color: theme.isDark && theme.id === 'one-dark' ? '#38bdf8' : (theme.isDark ? 'rgba(255, 255, 255, 0.5)' : 'rgba(0, 0, 0, 0.5)'),
                boxShadow: theme.isDark && theme.id === 'one-dark' ? '0 0 12px rgba(56, 189, 248, 0.5)' : 'none',
              }}
              title="Night mode (One Dark)"
              aria-label="Night mode (One Dark)"
            >
              <Moon className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            </button>

            {/* Custom Color & Theme Palette Button (Inside the SAME single border) */}
            <button
              type="button"
              onClick={openThemeModal}
              className="flex items-center justify-center h-8 w-8 sm:h-9 sm:w-9 rounded-full transition-all duration-200 cursor-pointer"
              style={{
                backgroundColor: (theme.id !== 'one-dark' && theme.id !== '9009') ? 'rgba(168, 85, 247, 0.22)' : 'transparent',
                border: (theme.id !== 'one-dark' && theme.id !== '9009') ? '1px solid rgba(168, 85, 247, 0.75)' : '1px solid transparent',
                color: (theme.id !== 'one-dark' && theme.id !== '9009') ? '#a855f7' : (theme.isDark ? 'rgba(255, 255, 255, 0.6)' : 'rgba(0, 0, 0, 0.6)'),
                boxShadow: (theme.id !== 'one-dark' && theme.id !== '9009') ? '0 0 10px rgba(168, 85, 247, 0.45)' : 'none',
              }}
              title="Choose your own background color & theme (Ctrl+Shift+P)"
              aria-label="Choose your own background color and theme"
            >
              <Palette className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            </button>
          </div>

          {/* Glowing Resume Button */}
          <a
            href="/Rasel_Sheikh_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            download="Rasel_Sheikh_Resume.pdf"
            className="relative inline-flex items-center gap-2 rounded-full px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-black text-white transition-all duration-300 hover:scale-105 active:scale-95 shadow-md shrink-0 cursor-pointer"
            style={{
              background: 'linear-gradient(135deg, #0284c7 0%, #06b6d4 50%, #2563eb 100%)',
              boxShadow: '0 0 20px rgba(56, 189, 248, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.35)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
            }}
          >
            <ArrowDownToLine className="w-4 h-4 stroke-[2.2]" />
            <span>Resume</span>
          </a>

          {/* Mobile hamburger menu toggle */}
          <button
            className="lg:hidden p-2 rounded-full border text-sm font-semibold cursor-pointer"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation menu"
            style={{
              backgroundColor: theme.isDark ? 'rgba(0, 0, 0, 0.35)' : 'rgba(255, 255, 255, 0.7)',
              borderColor: theme.isDark ? 'rgba(255, 255, 255, 0.18)' : 'rgba(0, 0, 0, 0.15)',
              color: 'var(--theme-text)',
            }}
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer (Floating glassmorphic pill menu) */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mx-auto max-w-md mt-2 rounded-3xl border backdrop-blur-2xl p-4 shadow-2xl pointer-events-auto lg:hidden"
            style={{
              backgroundColor: 'var(--theme-nav-bg)',
              borderColor: 'rgba(56, 189, 248, 0.35)',
            }}
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = active === item.label;

                return (
                  <a
                    key={item.id}
                    onClick={() => setOpen(false)}
                    href={'#' + item.id}
                    className="flex items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 text-sm font-bold transition-all"
                    style={{
                      backgroundColor: isActive
                        ? (theme.isDark ? 'rgba(56, 189, 248, 0.2)' : 'rgba(14, 165, 233, 0.15)')
                        : 'var(--theme-card-bg)',
                      borderColor: isActive
                        ? (theme.isDark ? 'rgba(56, 189, 248, 0.8)' : 'rgba(2, 132, 199, 0.65)')
                        : 'var(--theme-card-border)',
                      color: isActive
                        ? (theme.isDark ? '#ffffff' : 'var(--theme-main)')
                        : 'var(--theme-text)',
                    }}
                  >
                    <Icon
                      className="w-4 h-4 shrink-0"
                      style={{
                        color: isActive
                          ? (theme.isDark ? '#38bdf8' : '#0284c7')
                          : 'currentColor',
                      }}
                    />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>

            {/* Mobile Day/Night and Color Picker strip unified in one single capsule */}
            <div className="mt-4 pt-3 border-t flex items-center justify-between" style={{ borderColor: 'var(--theme-border)' }}>
              <span className="text-xs font-bold" style={{ color: 'var(--theme-sub)' }}>
                Theme & Colors
              </span>
              <div
                className="flex items-center rounded-full p-1 border shadow-xs gap-1"
                style={{
                  backgroundColor: theme.isDark ? 'rgba(0, 0, 0, 0.45)' : 'rgba(255, 255, 255, 0.75)',
                  borderColor: theme.isDark ? 'rgba(255, 255, 255, 0.18)' : 'rgba(0, 0, 0, 0.15)',
                }}
              >
                <button
                  type="button"
                  onClick={() => setThemeId('9009')}
                  className="flex items-center justify-center h-8 w-8 rounded-full transition-all duration-200 cursor-pointer"
                  style={{
                    backgroundColor: !theme.isDark && theme.id === '9009' ? 'rgba(245, 158, 11, 0.22)' : 'transparent',
                    border: !theme.isDark && theme.id === '9009' ? '1px solid rgba(245, 158, 11, 0.75)' : '1px solid transparent',
                    color: !theme.isDark && theme.id === '9009' ? '#d97706' : (theme.isDark ? 'rgba(255, 255, 255, 0.5)' : 'rgba(0, 0, 0, 0.5)'),
                  }}
                  title="Day mode (9009)"
                  aria-label="Day mode (9009)"
                >
                  <Sun className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setThemeId('one-dark')}
                  className="flex items-center justify-center h-8 w-8 rounded-full transition-all duration-200 cursor-pointer"
                  style={{
                    backgroundColor: theme.isDark && theme.id === 'one-dark' ? 'rgba(56, 189, 248, 0.25)' : 'transparent',
                    border: theme.isDark && theme.id === 'one-dark' ? '1px solid rgba(56, 189, 248, 0.8)' : '1px solid transparent',
                    color: theme.isDark && theme.id === 'one-dark' ? '#38bdf8' : (theme.isDark ? 'rgba(255, 255, 255, 0.5)' : 'rgba(0, 0, 0, 0.5)'),
                  }}
                  title="Night mode (One Dark)"
                  aria-label="Night mode (One Dark)"
                >
                  <Moon className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    openThemeModal();
                  }}
                  className="flex items-center justify-center h-8 w-8 rounded-full transition-all duration-200 cursor-pointer"
                  style={{
                    backgroundColor: (theme.id !== 'one-dark' && theme.id !== '9009') ? 'rgba(168, 85, 247, 0.22)' : 'transparent',
                    border: (theme.id !== 'one-dark' && theme.id !== '9009') ? '1px solid rgba(168, 85, 247, 0.75)' : '1px solid transparent',
                    color: (theme.id !== 'one-dark' && theme.id !== '9009') ? '#a855f7' : (theme.isDark ? 'rgba(255, 255, 255, 0.6)' : 'rgba(0, 0, 0, 0.6)'),
                  }}
                  title="Custom Theme & Colors"
                  aria-label="Custom Theme & Colors"
                >
                  <Palette className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function Hero({ p, onOpenTheme }: { p?: any; onOpenTheme?: () => void }) {
  const { theme } = useTheme();
  const w = (p?.name || 'RASEL SHEIKH').toUpperCase().split(' ');

  return (
    <section
      id="home"
      className="relative z-10 mx-auto grid min-h-[85vh] max-w-[1440px] items-center gap-12 lg:gap-16 xl:gap-24 px-6 sm:px-10 lg:px-14 xl:px-20 py-16 lg:py-24 lg:grid-cols-[1.25fr_1fr]"
    >
      <div>
        {w.map((t: string, i: number) => (
          <div key={t} className="overflow-hidden">
            <motion.h1
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, delay: 0.5 + i * 0.12, ease }}
              className="text-7xl sm:text-8xl md:text-9xl lg:text-[9.5rem] xl:text-[11.5rem] font-black leading-[0.88] tracking-tighter"
              style={{ color: 'var(--theme-main)' }}
            >
              {t}
            </motion.h1>
          </div>
        ))}

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95, duration: 0.8, ease }}
          className="mt-6 sm:mt-8 text-xl sm:text-2xl lg:text-3xl font-bold"
          style={{ color: 'var(--theme-text)' }}
        >
          {p?.title || 'Computer Science & Engineering Student | Software Developer | AI & Data Enthusiast'}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.8, ease }}
          className="mt-4 sm:mt-5 max-w-2xl text-base sm:text-lg lg:text-xl leading-relaxed opacity-85"
          style={{ color: 'var(--theme-sub)' }}
        >
          {p?.short_bio ||
            'Motivated and detail-oriented Computer Science and Engineering student at Green University of Bangladesh with a strong interest in software development, cybersecurity, machine learning, and system design.'}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8, ease }}
          className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4"
        >
          <LiquidButton
            href="#projects"
            className="text-base sm:text-lg px-6 py-3 font-bold shadow-sm"
            style={{
              backgroundColor: 'var(--theme-accent)',
              color: 'var(--theme-pill-text)',
              borderColor: 'var(--theme-accent)',
            }}
          >
            Explore Projects ↓
          </LiquidButton>

          <a
            href={p?.cv_url || '/Rasel_Sheikh_Resume.pdf'}
            target="_blank"
            rel="noreferrer"
            download={p?.cv_url && !p.cv_url.startsWith('http') ? 'Rasel_Sheikh_CV.pdf' : undefined}
            className="btn text-base sm:text-lg px-6 py-3 font-bold shadow-sm"
            style={{
              backgroundColor: 'var(--theme-card-bg)',
              color: 'var(--theme-text)',
              borderColor: 'var(--theme-border)',
            }}
          >
            Resume (PDF) ↗
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.35, duration: 0.8 }}
          className="mt-10 sm:mt-12 flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm lg:text-base opacity-75 font-mono font-medium"
          style={{ color: 'var(--theme-sub)' }}
        >
          <span>Learning</span>
          <span>→</span>
          <span>Building</span>
          <span>→</span>
          <span>Researching</span>
          <span>→</span>
          <span>Improving</span>
          <span>→</span>
          <span>Contributing</span>
        </motion.div>
      </div>

      <HeroPortrait p={p} />
    </section>
  );
}

const HERO_PHOTOS = [
  {
    id: 'primary',
    src: '/rasel_sheikh.png',
    alt: 'Rasel Sheikh - Primary Portrait',
  },
  {
    id: 'alternate',
    src: '/Rasel_Sheikh.png',
    alt: 'Rasel Sheikh - Alternate Portrait',
  },
];

const AUTO_SWAP_INTERVAL_MS = 6000;

function HeroPortrait({ p }: { p?: any }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isInteracting, setIsInteracting] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Respect user operating system reduced-motion preference
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const listener = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', listener);
    return () => mq.removeEventListener('change', listener);
  }, []);

  // Automatic timer switching (approx 6 seconds)
  // Cleanly pauses when tab is hidden or when user is hovering/interacting
  useEffect(() => {
    if (isInteracting) return;

    let timer: ReturnType<typeof setInterval> | null = null;

    const startTimer = () => {
      if (timer) clearInterval(timer);
      timer = setInterval(() => {
        if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
          setActiveIndex((prev) => (prev + 1) % HERO_PHOTOS.length);
        }
      }, AUTO_SWAP_INTERVAL_MS);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        startTimer();
      } else if (timer) {
        clearInterval(timer);
        timer = null;
      }
    };

    startTimer();
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      if (timer) clearInterval(timer);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isInteracting]);

  // Natural horizontal mouse movement interaction
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width) return;
    const relativeX = (e.clientX - rect.left) / rect.width;
    // Moving mouse across reveals primary portrait on left half, alternate portrait on right half
    const targetIndex = relativeX < 0.5 ? 0 : 1;
    if (targetIndex !== activeIndex) {
      setActiveIndex(targetIndex);
    }
  };

  const handleMouseEnter = () => {
    setIsInteracting(true);
  };

  const handleMouseLeave = () => {
    setIsInteracting(false);
  };

  // Click or touch toggle for direct and mobile interaction
  const handleClick = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_PHOTOS.length);
  };

  return (
    <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[420px] xl:max-w-[450px] flex flex-col items-center">
      {/* Subtle ambient lighting behind portrait - restrained and elegant */}
      <div
        className="absolute -inset-6 -z-10 rounded-full opacity-35 blur-3xl pointer-events-none transition-opacity duration-700"
        style={{
          background: `radial-gradient(circle, var(--theme-accent) 0%, transparent 70%)`,
          opacity: isInteracting ? 0.28 : 0.16,
        }}
      />

      {/* Main Luxury Portrait Frame */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.9, ease }}
        className="w-full"
      >
        <div
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onMouseMove={handleMouseMove}
          onClick={handleClick}
          className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl sm:rounded-3xl border shadow-2xl cursor-pointer select-none transition-all duration-500 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.55)]"
          style={{
            borderColor: 'var(--theme-card-border)',
            backgroundColor: 'var(--theme-card-bg)',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.45), inset 0 1px 1px 0 rgba(255, 255, 255, 0.08)',
          }}
          title="Rasel Sheikh"
        >
          {/* Dual Image Crossfade Layers */}
          {HERO_PHOTOS.map((photo, index) => {
            const isActive = activeIndex === index;
            return (
              <motion.img
                key={photo.id}
                src={photo.src}
                alt={photo.alt}
                loading="eager"
                draggable={false}
                initial={false}
                animate={{
                  opacity: isActive ? 1 : 0,
                  scale: prefersReducedMotion ? 1 : isActive ? 1 : 1.025,
                }}
                transition={{
                  opacity: {
                    duration: prefersReducedMotion ? 0.2 : 0.85,
                    ease: [0.16, 1, 0.3, 1],
                  },
                  scale: {
                    duration: prefersReducedMotion ? 0 : 1.2,
                    ease: [0.16, 1, 0.3, 1],
                  },
                }}
                className="absolute inset-0 h-full w-full object-cover object-top select-none pointer-events-none"
              />
            );
          })}

          {/* Micro-subtle bottom shadow vignette for filmic depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
        </div>
      </motion.div>

      {/* Opportunity Label - Understated, editorial, non-distracting */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="mt-6 sm:mt-7 flex items-center justify-center gap-2.5 select-none"
      >
        <span className="relative flex h-2 w-2">
          <span
            className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
            style={{ backgroundColor: 'var(--theme-accent)' }}
          />
          <span
            className="relative inline-flex rounded-full h-2 w-2"
            style={{ backgroundColor: 'var(--theme-accent)' }}
          />
        </span>
        <p
          className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] font-semibold opacity-85"
          style={{ color: 'var(--theme-text)' }}
        >
          {p?.availability || 'Open for Opportunities & Collaboration'}
        </p>
      </motion.div>
    </div>
  );
}

export default function Home() {
  const { theme, openThemeModal } = useTheme();

  const p = useTable('profiles');
  const projs = useTable('projects');
  const res = useTable('research');
  const pubs = useTable('publications');
  const cats = useTable('skill_categories');
  const sks = useTable('skills');
  const edu = useTable('education');
  const exp = useTable('experience');
  const certs = useTable('certificates');

  const pr = p.data[0];
  const fallbackResearch = {
    id: 'res-1',
    title: 'An Explainable Multi-Modal Deep Learning Framework for Early Lung Cancer Risk Prediction from Longitudinal Clinical Records',
    short_description: 'Undergraduate research proposal investigating how longitudinal clinical variables and multi-modal neural representations can be combined with Explainable AI (XAI) to model subtle progression signals for early lung cancer risk estimation.',
    research_area: 'Bioinformatics & Medical AI',
    methodology: 'Multi-Modal Deep Learning & XAI',
    dataset: 'Longitudinal Clinical Records',
    status: 'Research in Progress',
  };
  const activeResearch = res.data[0] || fallbackResearch;

  const { scrollYProgress } = useScroll();
  const sp = useSpring(scrollYProgress, { stiffness: 350, damping: 35 });

  const [selectedCert, setSelectedCert] = useState<any | null>(null);

  return (
    <div
      className="relative min-h-screen transition-colors duration-300"
      style={{
        backgroundColor: 'var(--theme-bg)',
        color: 'var(--theme-text)',
      }}
    >
      {/* Scroll indicator bar */}
      <motion.div
        className="fixed left-0 top-0 z-50 h-1.5 w-full origin-left"
        style={{
          scaleX: sp,
          backgroundColor: 'var(--theme-accent)',
        }}
      />

      {/* Navigation */}
      <Nav />

      {/* Hero Section */}
      <Hero
        p={pr}
        onOpenTheme={openThemeModal}
      />

      {/* Section 01: About Me */}
      <Sec id="about" n={1} title="About Me" subtitle="Background, technical objectives, and software philosophy">
        <Reveal>
          <div className="grid gap-10 lg:gap-14 lg:grid-cols-[1.4fr_1fr] items-start">
            <div
              className="space-y-6 text-lg sm:text-xl lg:text-2xl leading-relaxed font-normal"
              style={{ color: 'var(--theme-text)' }}
            >
              {pr?.long_bio ? (
                pr.long_bio.split('\n\n').map((paragraph: string, idx: number) => (
                  <p key={idx}>{paragraph}</p>
                ))
              ) : (
                <>
                  <p>
                    I am a Computer Science and Engineering student at{' '}
                    <strong className="font-bold" style={{ color: 'var(--theme-main)' }}>
                      Green University of Bangladesh
                    </strong>
                    , currently pursuing my bachelor's degree with expected passing year in{' '}
                    <strong className="font-bold" style={{ color: 'var(--theme-main)' }}>
                      2027
                    </strong>
                    .
                  </p>
                  <p>
                    My academic journey has developed my interest in programming, software engineering,
                    artificial intelligence, machine learning, data science, networking, and modern web
                    technologies. Beyond coursework, I enjoy transforming ideas into functional software projects
                    with hands-on experience in Python, Java, JavaScript, and system design.
                  </p>
                  <p>
                    One of my strongest research interests is{' '}
                    <strong className="font-bold" style={{ color: 'var(--theme-accent)' }}>
                      AI-driven healthcare and bioinformatics
                    </strong>
                    , particularly the use of clinical and longitudinal patient data for early disease prediction
                    and survival analysis. I am especially interested in developing explainable machine learning
                    and deep learning approaches that can support healthcare decision-making.
                  </p>
                  <p>
                    Alongside research, I enjoy developing real-world software systems such as multi-user socket
                    chat applications, university management platforms, and automated machine learning tools.
                  </p>
                </>
              )}
            </div>

            <LiquidCard className="p-8 sm:p-10">
              <div
                className="flex items-center gap-4 border-b pb-5"
                style={{ borderColor: 'var(--theme-border)' }}
              >
                <img
                  src={pr?.image_url || '/rasel_sheikh.png'}
                  alt={pr?.name || 'Rasel Sheikh'}
                  className="h-20 w-20 sm:h-24 sm:w-24 rounded-2xl object-cover object-top border-2 shadow-md"
                  style={{ borderColor: 'var(--theme-card-border)' }}
                />
                <div>
                  <h4
                    className="font-extrabold text-xl sm:text-2xl"
                    style={{ color: 'var(--theme-main)' }}
                  >
                    {pr?.name || 'Rasel Sheikh'}
                  </h4>
                  <p
                    className="text-sm font-semibold mt-0.5"
                    style={{ color: 'var(--theme-accent)' }}
                  >
                    {pr?.title || 'B.Sc. in CSE Student & Developer'}
                  </p>
                  <p className="text-sm opacity-80 mt-0.5">Green University of Bangladesh</p>
                </div>
              </div>

              <div className="mt-5 space-y-3.5 text-sm sm:text-base">
                <div
                  className="flex justify-between py-1.5 border-b"
                  style={{ borderColor: 'var(--theme-border)' }}
                >
                  <span className="opacity-70">Program</span>
                  <span className="font-bold text-right">B.Sc. in CSE (Passing Year: 2027)</span>
                </div>
                <div
                  className="flex justify-between py-1.5 border-b"
                  style={{ borderColor: 'var(--theme-border)' }}
                >
                  <span className="opacity-70">Institution</span>
                  <span className="font-bold text-right">Green University of Bangladesh</span>
                </div>
                <div
                  className="flex justify-between py-1.5 border-b"
                  style={{ borderColor: 'var(--theme-border)' }}
                >
                  <span className="opacity-70">Core Interests</span>
                  <span className="font-bold text-right">Software Dev · AI/ML · Healthcare</span>
                </div>
                <div
                  className="flex justify-between py-1.5 border-b"
                  style={{ borderColor: 'var(--theme-border)' }}
                >
                  <span className="opacity-70">Phone</span>
                  <span className="font-bold">{pr?.phone || '01302334858'}</span>
                </div>
                <div
                  className="flex justify-between py-1.5 border-b"
                  style={{ borderColor: 'var(--theme-border)' }}
                >
                  <span className="opacity-70">Email</span>
                  <span className="font-bold">{pr?.email || 'raselsheikh1157@gmail.com'}</span>
                </div>
                <div className="py-2">
                  <span className="opacity-70 block mb-1">Present Address</span>
                  <span className="font-medium text-xs sm:text-sm leading-relaxed block opacity-95">
                    {pr?.location || 'Green University Hostel C, Kanchan Bazar, Rupgonj, Narayanganj-6744, Dhaka, Bangladesh'}
                  </span>
                </div>
              </div>

              <div className="mt-8 pt-3 flex flex-col gap-3">
                <a
                  href={pr?.cv_url || '/Rasel_Sheikh_Resume.pdf'}
                  target="_blank"
                  rel="noreferrer"
                  download={pr?.cv_url && !pr.cv_url.startsWith('http') ? 'Rasel_Sheikh_CV.pdf' : undefined}
                  className="btn w-full text-base font-bold py-3 shadow-xs"
                  style={{
                    backgroundColor: 'var(--theme-accent)',
                    color: 'var(--theme-pill-text)',
                    borderColor: 'var(--theme-accent)',
                  }}
                >
                  Download Full Resume (PDF) ↗
                </a>
                <a
                  href={pr?.linkedin_url || 'https://www.linkedin.com/in/rasel-sheikh1/'}
                  target="_blank"
                  rel="noreferrer"
                  className="btn w-full text-base font-bold py-3"
                  style={{
                    backgroundColor: 'var(--theme-card-bg)',
                    borderColor: 'var(--theme-card-border)',
                    color: 'var(--theme-text)',
                  }}
                >
                  Connect on LinkedIn ↗
                </a>
              </div>
            </LiquidCard>
          </div>
        </Reveal>
      </Sec>

      {/* Section 02: Research Interests & Direction */}
      <Sec id="research" n={2} title="Research Interests" subtitle="Applying computational intelligence to healthcare and clinical data">
        <Reveal>
          {/* Current research direction spotlight */}
          {activeResearch && (
            <LiquidCard className="p-8 sm:p-10 lg:p-12 mb-12 shadow-md">
              <div className="flex items-center gap-2.5">
                <span
                  className="h-2.5 w-2.5 rounded-full animate-pulse"
                  style={{ backgroundColor: 'var(--theme-accent)' }}
                />
                <span
                  className="meta !text-xs sm:!text-sm font-extrabold"
                  style={{ color: 'var(--theme-accent)' }}
                >
                  Current Research Direction · Active Exploration
                </span>
              </div>

              <h3
                className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight"
                style={{ color: 'var(--theme-main)' }}
              >
                "{activeResearch.title}"
              </h3>

              <p className="mt-5 text-lg sm:text-xl lg:text-2xl opacity-90 leading-relaxed font-normal">
                {activeResearch.short_description || activeResearch.abstract}
              </p>

              <div
                className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 pt-6 border-t text-sm sm:text-base"
                style={{ borderColor: 'var(--theme-border)' }}
              >
                <div>
                  <span className="meta block mb-1 text-xs opacity-75">Domain</span>
                  <strong className="text-base sm:text-lg" style={{ color: 'var(--theme-main)' }}>
                    {activeResearch.research_area || 'Bioinformatics & Medical AI'}
                  </strong>
                </div>
                <div>
                  <span className="meta block mb-1 text-xs opacity-75">Methodology</span>
                  <strong className="text-base sm:text-lg" style={{ color: 'var(--theme-main)' }}>
                    {activeResearch.methodology || 'Multi-Modal Deep Learning & XAI'}
                  </strong>
                </div>
                <div>
                  <span className="meta block mb-1 text-xs opacity-75">Data Source</span>
                  <strong className="text-base sm:text-lg" style={{ color: 'var(--theme-main)' }}>
                    {activeResearch.dataset || 'Longitudinal Clinical Records'}
                  </strong>
                </div>
                <div>
                  <span className="meta block mb-1 text-xs opacity-75">Status</span>
                  <span
                    className="inline-block px-3 py-1 rounded-full font-bold text-sm border"
                    style={{
                      backgroundColor: 'var(--theme-card-bg)',
                      borderColor: 'var(--theme-card-border)',
                      color: 'var(--theme-accent)',
                    }}
                  >
                    Research in Progress
                  </span>
                </div>
              </div>
            </LiquidCard>
          )}

          {/* Research interest cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: 'Bioinformatics & Medical AI',
                desc: 'Applying machine learning and deep learning to biological and clinical datasets to improve disease prediction and healthcare analytics.',
              },
              {
                title: 'Lung Cancer Risk Prediction',
                desc: 'Developing predictive models that identify lung cancer risk from patient clinical information and longitudinal medical records.',
              },
              {
                title: 'Cancer Survival Prediction',
                desc: 'Predicting patient survival outcomes using clinical and patient-level data while uncovering contributing prognostic factors.',
              },
              {
                title: 'Explainable AI (XAI)',
                desc: 'Developing interpretable machine learning systems where predictions can be clinically understood and audited.',
              },
              {
                title: 'Clinical Data Analysis',
                desc: 'Extracting meaningful patterns from structured and longitudinal patient data for predictive healthcare systems.',
              },
              {
                title: 'Machine Learning & Deep Learning',
                desc: 'Predictive modeling, classification, regression, feature engineering, model evaluation, and deep neural architectures.',
              },
            ].map((item, idx) => (
              <LiquidCard key={item.title} className="p-6 sm:p-8">
                <span
                  className="meta font-bold text-xs sm:text-sm"
                  style={{ color: 'var(--theme-accent)' }}
                >
                  0{idx + 1}
                </span>
                <h4
                  className="mt-3 text-xl sm:text-2xl font-bold"
                  style={{ color: 'var(--theme-main)' }}
                >
                  {item.title}
                </h4>
                <p className="mt-3 text-base sm:text-lg opacity-80 leading-relaxed font-normal">
                  {item.desc}
                </p>
              </LiquidCard>
            ))}
          </div>

          {/* Dynamic Publications Section: Appears automatically when paper details exist in the database */}
          {pubs.data && pubs.data.filter((paper: any) => paper.published !== false).length > 0 && (
            <div
              className="mt-12 rounded-3xl border p-8 sm:p-10"
              style={{
                backgroundColor: 'var(--theme-card-bg)',
                borderColor: 'var(--theme-card-border)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <h3
                    className="font-extrabold text-2xl sm:text-3xl"
                    style={{ color: 'var(--theme-main)' }}
                  >
                    Publications & Research Papers
                  </h3>
                  <p className="text-sm opacity-80 mt-1" style={{ color: 'var(--theme-sub)' }}>
                    Peer-reviewed manuscripts, preprints, and research publications
                  </p>
                </div>
                <span
                  className="rounded-full px-4 py-1 font-bold text-xs sm:text-sm border"
                  style={{
                    backgroundColor: 'var(--theme-bg)',
                    borderColor: 'var(--theme-card-border)',
                    color: 'var(--theme-accent)',
                  }}
                >
                  {pubs.data.filter((paper: any) => paper.published !== false).length} Published Paper{pubs.data.filter((paper: any) => paper.published !== false).length > 1 ? 's' : ''}
                </span>
              </div>

              <div className="space-y-4">
                {pubs.data
                  .filter((paper: any) => paper.published !== false)
                  .map((paper: any) => (
                    <div
                      key={paper.id}
                      className="p-5 sm:p-6 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      style={{
                        backgroundColor: 'var(--theme-bg)',
                        borderColor: 'var(--theme-card-border)',
                      }}
                    >
                      <div className="space-y-1.5">
                        <strong className="text-lg sm:text-xl block font-bold" style={{ color: 'var(--theme-main)' }}>
                          {paper.title}
                        </strong>
                        <p className="text-sm font-medium opacity-85" style={{ color: 'var(--theme-accent)' }}>
                          {paper.venue || 'Research Manuscript'}{paper.year ? ` · ${paper.year}` : ''}{paper.authors ? ` · ${paper.authors}` : ''}
                        </p>
                        {paper.doi && (
                          <p className="text-xs font-mono opacity-70">
                            DOI: {paper.doi}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-2.5 shrink-0">
                        {paper.doi && (
                          <a
                            href={`https://doi.org/${paper.doi}`}
                            target="_blank"
                            rel="noreferrer"
                            className="btn text-xs sm:text-sm py-2 px-3.5 font-bold"
                            style={{
                              backgroundColor: 'var(--theme-card-bg)',
                              borderColor: 'var(--theme-card-border)',
                              color: 'var(--theme-text)',
                            }}
                          >
                            DOI ↗
                          </a>
                        )}
                        {(paper.url || paper.link) && (
                          <a
                            href={paper.url || paper.link}
                            target="_blank"
                            rel="noreferrer"
                            className="btn text-xs sm:text-sm py-2 px-4 font-bold shadow-xs"
                            style={{
                              backgroundColor: 'var(--theme-accent)',
                              color: 'var(--theme-pill-text)',
                            }}
                          >
                            Read Paper ↗
                          </a>
                        )}
                        {paper.pdf_url && (
                          <a
                            href={paper.pdf_url}
                            target="_blank"
                            rel="noreferrer"
                            download
                            className="btn text-xs sm:text-sm py-2 px-4 font-bold shadow-xs"
                            style={{
                              backgroundColor: 'var(--theme-accent)',
                              color: 'var(--theme-pill-text)',
                            }}
                          >
                            PDF ↗
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </Reveal>
      </Sec>

      {/* Section 03: Projects */}
      <Sec id="projects" n={3} title="Projects" subtitle="Software engineering, machine learning platforms, and system implementations">
        <Reveal>
          <Projects />
        </Reveal>
      </Sec>

      {/* Section 04: Technical Skills */}
      <Sec id="skills" n={4} title="Technical Skills" subtitle="Programming languages, tools, and computer science competencies">
        <Reveal>
          <Async q={cats}>
            {(catList) => (
              <Async q={sks}>
                {(skillList) => (
                  <TechnicalSkillsSection
                    categories={catList.filter((cat: any) => cat.published !== false)}
                    skills={skillList.filter((s: any) => s.published !== false)}
                  />
                )}
              </Async>
            )}
          </Async>
        </Reveal>
      </Sec>

      {/* Section 05: Certificates, Awards & Achievements */}
      <Sec id="certificates" n={5} title="Certificates & Achievements" subtitle="Verified course certifications and skill achievements with documentation">
        <Reveal>
          <div className="grid gap-8 lg:gap-10 sm:grid-cols-2 lg:grid-cols-3">
            <Async q={certs}>
              {(certList) =>
                certList
                  .filter((c: any) => c.published !== false)
                  .map((c: any) => (
                    <LiquidCard key={c.id} className="p-6 sm:p-8 flex flex-col justify-between h-full">
                      <div>
                        {/* Certificate preview image with generous sizing */}
                        <div
                          className="relative overflow-hidden rounded-2xl border aspect-[16/11] group cursor-pointer shadow-sm hover:shadow-md transition-shadow"
                          style={{
                            backgroundColor: 'var(--theme-bg)',
                            borderColor: 'var(--theme-card-border)',
                          }}
                          onClick={() => setSelectedCert(c)}
                        >
                          {c.image_url ? (
                            <img
                              src={c.image_url}
                              alt={c.title}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center p-6 text-center">
                              <span className="meta opacity-70 text-sm">Verified Certificate Document</span>
                            </div>
                          )}
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <span
                              className="btn text-sm font-bold py-2.5 px-5 shadow-lg"
                              style={{
                                backgroundColor: 'var(--theme-accent)',
                                color: 'var(--theme-pill-text)',
                              }}
                            >
                              Inspect Photo 🔍
                            </span>
                          </div>
                        </div>

                        <div className="mt-5">
                          <span
                            className="meta font-bold text-xs sm:text-sm"
                            style={{ color: 'var(--theme-accent)' }}
                          >
                            {c.issuer}
                          </span>
                          <h4
                            className="font-extrabold text-xl sm:text-2xl mt-1.5 leading-snug"
                            style={{ color: 'var(--theme-main)' }}
                          >
                            {c.title}
                          </h4>
                          {c.credential && (
                            <p className="meta mt-2 text-xs sm:text-sm font-semibold opacity-85">{c.credential}</p>
                          )}
                          {c.issued_on && (
                            <p className="text-sm opacity-75 mt-1 font-medium">Date: {c.issued_on}</p>
                          )}
                        </div>
                      </div>

                      <div
                        className="mt-6 pt-4 border-t flex items-center justify-between"
                        style={{ borderColor: 'var(--theme-border)' }}
                      >
                        <button
                          onClick={() => setSelectedCert(c)}
                          className="text-sm font-bold underline hover:opacity-80 cursor-pointer"
                          style={{ color: 'var(--theme-main)' }}
                        >
                          Inspect Photo
                        </button>
                        {c.file_url && (
                          <a
                            href={c.file_url}
                            target="_blank"
                            rel="noreferrer"
                            className="btn text-xs sm:text-sm py-2 px-4 font-bold shadow-xs"
                            style={{
                              backgroundColor: 'var(--theme-accent)',
                              color: 'var(--theme-pill-text)',
                            }}
                          >
                            PDF Document ↗
                          </a>
                        )}
                      </div>
                    </LiquidCard>
                  ))
              }
            </Async>
          </div>
        </Reveal>
      </Sec>

      {/* Section 06: Education & Academic Leadership */}
      <Sec id="education" n={6} title="Education & Academic Background" subtitle="Formal degree programs, institutions, and academic leadership">
        <Reveal>
          <div className="grid gap-12 lg:gap-16 lg:grid-cols-2">
            {/* Education column */}
            <div>
              <h3
                className="text-xl sm:text-2xl font-extrabold mb-8 flex items-center gap-2.5 tracking-tight"
                style={{ color: 'var(--theme-main)' }}
              >
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--theme-accent)' }} />
                <span>Education Timeline</span>
              </h3>
              <Async q={edu}>
                {(eduList) => (
                  <div className="space-y-8">
                    {eduList.map((item: any) => (
                      <div
                        key={item.id}
                        className="relative border-l-2 pl-8 pb-8 last:pb-0"
                        style={{ borderColor: 'var(--theme-border)' }}
                      >
                        <span
                          className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full ring-4"
                          style={{
                            backgroundColor: 'var(--theme-accent)',
                            borderColor: 'var(--theme-bg)',
                          }}
                        />
                        <span className="meta text-xs sm:text-sm opacity-75">{item.period}</span>
                        <h4
                          className="text-2xl sm:text-3xl font-extrabold mt-1.5"
                          style={{ color: 'var(--theme-main)' }}
                        >
                          {item.title}
                        </h4>
                        <p
                          className="text-base sm:text-lg font-bold mt-1"
                          style={{ color: 'var(--theme-accent)' }}
                        >
                          {item.institution}
                        </p>
                        <p className="mt-3 text-base sm:text-lg opacity-85 leading-relaxed font-normal">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </Async>
            </div>

            {/* Experience / Activities column */}
            <div>
              <h3
                className="text-xl sm:text-2xl font-extrabold mb-8 flex items-center gap-2.5 tracking-tight"
                style={{ color: 'var(--theme-main)' }}
              >
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--theme-accent)' }} />
                <span>Academic Leadership & Projects</span>
              </h3>
              <Async q={exp}>
                {(expList) => (
                  <div className="space-y-8">
                    {expList.map((item: any) => (
                      <div
                        key={item.id}
                        className="relative border-l-2 pl-8 pb-8 last:pb-0"
                        style={{ borderColor: 'var(--theme-border)' }}
                      >
                        <span
                          className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full ring-4"
                          style={{
                            backgroundColor: 'var(--theme-accent)',
                            borderColor: 'var(--theme-bg)',
                          }}
                        />
                        <span className="meta text-xs sm:text-sm opacity-75">{item.period}</span>
                        <h4
                          className="text-2xl sm:text-3xl font-extrabold mt-1.5"
                          style={{ color: 'var(--theme-main)' }}
                        >
                          {item.title}
                        </h4>
                        <p className="text-base sm:text-lg font-bold mt-1 opacity-90">
                          {item.institution}
                        </p>
                        <p className="mt-3 text-base sm:text-lg opacity-85 leading-relaxed font-normal">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </Async>
            </div>
          </div>
        </Reveal>
      </Sec>

      {/* Section 07: Contact & Address */}
      <Sec id="contact" n={7} title="Contact & Information" subtitle="Direct contact details, residential address, and communication channels">
        <Reveal>
          <div className="grid gap-12 lg:gap-16 lg:grid-cols-[1.3fr_1fr] items-start">
            <div>
              <h2
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-tight tracking-tight"
                style={{ color: 'var(--theme-main)' }}
              >
                LET'S BUILD
                <br />
                <span
                  style={{
                    color: 'var(--theme-accent)',
                  }}
                >
                  SOMETHING
                </span>
                <br />
                MEANINGFUL.
              </h2>

              <p className="mt-8 max-w-2xl text-lg sm:text-xl lg:text-2xl opacity-85 leading-relaxed font-normal">
                I am open to connecting with researchers, students, developers, academic collaborators, and prospective technology teams. Feel free to reach out directly via email, phone, or LinkedIn.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  className="btn font-bold text-base sm:text-lg py-3 px-6 shadow-sm"
                  href={'mailto:' + (pr?.email || 'raselsheikh1157@gmail.com')}
                  style={{
                    backgroundColor: 'var(--theme-accent)',
                    color: 'var(--theme-pill-text)',
                    borderColor: 'var(--theme-accent)',
                  }}
                >
                  {pr?.email || 'raselsheikh1157@gmail.com'} →
                </a>
                <a
                  className="btn font-bold text-base sm:text-lg py-3 px-6 shadow-sm"
                  href={'tel:' + (pr?.phone || '01302334858')}
                  style={{
                    backgroundColor: 'var(--theme-card-bg)',
                    borderColor: 'var(--theme-card-border)',
                    color: 'var(--theme-text)',
                  }}
                >
                  Call: {pr?.phone || '01302334858'}
                </a>
                <a
                  className="btn font-bold text-base sm:text-lg py-3 px-6 shadow-sm"
                  href={pr?.linkedin_url || 'https://www.linkedin.com/in/rasel-sheikh1/'}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    backgroundColor: 'var(--theme-card-bg)',
                    borderColor: 'var(--theme-card-border)',
                    color: 'var(--theme-text)',
                  }}
                >
                  LinkedIn ↗
                </a>
                <a
                  className="btn font-bold text-base sm:text-lg py-3 px-6 shadow-sm"
                  href="https://github.com/sheikh-17"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    backgroundColor: 'var(--theme-card-bg)',
                    borderColor: 'var(--theme-card-border)',
                    color: 'var(--theme-text)',
                  }}
                >
                  GitHub (sheikh-17) ↗
                </a>
              </div>
            </div>

            {/* Address & Direct Details Card from Resume */}
            <LiquidCard className="p-8 sm:p-10 shadow-md">
              <h4
                className="font-extrabold text-xl sm:text-2xl border-b pb-4"
                style={{
                  color: 'var(--theme-main)',
                  borderColor: 'var(--theme-border)',
                }}
              >
                Official Contact & Address
              </h4>

              <div className="mt-6 space-y-5 text-sm sm:text-base">
                <div>
                  <span className="meta block mb-1 text-xs opacity-75">Full Name</span>
                  <strong className="text-base sm:text-lg" style={{ color: 'var(--theme-main)' }}>
                    Rasel Sheikh
                  </strong>
                </div>

                <div>
                  <span className="meta block mb-1 text-xs opacity-75">Phone Number</span>
                  <a
                    href={'tel:' + (pr?.phone || '01302334858')}
                    className="text-base sm:text-lg font-bold hover:underline"
                    style={{ color: 'var(--theme-accent)' }}
                  >
                    {pr?.phone || '01302334858'}
                  </a>
                </div>

                <div>
                  <span className="meta block mb-1 text-xs opacity-75">Email Address</span>
                  <a
                    href={'mailto:' + (pr?.email || 'raselsheikh1157@gmail.com')}
                    className="text-base sm:text-lg font-bold hover:underline"
                    style={{ color: 'var(--theme-accent)' }}
                  >
                    {pr?.email || 'raselsheikh1157@gmail.com'}
                  </a>
                </div>

                <div>
                  <span className="meta block mb-1 text-xs opacity-75">LinkedIn Profile</span>
                  <a
                    href={pr?.linkedin_url || 'https://www.linkedin.com/in/rasel-sheikh1/'}
                    target="_blank"
                    rel="noreferrer"
                    className="text-base sm:text-lg font-bold hover:underline"
                    style={{ color: 'var(--theme-accent)' }}
                  >
                    linkedin.com/in/rasel-sheikh1
                  </a>
                </div>

                <div>
                  <span className="meta block mb-1 text-xs opacity-75">GitHub Profile</span>
                  <a
                    href={pr?.github_url || 'https://github.com/sheikh-17'}
                    target="_blank"
                    rel="noreferrer"
                    className="text-base sm:text-lg font-bold hover:underline"
                    style={{ color: 'var(--theme-accent)' }}
                  >
                    github.com/sheikh-17
                  </a>
                </div>

                <div>
                  <span className="meta block mb-1 text-xs opacity-75">Present Address</span>
                  <p className="text-sm sm:text-base font-semibold leading-relaxed opacity-90">
                    {pr?.location || 'Green University Hostel C, Kanchan Bazar, Rupgonj, Narayanganj-6744, Dhaka, Bangladesh'}
                  </p>
                </div>
              </div>

              <div
                className="mt-8 pt-5 border-t"
                style={{ borderColor: 'var(--theme-border)' }}
              >
                <a
                  href={pr?.cv_url || '/Rasel_Sheikh_Resume.pdf'}
                  target="_blank"
                  rel="noreferrer"
                  download={pr?.cv_url && !pr.cv_url.startsWith('http') ? 'Rasel_Sheikh_CV.pdf' : undefined}
                  className="btn w-full text-base sm:text-lg font-bold py-3.5 shadow-sm"
                  style={{
                    backgroundColor: 'var(--theme-accent)',
                    color: 'var(--theme-pill-text)',
                    borderColor: 'var(--theme-accent)',
                  }}
                >
                  Download Complete Resume (PDF) ↗
                </a>
              </div>
            </LiquidCard>
          </div>
        </Reveal>
      </Sec>

      {/* Certificate Modal Lightbox */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 sm:p-6"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-3xl border p-6 sm:p-8 shadow-2xl"
            style={{
              backgroundColor: 'var(--theme-bg)',
              borderColor: 'var(--theme-card-border)',
              color: 'var(--theme-text)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="flex items-center justify-between pb-4 border-b"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              <div>
                <h3
                  className="font-extrabold text-xl sm:text-2xl"
                  style={{ color: 'var(--theme-main)' }}
                >
                  {selectedCert.title}
                </h3>
                <p
                  className="meta !text-xs sm:!text-sm mt-1"
                  style={{ color: 'var(--theme-accent)' }}
                >
                  {selectedCert.issuer} · {selectedCert.credential}
                </p>
              </div>
              <button
                className="btn text-sm py-1.5 px-4 font-bold"
                onClick={() => setSelectedCert(null)}
              >
                Close ✕
              </button>
            </div>

            <div
              className="my-5 overflow-hidden rounded-2xl border p-2"
              style={{
                backgroundColor: 'var(--theme-card-bg)',
                borderColor: 'var(--theme-card-border)',
              }}
            >
              <img
                src={selectedCert.image_url}
                alt={selectedCert.title}
                className="w-full max-h-[70vh] object-contain rounded-xl"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <span className="text-sm font-semibold opacity-80">
                Issued Date: {selectedCert.issued_on}
              </span>
              {selectedCert.file_url && (
                <a
                  href={selectedCert.file_url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn text-sm sm:text-base font-bold py-2.5 px-6 shadow-sm"
                  style={{
                    backgroundColor: 'var(--theme-accent)',
                    color: 'var(--theme-pill-text)',
                  }}
                >
                  Open Official PDF ↗
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Footer with Monkeytype theme switcher button and status matching screenshot */}
      <footer
        className="relative z-10 border-t backdrop-blur-md px-6 sm:px-10 lg:px-14 xl:px-20 py-10 text-base"
        style={{
          backgroundColor: 'var(--theme-nav-bg)',
          borderColor: 'var(--theme-border)',
        }}
      >
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-6">
          <div>
            <p
              className="font-black text-xl sm:text-2xl"
              style={{ color: 'var(--theme-main)' }}
            >
              {pr?.name || 'Rasel Sheikh'}
            </p>
            <p className="text-sm sm:text-base opacity-80 mt-1" style={{ color: 'var(--theme-sub)' }}>
              {pr?.title || 'Computer Science & Engineering Student | Software Developer | Green University of Bangladesh'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm sm:text-base font-semibold">
            <a href="#about" className="hover:underline">About</a>
            <a href="#projects" className="hover:underline">Projects</a>
            <a href="#skills" className="hover:underline">Skills</a>
            <a href="#certificates" className="hover:underline">Certificates</a>
            <a href="#education" className="hover:underline">Education</a>
            <a href="#contact" className="hover:underline">Contact</a>
            <a
              href={pr?.linkedin_url || 'https://www.linkedin.com/in/rasel-sheikh1/'}
              target="_blank"
              rel="noreferrer"
              className="hover:underline font-bold"
              style={{ color: 'var(--theme-accent)' }}
            >
              LinkedIn
            </a>
            <a
              href={pr?.github_url || 'https://github.com/sheikh-17'}
              target="_blank"
              rel="noreferrer"
              className="hover:underline font-bold"
              style={{ color: 'var(--theme-accent)' }}
            >
              GitHub
            </a>
          </div>
        </div>

        {/* Bottom row: Exact replica of Monkeytype footer with theme palette button and version */}
        <div
          className="mx-auto max-w-[1440px] mt-8 pt-6 border-t flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm"
          style={{ borderColor: 'var(--theme-border)' }}
        >
          <div className="flex items-center gap-4 flex-wrap opacity-80">
            <p>© 2026 Rasel Sheikh. All rights reserved.</p>
            <span className="opacity-40">•</span>
            <span>Green University of Bangladesh</span>
          </div>

          {/* Monkeytype footer widget: palette icon + current theme name + version string */}
          <div className="flex items-center gap-4">
            <button
              onClick={openThemeModal}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full font-mono text-xs font-bold transition-all hover:scale-105 cursor-pointer shadow-xs border"
              style={{
                backgroundColor: 'var(--theme-card-bg)',
                borderColor: 'var(--theme-accent)',
                color: 'var(--theme-main)',
              }}
              title="Click to open Monkeytype theme switcher (Ctrl+Shift+P)"
            >
              <span className="text-sm">🎨</span>
              <span className="lowercase">{theme.name}</span>
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: theme.accent }}
              />
            </button>

            <span className="font-mono text-xs opacity-50" title="Theme engine version">
              v26.32.0
            </span>

            <a href="#home" className="hover:underline opacity-80 ml-2">
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
