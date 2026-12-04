import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Terminal,
  Brain,
  Globe,
  Shield,
  Search,
  BarChart3,
  Grid,
  Sparkles,
  X,
  SlidersHorizontal,
  ChevronRight,
  TrendingUp,
  Layers,
  FolderGit2
} from 'lucide-react';
import LiquidCard from './LiquidCard';
import { useTheme } from '../context/ThemeContext';

export interface SkillItem {
  id: string;
  name: string;
  category_id: string;
  level?: number;
  level_label?: string;
  concepts?: string;
  projects?: string[];
  highlight?: boolean;
  published?: boolean;
  display_order?: number;
}

export interface SkillCategoryItem {
  id: string;
  name: string;
  published?: boolean;
  display_order?: number;
}

interface TechnicalSkillsSectionProps {
  categories: SkillCategoryItem[];
  skills: SkillItem[];
}

// Category styling metadata
const CATEGORY_META: Record<
  string,
  {
    icon: React.ComponentType<{ className?: string }>;
    accentColor: string;
    barGradient: string;
    shortLabel: string;
  }
> = {
  'cat-1': {
    icon: Terminal,
    accentColor: '#38bdf8',
    barGradient: 'from-cyan-400 via-teal-400 to-emerald-400',
    shortLabel: 'Languages'
  },
  'cat-2': {
    icon: Layers,
    accentColor: '#34d399',
    barGradient: 'from-emerald-400 via-teal-400 to-cyan-400',
    shortLabel: 'Software & OOP'
  },
  'cat-3': {
    icon: Brain,
    accentColor: '#818cf8',
    barGradient: 'from-indigo-400 via-sky-400 to-teal-400',
    shortLabel: 'AI & Data Science'
  },
  'cat-4': {
    icon: Globe,
    accentColor: '#2dd4bf',
    barGradient: 'from-teal-400 via-cyan-400 to-sky-400',
    shortLabel: 'Web & Tools'
  },
  'cat-5': {
    icon: Shield,
    accentColor: '#d97706',
    barGradient: 'from-amber-500 via-orange-500 to-rose-500',
    shortLabel: 'CS & Security'
  }
};

const DEFAULT_META = {
  icon: Code2,
  accentColor: '#38bdf8',
  barGradient: 'from-cyan-400 via-teal-400 to-emerald-400',
  shortLabel: 'Core Skill'
};

// Default level fallback based on skill name in case level isn't provided
const DEFAULT_SKILL_LEVELS: Record<string, { level: number; label: string; concepts: string; projects: string[] }> = {
  'Python': { level: 92, label: 'Advanced', concepts: 'FastAPI, Scripting, Data Analytics, Pandas, Automation', projects: ['AutoML Studio', 'Lung Cancer Prediction'] },
  'Java': { level: 90, label: 'Advanced', concepts: 'Core Java, OOP, Swing GUI, Socket Programming, Multithreading', projects: ['TalkSpace Chat & Mail'] },
  'JavaScript': { level: 86, label: 'Advanced', concepts: 'ES6+, Asynchronous JS, DOM APIs, Event Handling', projects: ['Green University Hostel Hub'] },
  'PHP': { level: 76, label: 'Proficient', concepts: 'Server-side Scripting, Form Processing, Backend Logic', projects: ['Web Backend Modules'] },
  'C': { level: 84, label: 'Proficient', concepts: 'Pointers, Memory Allocation, Data Structures, Low-Level Logic', projects: ['Systems Programming'] },
  'Object-Oriented Programming (OOP)': { level: 94, label: 'Advanced', concepts: 'Inheritance, Polymorphism, Encapsulation, Abstraction, Design Patterns', projects: ['TalkSpace', 'Hostel Hub'] },
  'Data Structures & Algorithms': { level: 88, label: 'Advanced', concepts: 'Trees, Graphs, Sorting, Dynamic Programming, Big-O Analysis', projects: ['Algorithmic Problem Solving'] },
  'Problem Solving & Debugging': { level: 90, label: 'Advanced', concepts: 'Root-Cause Analysis, Profiling, Edge-Case Handling, Testing', projects: ['Production Debugging'] },
  'Software Design Principles': { level: 85, label: 'Proficient', concepts: 'SOLID Principles, Modular Architecture, Separation of Concerns', projects: ['Hostel Management Architecture'] },
  'Data Analysis (Python)': { level: 90, label: 'Advanced', concepts: 'Pandas, NumPy, Statistical Metrics, Clinical Data Cleaning', projects: ['AutoML Studio', 'Medical AI Research'] },
  'Data Visualization (Matplotlib, Pandas)': { level: 88, label: 'Advanced', concepts: 'Matplotlib, Seaborn, Histograms, Correlation Matrices, ROC Curves', projects: ['AutoML Studio'] },
  'Machine Learning Concepts': { level: 88, label: 'Advanced', concepts: 'Supervised Learning, Regression, Classification, R², MAE, RMSE', projects: ['AutoML Studio', 'Cancer Prediction'] },
  'Data Preprocessing': { level: 90, label: 'Advanced', concepts: 'Missing-value Imputation, One-Hot / Label Encoding, Feature Scaling', projects: ['AutoML Studio Pipeline'] },
  'Explainable AI & Health Analytics': { level: 84, label: 'Proficient', concepts: 'Feature Importance, Model Interpretability, Clinical Risk Decision Support', projects: ['Lung Cancer Risk Investigation'] },
  'HTML5 & CSS3': { level: 92, label: 'Advanced', concepts: 'Semantic Markup, Responsive Layouts, CSS Grid, Flexbox, Animations', projects: ['Web Applications'] },
  'React & Tailwind CSS': { level: 92, label: 'Advanced', concepts: 'Custom Hooks, Component Lifecycle, Utility-First Styling, State Management', projects: ['Green University Hostel Hub', 'Portfolio'] },
  'FastAPI & REST APIs': { level: 86, label: 'Advanced', concepts: 'Async Endpoints, Pydantic Models, OpenAPI Documentation, CORS', projects: ['AutoML Studio Backend'] },
  'Git & GitHub': { level: 90, label: 'Advanced', concepts: 'Version Control, Branching, PR Workflows, Merge Conflict Resolution', projects: ['All Code Repositories'] },
  'Visual Studio Code': { level: 92, label: 'Advanced', concepts: 'Debugging Configurations, Extensions, Workspaces, Integrated Terminal', projects: ['Daily Development'] },
  'Operating Systems & Architecture': { level: 82, label: 'Proficient', concepts: 'Process Scheduling, Memory Management, CPU Architecture, Concurrency', projects: ['Assembly & OS Studies'] },
  'Networking (IP Addressing, Routing, Socket)': { level: 85, label: 'Proficient', concepts: 'TCP/UDP Protocols, Socket Programming, Subnetting, Packet Routing', projects: ['TalkSpace Client-Server'] },
  'Cybersecurity & Ethical Hacking Concepts': { level: 78, label: 'Proficient', concepts: 'Network Vulnerabilities, Secure Coding, Authentication, Cryptography Basics', projects: ['Coursework & Security Labs'] },
};

export default function TechnicalSkillsSection({ categories, skills }: TechnicalSkillsSectionProps) {
  const { theme } = useTheme();
  // Interactive view modes: 'badges' | 'bars' | 'categorized'
  const [viewMode, setViewMode] = useState<'badges' | 'bars' | 'categorized'>('badges');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [levelFilter, setLevelFilter] = useState<'all' | 'advanced' | 'proficient'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'proficiency' | 'name' | 'default'>('proficiency');
  const [activeSkillModal, setActiveSkillModal] = useState<SkillItem | null>(null);

  // Enrich skill items with guaranteed level and labels
  const enrichedSkills = useMemo(() => {
    return skills.map((s) => {
      const fallback = DEFAULT_SKILL_LEVELS[s.name] || {
        level: 80,
        label: 'Proficient',
        concepts: 'Core computer science and engineering competency',
        projects: ['Academic & Software Projects']
      };

      const level = s.level ?? fallback.level;
      const level_label = s.level_label || (level >= 85 ? 'Advanced' : level >= 75 ? 'Proficient' : 'Intermediate');
      const concepts = s.concepts || fallback.concepts;
      const projects = s.projects && s.projects.length > 0 ? s.projects : fallback.projects;

      return {
        ...s,
        level,
        level_label,
        concepts,
        projects
      };
    });
  }, [skills]);

  // Lookup map for category names
  const categoryMap = useMemo(() => {
    const map = new Map<string, string>();
    categories.forEach((c) => map.set(c.id, c.name));
    return map;
  }, [categories]);

  // Filter & sort logic
  const filteredSkills = useMemo(() => {
    return enrichedSkills
      .filter((s) => {
        // Category filter
        if (selectedCategory !== 'all' && s.category_id !== selectedCategory) {
          return false;
        }

        // Tier filter
        if (levelFilter === 'advanced' && (s.level ?? 0) < 85) return false;
        if (levelFilter === 'proficient' && ((s.level ?? 0) < 75 || (s.level ?? 0) >= 85)) return false;

        // Search query filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const nameMatch = s.name.toLowerCase().includes(q);
          const conceptMatch = (s.concepts || '').toLowerCase().includes(q);
          const catName = (categoryMap.get(s.category_id) || '').toLowerCase();
          const catMatch = catName.includes(q);
          return nameMatch || conceptMatch || catMatch;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'proficiency') {
          return (b.level ?? 0) - (a.level ?? 0);
        }
        if (sortBy === 'name') {
          return a.name.localeCompare(b.name);
        }
        return (a.display_order ?? 0) - (b.display_order ?? 0);
      });
  }, [enrichedSkills, selectedCategory, levelFilter, searchQuery, sortBy, categoryMap]);

  // Statistics for top indicators
  const stats = useMemo(() => {
    const total = enrichedSkills.length;
    const advanced = enrichedSkills.filter((s) => (s.level ?? 0) >= 85).length;
    const proficient = enrichedSkills.filter((s) => (s.level ?? 0) >= 75 && (s.level ?? 0) < 85).length;
    const avg = total > 0 ? Math.round(enrichedSkills.reduce((acc, s) => acc + (s.level ?? 0), 0) / total) : 87;
    return { total, advanced, proficient, avg };
  }, [enrichedSkills]);

  return (
    <div className="space-y-10">
      {/* 1. Header Overview & Stats Strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <LiquidCard className="p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider opacity-80" style={{ color: 'var(--theme-text)' }}>
              Total Competencies
            </span>
            <div
              className="flex h-9 w-9 items-center justify-center rounded-xl border"
              style={{
                backgroundColor: 'var(--theme-bg)',
                borderColor: 'var(--theme-card-border)',
                color: 'var(--theme-accent)'
              }}
            >
              <Code2 className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-3xl sm:text-4xl font-extrabold" style={{ color: 'var(--theme-main)' }}>{stats.total}</p>
          <p className="mt-1 text-xs sm:text-sm opacity-75" style={{ color: 'var(--theme-text)' }}>Verified technical skillsets</p>
        </LiquidCard>

        <LiquidCard className="p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider opacity-80" style={{ color: 'var(--theme-text)' }}>
              Advanced Tier (85%+)
            </span>
            <div
              className="flex h-9 w-9 items-center justify-center rounded-xl border"
              style={{
                backgroundColor: 'var(--theme-bg)',
                borderColor: 'var(--theme-card-border)',
                color: 'var(--theme-accent)'
              }}
            >
              <Sparkles className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-3xl sm:text-4xl font-extrabold" style={{ color: 'var(--theme-main)' }}>{stats.advanced}</p>
          <p className="mt-1 text-xs sm:text-sm opacity-75" style={{ color: 'var(--theme-text)' }}>Production & research grade</p>
        </LiquidCard>

        <LiquidCard className="p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider opacity-80" style={{ color: 'var(--theme-text)' }}>
              Proficient Tier
            </span>
            <div
              className="flex h-9 w-9 items-center justify-center rounded-xl border"
              style={{
                backgroundColor: 'var(--theme-bg)',
                borderColor: 'var(--theme-card-border)',
                color: 'var(--theme-accent)'
              }}
            >
              <TrendingUp className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-3xl sm:text-4xl font-extrabold" style={{ color: 'var(--theme-main)' }}>{stats.proficient}</p>
          <p className="mt-1 text-xs sm:text-sm opacity-75" style={{ color: 'var(--theme-text)' }}>Core engineering competencies</p>
        </LiquidCard>

        <LiquidCard className="p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider opacity-80" style={{ color: 'var(--theme-text)' }}>
              Mean Proficiency
            </span>
            <div
              className="flex h-9 w-9 items-center justify-center rounded-xl border"
              style={{
                backgroundColor: 'var(--theme-bg)',
                borderColor: 'var(--theme-card-border)',
                color: 'var(--theme-accent)'
              }}
            >
              <BarChart3 className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-3xl sm:text-4xl font-extrabold" style={{ color: 'var(--theme-main)' }}>{stats.avg}%</p>
          <p className="mt-1 text-xs sm:text-sm opacity-75" style={{ color: 'var(--theme-text)' }}>Across full technical stack</p>
        </LiquidCard>
      </div>

      {/* 2. Interactive Control Bar: Search, Category Filters, View Switcher & Sorting */}
      <div
        className="rounded-3xl border p-5 sm:p-7 backdrop-blur-md shadow-xs"
        style={{
          backgroundColor: 'var(--theme-card-bg)',
          borderColor: 'var(--theme-card-border)',
          color: 'var(--theme-text)',
        }}
      >
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          {/* Search bar */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: 'var(--theme-sub)' }} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter skill (e.g. Python, React, OOP, Sockets)..."
              className="w-full rounded-2xl border pl-11 pr-10 py-2.5 text-sm sm:text-base font-medium focus:outline-hidden transition-all placeholder:opacity-60"
              style={{
                backgroundColor: 'var(--theme-bg)',
                borderColor: 'var(--theme-card-border)',
                color: 'var(--theme-text)',
              }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 opacity-70 hover:opacity-100 p-1"
                style={{ color: 'var(--theme-text)' }}
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Right controls: View Mode Switch & Sort */}
          <div className="flex flex-wrap items-center gap-3">
            {/* View Mode Switcher */}
            <div
              className="flex items-center rounded-2xl border p-1"
              style={{
                backgroundColor: 'var(--theme-bg)',
                borderColor: 'var(--theme-card-border)',
              }}
            >
              <button
                onClick={() => setViewMode('badges')}
                className={`flex items-center gap-2 rounded-xl px-3.5 py-1.5 text-xs sm:text-sm font-bold transition-all cursor-pointer`}
                style={{
                  backgroundColor: viewMode === 'badges' ? 'var(--theme-accent)' : 'transparent',
                  color: viewMode === 'badges' ? 'var(--theme-pill-text)' : 'var(--theme-text)',
                  opacity: viewMode === 'badges' ? 1 : 0.8,
                }}
              >
                <Grid className="h-4 w-4" />
                <span>Skill Badges</span>
              </button>

              <button
                onClick={() => setViewMode('bars')}
                className={`flex items-center gap-2 rounded-xl px-3.5 py-1.5 text-xs sm:text-sm font-bold transition-all cursor-pointer`}
                style={{
                  backgroundColor: viewMode === 'bars' ? 'var(--theme-accent)' : 'transparent',
                  color: viewMode === 'bars' ? 'var(--theme-pill-text)' : 'var(--theme-text)',
                  opacity: viewMode === 'bars' ? 1 : 0.8,
                }}
              >
                <BarChart3 className="h-4 w-4" />
                <span>Progress Bars</span>
              </button>

              <button
                onClick={() => setViewMode('categorized')}
                className={`flex items-center gap-2 rounded-xl px-3.5 py-1.5 text-xs sm:text-sm font-bold transition-all cursor-pointer`}
                style={{
                  backgroundColor: viewMode === 'categorized' ? 'var(--theme-accent)' : 'transparent',
                  color: viewMode === 'categorized' ? 'var(--theme-pill-text)' : 'var(--theme-text)',
                  opacity: viewMode === 'categorized' ? 1 : 0.8,
                }}
              >
                <Layers className="h-4 w-4" />
                <span>Categories</span>
              </button>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 text-xs sm:text-sm">
              <SlidersHorizontal className="h-4 w-4 opacity-75" style={{ color: 'var(--theme-sub)' }} />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="rounded-xl border px-3 py-1.5 text-xs sm:text-sm font-bold focus:outline-hidden cursor-pointer"
                style={{
                  backgroundColor: 'var(--theme-bg)',
                  borderColor: 'var(--theme-card-border)',
                  color: 'var(--theme-text)',
                }}
              >
                <option value="proficiency">Proficiency: Highest First</option>
                <option value="name">Alphabetical (A-Z)</option>
                <option value="default">Default Order</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Pills & Level Filter */}
        <div
          className="mt-5 pt-4 border-t flex flex-wrap items-center justify-between gap-3"
          style={{ borderColor: 'var(--theme-border)' }}
        >
          {/* Category filter pills */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setSelectedCategory('all')}
              className="rounded-full px-4 py-1 text-xs sm:text-sm font-bold transition-all cursor-pointer border shadow-2xs"
              style={{
                backgroundColor: selectedCategory === 'all' ? 'var(--theme-accent)' : 'var(--theme-bg)',
                color: selectedCategory === 'all' ? 'var(--theme-pill-text)' : 'var(--theme-text)',
                borderColor: selectedCategory === 'all' ? 'var(--theme-accent)' : 'var(--theme-card-border)',
                opacity: selectedCategory === 'all' ? 1 : 0.85,
              }}
            >
              All Domains ({enrichedSkills.length})
            </button>
            {categories.map((cat) => {
              const count = enrichedSkills.filter((s) => s.category_id === cat.id).length;
              const isSelected = selectedCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className="flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs sm:text-sm font-bold transition-all cursor-pointer border shadow-2xs"
                  style={{
                    backgroundColor: isSelected ? 'var(--theme-accent)' : 'var(--theme-bg)',
                    color: isSelected ? 'var(--theme-pill-text)' : 'var(--theme-text)',
                    borderColor: isSelected ? 'var(--theme-accent)' : 'var(--theme-card-border)',
                    opacity: isSelected ? 1 : 0.85,
                  }}
                >
                  <span>{cat.name}</span>
                  <span
                    className="text-[10px] px-1.5 py-0.5 rounded-full"
                    style={{
                      backgroundColor: isSelected ? 'rgba(0, 0, 0, 0.2)' : 'var(--theme-card-bg)',
                      color: isSelected ? 'inherit' : 'var(--theme-text)',
                      opacity: isSelected ? 1 : 0.8,
                    }}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Level filter */}
          <div className="flex items-center gap-1.5 text-xs font-semibold">
            <span className="opacity-70" style={{ color: 'var(--theme-text)' }}>Tier:</span>
            {(['all', 'advanced', 'proficient'] as const).map((tier) => {
              const isActive = levelFilter === tier;
              const labels = {
                all: 'All',
                advanced: 'Advanced (85%+)',
                proficient: 'Proficient (70-84%)'
              };
              return (
                <button
                  key={tier}
                  onClick={() => setLevelFilter(tier)}
                  className="rounded-lg px-2.5 py-1 transition-all cursor-pointer border"
                  style={{
                    backgroundColor: isActive ? 'var(--theme-accent)' : 'var(--theme-bg)',
                    color: isActive ? 'var(--theme-pill-text)' : 'var(--theme-text)',
                    borderColor: isActive ? 'var(--theme-accent)' : 'var(--theme-card-border)',
                    fontWeight: isActive ? 800 : 600,
                  }}
                >
                  {labels[tier]}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. VISUALIZATION CONTENT */}
      {filteredSkills.length === 0 ? (
        <div
          className="rounded-3xl border border-dashed p-12 text-center"
          style={{
            backgroundColor: 'var(--theme-card-bg)',
            borderColor: 'var(--theme-card-border)',
            color: 'var(--theme-text)',
          }}
        >
          <p className="text-lg font-bold" style={{ color: 'var(--theme-main)' }}>No skills match your current search or filter.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
              setLevelFilter('all');
            }}
            className="mt-4 btn text-sm font-bold px-5 py-2"
            style={{
              backgroundColor: 'var(--theme-accent)',
              color: 'var(--theme-pill-text)',
              borderColor: 'var(--theme-accent)',
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          {/* MODE A: Skill Badges Grid View */}
          {viewMode === 'badges' && (
            <motion.div
              layout
              className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4"
            >
              <AnimatePresence mode="popLayout">
                {filteredSkills.map((skill, idx) => {
                  const meta = CATEGORY_META[skill.category_id] || DEFAULT_META;
                  const Icon = meta.icon;
                  const catName = categoryMap.get(skill.category_id) || 'Competency';
                  const isHigh = (skill.level ?? 0) >= 88;

                  return (
                    <motion.div
                      layout
                      key={skill.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.25, delay: Math.min(idx * 0.02, 0.3) }}
                    >
                      <div
                        onClick={() => setActiveSkillModal(skill)}
                        className="group relative flex flex-col justify-between h-full rounded-2xl border p-4 sm:p-5 transition-all duration-300 cursor-pointer shadow-xs hover:shadow-md hover:scale-[1.01]"
                        style={{
                          backgroundColor: 'var(--theme-card-bg)',
                          borderColor: isHigh
                            ? (theme.isDark ? 'var(--theme-accent)' : 'var(--theme-card-border)')
                            : 'var(--theme-card-border)',
                          color: 'var(--theme-text)',
                        }}
                      >
                        {/* Top: Icon + Level Badge */}
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider truncate"
                              style={{
                                color: theme.isDark ? 'var(--theme-accent)' : 'var(--theme-main)',
                              }}
                            >
                              <Icon className="h-3.5 w-3.5 shrink-0" />
                              <span className="truncate">{catName}</span>
                            </span>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <span
                                className="rounded-full px-2.5 py-0.5 text-xs font-black tracking-tight border shadow-2xs"
                                style={{
                                  backgroundColor: (skill.level ?? 0) >= 85
                                    ? (theme.isDark ? 'var(--theme-accent)' : 'var(--theme-main)')
                                    : 'var(--theme-bg)',
                                  color: (skill.level ?? 0) >= 85
                                    ? (theme.isDark ? 'var(--theme-pill-text)' : '#ffffff')
                                    : 'var(--theme-text)',
                                  borderColor: (skill.level ?? 0) >= 85
                                    ? (theme.isDark ? 'var(--theme-accent)' : 'var(--theme-main)')
                                    : 'var(--theme-card-border)',
                                }}
                              >
                                {skill.level}%
                              </span>
                            </div>
                          </div>

                          {/* Skill Name */}
                          <h4
                            className="mt-2.5 text-base sm:text-lg font-black transition-colors leading-snug group-hover:underline"
                            style={{ color: 'var(--theme-main)' }}
                          >
                            {skill.name}
                          </h4>

                          {/* Brief Key Concept */}
                          {skill.concepts && (
                            <p
                              className="mt-1.5 text-xs line-clamp-2 leading-relaxed opacity-85"
                              style={{ color: 'var(--theme-text)' }}
                            >
                              {skill.concepts}
                            </p>
                          )}
                        </div>

                        {/* Bottom: Progress Bar & Level Label Indicator */}
                        <div
                          className="mt-4 pt-3 border-t"
                          style={{ borderColor: 'var(--theme-border)' }}
                        >
                          <div className="flex items-center justify-between text-[11px] font-bold mb-1.5">
                            <span className="opacity-80" style={{ color: 'var(--theme-text)' }}>
                              {skill.level_label}
                            </span>
                            <span
                              className="font-extrabold group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5"
                              style={{
                                color: theme.isDark ? 'var(--theme-accent)' : 'var(--theme-main)',
                              }}
                            >
                              Inspect <ChevronRight className="h-3 w-3" />
                            </span>
                          </div>

                          {/* Micro Progress Bar */}
                          <div
                            className="h-1.5 w-full overflow-hidden rounded-full"
                            style={{ backgroundColor: 'rgba(128, 128, 128, 0.25)' }}
                          >
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${skill.level}%` }}
                              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                              className={`h-full rounded-full bg-gradient-to-r ${meta.barGradient}`}
                            />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}

          {/* MODE B: Full Progress Bars View */}
          {viewMode === 'bars' && (
            <motion.div
              layout
              className="grid gap-5 lg:gap-6 lg:grid-cols-2"
            >
              <AnimatePresence mode="popLayout">
                {filteredSkills.map((skill, idx) => {
                  const meta = CATEGORY_META[skill.category_id] || DEFAULT_META;
                  const Icon = meta.icon;
                  const catName = categoryMap.get(skill.category_id) || 'Competency';

                  return (
                    <motion.div
                      layout
                      key={skill.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.25, delay: Math.min(idx * 0.02, 0.3) }}
                    >
                      <div
                        onClick={() => setActiveSkillModal(skill)}
                        className="group relative rounded-2xl border p-5 sm:p-6 transition-all duration-300 hover:shadow-md cursor-pointer"
                        style={{
                          backgroundColor: 'var(--theme-card-bg)',
                          borderColor: 'var(--theme-card-border)',
                          color: 'var(--theme-text)',
                        }}
                      >
                        {/* Header: Name, Category, Percentage Badge */}
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span
                                className="flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider border"
                                style={{
                                  backgroundColor: 'var(--theme-bg)',
                                  borderColor: 'var(--theme-card-border)',
                                  color: 'var(--theme-accent)',
                                }}
                              >
                                <Icon className="h-3 w-3" />
                                {catName}
                              </span>
                              <span
                                className="rounded-full px-2 py-0.5 text-[11px] font-extrabold"
                                style={{
                                  backgroundColor: 'var(--theme-accent)',
                                  color: 'var(--theme-pill-text)',
                                }}
                              >
                                {skill.level_label}
                              </span>
                            </div>

                            <h4
                              className="mt-2 text-lg sm:text-xl font-black group-hover:underline transition-colors"
                              style={{ color: 'var(--theme-main)' }}
                            >
                              {skill.name}
                            </h4>
                          </div>

                          <div className="text-right">
                            <span
                              className="text-2xl sm:text-3xl font-black tracking-tight"
                              style={{ color: 'var(--theme-main)' }}
                            >
                              {skill.level}
                              <span className="text-base ml-0.5" style={{ color: 'var(--theme-accent)' }}>%</span>
                            </span>
                          </div>
                        </div>

                        {/* Interactive Animated Progress Bar */}
                        <div className="mt-4">
                          <div
                            className="relative h-3 w-full overflow-hidden rounded-full p-0.5"
                            style={{ backgroundColor: 'rgba(128, 128, 128, 0.25)' }}
                          >
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${skill.level}%` }}
                              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                              className={`h-full rounded-full bg-gradient-to-r ${meta.barGradient} relative shadow-xs`}
                            >
                              <span className="absolute right-0 top-0 h-full w-2 rounded-r-full bg-white/70 animate-pulse" />
                            </motion.div>
                          </div>
                        </div>

                        {/* Detail footer: Concepts & Project tags */}
                        <div
                          className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs opacity-85"
                          style={{ color: 'var(--theme-text)' }}
                        >
                          <span className="font-medium truncate max-w-[280px]">
                            {skill.concepts}
                          </span>
                          {skill.projects && skill.projects.length > 0 && (
                            <span
                              className="rounded-md px-2 py-0.5 text-[11px] font-bold border"
                              style={{
                                backgroundColor: 'var(--theme-bg)',
                                borderColor: 'var(--theme-card-border)',
                                color: 'var(--theme-accent)',
                              }}
                            >
                              {skill.projects[0]}
                            </span>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}

          {/* MODE C: Categorized View (Domain Cards with nested skill proficiency list) */}
          {viewMode === 'categorized' && (
            <div className="space-y-8">
              {categories
                .filter((cat) => selectedCategory === 'all' || selectedCategory === cat.id)
                .map((cat) => {
                  const meta = CATEGORY_META[cat.id] || DEFAULT_META;
                  const Icon = meta.icon;
                  const catSkills = filteredSkills.filter((s) => s.category_id === cat.id);

                  if (catSkills.length === 0) return null;

                  return (
                    <LiquidCard key={cat.id} className="p-6 sm:p-8">
                      {/* Domain Header */}
                      <div
                        className="flex flex-wrap items-center justify-between gap-4 border-b pb-5"
                        style={{ borderColor: 'var(--theme-border)' }}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="flex h-11 w-11 items-center justify-center rounded-2xl border shadow-xs"
                            style={{
                              backgroundColor: 'var(--theme-bg)',
                              borderColor: 'var(--theme-card-border)',
                              color: 'var(--theme-accent)',
                            }}
                          >
                            <Icon className="h-6 w-6" />
                          </div>
                          <div>
                            <h3
                              className="text-xl sm:text-2xl font-extrabold"
                              style={{ color: 'var(--theme-main)' }}
                            >
                              {cat.name}
                            </h3>
                            <p
                              className="text-xs sm:text-sm opacity-80"
                              style={{ color: 'var(--theme-sub)' }}
                            >
                              {catSkills.length} Core Technical Disciplines
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold opacity-80" style={{ color: 'var(--theme-text)' }}>Domain Average:</span>
                          <span
                            className="rounded-full px-3 py-1 text-sm font-extrabold"
                            style={{
                              backgroundColor: 'var(--theme-accent)',
                              color: 'var(--theme-pill-text)',
                            }}
                          >
                            {Math.round(catSkills.reduce((a, b) => a + (b.level ?? 0), 0) / catSkills.length)}%
                          </span>
                        </div>
                      </div>

                      {/* Domain Skills Grid */}
                      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {catSkills.map((s) => (
                          <div
                            key={s.id}
                            onClick={() => setActiveSkillModal(s)}
                            className="group rounded-xl border p-4 transition-all hover:shadow-sm cursor-pointer"
                            style={{
                              backgroundColor: 'var(--theme-bg)',
                              borderColor: 'var(--theme-card-border)',
                              color: 'var(--theme-text)',
                            }}
                          >
                            <div className="flex items-center justify-between">
                              <strong
                                className="text-base font-bold group-hover:underline"
                                style={{ color: 'var(--theme-main)' }}
                              >
                                {s.name}
                              </strong>
                              <span
                                className="font-mono text-sm font-black"
                                style={{ color: 'var(--theme-accent)' }}
                              >
                                {s.level}%
                              </span>
                            </div>

                            <div
                              className="mt-2.5 h-2 w-full overflow-hidden rounded-full"
                              style={{ backgroundColor: 'rgba(128, 128, 128, 0.25)' }}
                            >
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${s.level}%` }}
                                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                className={`h-full rounded-full bg-gradient-to-r ${meta.barGradient}`}
                              />
                            </div>

                            <p
                              className="mt-2 text-xs truncate font-medium opacity-80"
                              style={{ color: 'var(--theme-text)' }}
                            >
                              {s.concepts}
                            </p>
                          </div>
                        ))}
                      </div>
                    </LiquidCard>
                  );
                })}
            </div>
          )}
        </>
      )}

      {/* 5. Development Workflow Pipeline */}
      <div
        className="rounded-3xl border p-6 sm:p-8 flex flex-wrap items-center justify-between gap-5 text-sm sm:text-base"
        style={{
          backgroundColor: 'var(--theme-card-bg)',
          borderColor: 'var(--theme-card-border)',
          color: 'var(--theme-text)',
        }}
      >
        <div>
          <strong className="block text-lg sm:text-xl font-extrabold" style={{ color: 'var(--theme-main)' }}>
            Integrated Development Stack & Pipeline
          </strong>
          <span className="text-sm opacity-80" style={{ color: 'var(--theme-sub)' }}>
            Continuous engineering workflow across machine learning, software engineering, and web development
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 font-mono font-semibold text-xs sm:text-sm">
          <span
            className="px-3.5 py-1.5 rounded-xl border"
            style={{
              backgroundColor: 'var(--theme-bg)',
              borderColor: 'var(--theme-card-border)',
              color: 'var(--theme-text)',
            }}
          >
            VS Code
          </span>
          <span className="opacity-60">→</span>
          <span
            className="px-3.5 py-1.5 rounded-xl border"
            style={{
              backgroundColor: 'var(--theme-bg)',
              borderColor: 'var(--theme-card-border)',
              color: 'var(--theme-text)',
            }}
          >
            Git & GitHub
          </span>
          <span className="opacity-60">→</span>
          <span
            className="px-3.5 py-1.5 rounded-xl border"
            style={{
              backgroundColor: 'var(--theme-bg)',
              borderColor: 'var(--theme-card-border)',
              color: 'var(--theme-text)',
            }}
          >
            Python / Java / React
          </span>
          <span className="opacity-60">→</span>
          <span
            className="px-3.5 py-1.5 rounded-xl border"
            style={{
              backgroundColor: 'var(--theme-bg)',
              borderColor: 'var(--theme-card-border)',
              color: 'var(--theme-text)',
            }}
          >
            FastAPI & Supabase
          </span>
          <span className="opacity-60">→</span>
          <span
            className="px-3.5 py-1.5 rounded-xl border"
            style={{
              backgroundColor: 'var(--theme-bg)',
              borderColor: 'var(--theme-card-border)',
              color: 'var(--theme-text)',
            }}
          >
            Netlify & Render
          </span>
        </div>
      </div>

      {/* 6. Interactive Skill Detail Modal */}
      <AnimatePresence>
        {activeSkillModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-xl overflow-hidden rounded-3xl border p-6 sm:p-8 shadow-2xl"
              style={{
                backgroundColor: 'var(--theme-bg)',
                borderColor: 'var(--theme-card-border)',
                color: 'var(--theme-text)',
              }}
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveSkillModal(null)}
                className="absolute right-5 top-5 rounded-full p-2 opacity-75 hover:opacity-100 hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Modal Header */}
              <div className="flex items-start gap-4">
                <div
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border"
                  style={{
                    backgroundColor: 'var(--theme-card-bg)',
                    borderColor: 'var(--theme-card-border)',
                    color: 'var(--theme-accent)',
                  }}
                >
                  <Code2 className="h-7 w-7" />
                </div>
                <div>
                  <span
                    className="text-xs font-bold uppercase tracking-wider"
                    style={{ color: 'var(--theme-accent)' }}
                  >
                    {categoryMap.get(activeSkillModal.category_id) || 'Technical Competency'}
                  </span>
                  <h3
                    className="text-2xl sm:text-3xl font-black mt-0.5"
                    style={{ color: 'var(--theme-main)' }}
                  >
                    {activeSkillModal.name}
                  </h3>
                </div>
              </div>

              {/* Gauge & Metrics */}
              <div
                className="mt-6 rounded-2xl border p-5"
                style={{
                  backgroundColor: 'var(--theme-card-bg)',
                  borderColor: 'var(--theme-card-border)',
                }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider opacity-75">
                      Proficiency Level
                    </span>
                    <p
                      className="text-3xl font-extrabold mt-0.5"
                      style={{ color: 'var(--theme-main)' }}
                    >
                      {activeSkillModal.level}%
                    </p>
                    <span
                      className="inline-block mt-1 rounded-full px-3 py-0.5 text-xs font-extrabold border"
                      style={{
                        backgroundColor: 'var(--theme-bg)',
                        borderColor: 'var(--theme-card-border)',
                        color: 'var(--theme-accent)',
                      }}
                    >
                      {activeSkillModal.level_label}
                    </span>
                  </div>

                  {/* Circular visual gauge */}
                  <div className="relative flex h-20 w-20 items-center justify-center">
                    <svg className="h-full w-full -rotate-90" viewBox="0 0 36 36">
                      <path
                        style={{ stroke: 'rgba(128, 128, 128, 0.25)' }}
                        strokeWidth="3.5"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path
                        style={{ stroke: 'var(--theme-accent)' }}
                        strokeDasharray={`${activeSkillModal.level}, 100`}
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                    </svg>
                    <span
                      className="absolute font-mono text-sm font-extrabold"
                      style={{ color: 'var(--theme-main)' }}
                    >
                      {activeSkillModal.level}%
                    </span>
                  </div>
                </div>

                {/* Progress bar */}
                <div
                  className="mt-4 h-2.5 w-full overflow-hidden rounded-full"
                  style={{ backgroundColor: 'rgba(128, 128, 128, 0.25)' }}
                >
                  <div
                    style={{
                      width: `${activeSkillModal.level}%`,
                      backgroundColor: 'var(--theme-accent)'
                    }}
                    className="h-full rounded-full"
                  />
                </div>
              </div>

              {/* Concepts & Knowledge Domain */}
              {activeSkillModal.concepts && (
                <div className="mt-5">
                  <h4
                    className="text-xs font-bold uppercase tracking-wider mb-2 opacity-80"
                    style={{ color: 'var(--theme-text)' }}
                  >
                    Key Topics & Methodologies
                  </h4>
                  <div
                    className="rounded-xl border p-4 text-sm font-medium leading-relaxed"
                    style={{
                      backgroundColor: 'var(--theme-card-bg)',
                      borderColor: 'var(--theme-card-border)',
                      color: 'var(--theme-text)',
                    }}
                  >
                    {activeSkillModal.concepts}
                  </div>
                </div>
              )}

              {/* Projects Where Applied */}
              {activeSkillModal.projects && activeSkillModal.projects.length > 0 && (
                <div className="mt-5">
                  <h4
                    className="text-xs font-bold uppercase tracking-wider mb-2 opacity-80"
                    style={{ color: 'var(--theme-text)' }}
                  >
                    Applied in Real-World Work & Research
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeSkillModal.projects.map((proj, pIdx) => (
                      <span
                        key={pIdx}
                        className="flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold shadow-2xs"
                        style={{
                          backgroundColor: 'var(--theme-card-bg)',
                          borderColor: 'var(--theme-card-border)',
                          color: 'var(--theme-text)',
                        }}
                      >
                        <FolderGit2 className="h-3.5 w-3.5" style={{ color: 'var(--theme-accent)' }} />
                        {proj}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Close Action */}
              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setActiveSkillModal(null)}
                  className="btn text-sm font-bold px-6 py-2.5 shadow-sm"
                  style={{
                    backgroundColor: 'var(--theme-accent)',
                    color: 'var(--theme-pill-text)',
                    borderColor: 'var(--theme-accent)',
                  }}
                >
                  Done
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
