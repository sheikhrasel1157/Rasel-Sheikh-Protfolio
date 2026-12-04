import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FolderGit2, 
  ExternalLink, 
  Github, 
  Sparkles, 
  Maximize2, 
  X, 
  Search, 
  Filter, 
  Layers, 
  RefreshCw, 
  Code2, 
  Calendar, 
  User, 
  AlertCircle 
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Project } from '../lib/mockData';

// Fallback high-resolution images tailored to specific project domains
const DEFAULT_FALLBACK_IMAGES: Record<string, string> = {
  hostel: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1000&auto=format&fit=crop&q=80',
  chat: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1000&auto=format&fit=crop&q=80',
  automl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&auto=format&fit=crop&q=80',
  bus: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1000&auto=format&fit=crop&q=80',
  attendance: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1000&auto=format&fit=crop&q=80',
  assembly: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1000&auto=format&fit=crop&q=80',
  default: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1000&auto=format&fit=crop&q=80',
};

function getProjectFallbackImage(project: Partial<Project>): string {
  const text = `${project.title || ''} ${project.category || ''} ${project.slug || ''}`.toLowerCase();
  if (text.includes('hostel') || text.includes('university') || text.includes('management')) {
    return DEFAULT_FALLBACK_IMAGES.hostel;
  }
  if (text.includes('chat') || text.includes('socket') || text.includes('mail') || text.includes('talk')) {
    return DEFAULT_FALLBACK_IMAGES.chat;
  }
  if (text.includes('automl') || text.includes('machine learning') || text.includes('data')) {
    return DEFAULT_FALLBACK_IMAGES.automl;
  }
  if (text.includes('bus') || text.includes('transit') || text.includes('reservation')) {
    return DEFAULT_FALLBACK_IMAGES.bus;
  }
  if (text.includes('attendance') || text.includes('automation')) {
    return DEFAULT_FALLBACK_IMAGES.attendance;
  }
  if (text.includes('shopping') || text.includes('assembly') || text.includes('8086')) {
    return DEFAULT_FALLBACK_IMAGES.assembly;
  }
  return DEFAULT_FALLBACK_IMAGES.default;
}

export interface ProjectsProps {
  searchQuery?: string;
  limit?: number;
  featuredOnly?: boolean;
  className?: string;
  showFilters?: boolean;
  onProjectClick?: (project: Project) => void;
}

export default function Projects({
  searchQuery = '',
  limit,
  featuredOnly = false,
  className = '',
  showFilters = true,
  onProjectClick,
}: ProjectsProps) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [localSearch, setLocalSearch] = useState<string>('');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);
  const [failedImageIds, setFailedImageIds] = useState<Record<string, boolean>>({});

  // Fetch projects from Supabase
  const fetchProjects = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      let query = supabase.from('projects').select('*');
      if (typeof query.order === 'function') {
        try {
          query = query.order('display_order', { ascending: true });
        } catch {
          // fallback order
        }
      }

      const res: any = await query;
      const { data, error: sbError } = res || {};

      if (sbError) {
        throw new Error(sbError.message || 'Failed to fetch projects from Supabase');
      }

      const fetchedList: Project[] = (data || []).map((p: any) => ({
        ...p,
        image_url: p.image_url || getProjectFallbackImage(p),
      }));

      setProjects(fetchedList);
    } catch (err: any) {
      console.error('Error fetching portfolio projects from Supabase:', err);
      setError(err?.message || 'Could not load projects from Supabase.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial fetch and subscribe to data change events
  useEffect(() => {
    fetchProjects();

    const handleDataChange = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (!customEvent.detail || customEvent.detail.table === 'projects' || customEvent.detail.table === 'all') {
        fetchProjects();
      }
    };

    window.addEventListener('portfolio_data_changed', handleDataChange);
    window.addEventListener('storage', handleDataChange);

    return () => {
      window.removeEventListener('portfolio_data_changed', handleDataChange);
      window.removeEventListener('storage', handleDataChange);
    };
  }, [fetchProjects]);

  // Handle ESC key for modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeModalProject) {
        setActiveModalProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModalProject]);

  // Compute category list for filter tabs
  const categories = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => {
      if (p.category) {
        set.add(p.category.trim());
      }
    });
    return ['All', ...Array.from(set)];
  }, [projects]);

  // Combine parent search query and component local search query
  const effectiveSearch = (searchQuery || localSearch).trim().toLowerCase();

  // Filter and sort projects
  const filteredProjects = useMemo(() => {
    let list = projects.filter((item) => item.published !== false);

    if (featuredOnly) {
      list = list.filter((item) => item.featured);
    }

    if (selectedCategory !== 'All') {
      list = list.filter((item) => item.category?.trim() === selectedCategory);
    }

    if (effectiveSearch) {
      list = list.filter((item) => {
        const titleMatch = item.title?.toLowerCase().includes(effectiveSearch);
        const descMatch = (item.short_description || item.full_description || '')
          .toLowerCase()
          .includes(effectiveSearch);
        const catMatch = item.category?.toLowerCase().includes(effectiveSearch);
        const techMatch = item.technologies?.some((t) => t.toLowerCase().includes(effectiveSearch));
        const roleMatch = item.role?.toLowerCase().includes(effectiveSearch);
        return titleMatch || descMatch || catMatch || techMatch || roleMatch;
      });
    }

    if (limit && limit > 0) {
      list = list.slice(0, limit);
    }

    return list;
  }, [projects, featuredOnly, selectedCategory, effectiveSearch, limit]);

  const handleImageError = (projectId: string) => {
    setFailedImageIds((prev) => ({ ...prev, [projectId]: true }));
  };

  const openProjectModal = (project: Project) => {
    if (onProjectClick) {
      onProjectClick(project);
    } else {
      setActiveModalProject(project);
    }
  };

  return (
    <div className={`w-full ${className}`}>
      {/* Optional Filter bar & Search */}
      {showFilters && (
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Category tabs */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 mr-1" style={{ color: 'var(--theme-sub)' }}>
                <Filter className="w-3.5 h-3.5" /> Filter:
              </span>
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                const count = cat === 'All'
                  ? projects.length
                  : projects.filter((p) => p.category?.trim() === cat).length;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-xs sm:text-sm px-3.5 py-1.5 rounded-full border transition-all duration-200 cursor-pointer flex items-center gap-1.5 font-semibold ${
                      isActive
                        ? 'shadow-xs font-bold scale-[1.02]'
                        : 'hover:opacity-90'
                    }`}
                    style={{
                      backgroundColor: isActive ? 'var(--theme-accent)' : 'var(--theme-card-bg)',
                      borderColor: isActive ? 'var(--theme-accent)' : 'var(--theme-card-border)',
                      color: isActive ? 'var(--theme-pill-text)' : 'var(--theme-text)',
                    }}
                  >
                    <span>{cat}</span>
                    <span 
                      className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                        isActive ? 'bg-black/20 text-white' : 'opacity-70 bg-current/10'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Quick in-component search input (if parent doesn't provide external search) */}
            {!searchQuery && (
              <div className="relative w-full md:w-64">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 opacity-50 pointer-events-none" />
                <input
                  type="text"
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  placeholder="Filter by tech or title..."
                  className="w-full text-xs sm:text-sm pl-9 pr-8 py-2 rounded-xl border focus:outline-none transition-all"
                  style={{
                    backgroundColor: 'var(--theme-card-bg)',
                    borderColor: 'var(--theme-card-border)',
                    color: 'var(--theme-text)',
                  }}
                />
                {localSearch && (
                  <button
                    onClick={() => setLocalSearch('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 opacity-60 hover:opacity-100"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Active search query feedback */}
          {effectiveSearch && (
            <div className="flex items-center justify-between text-xs sm:text-sm font-mono pt-1">
              <span style={{ color: 'var(--theme-sub)' }}>
                Showing {filteredProjects.length} results matching "{effectiveSearch}"
              </span>
              <button
                onClick={() => {
                  setLocalSearch('');
                  setSelectedCategory('All');
                }}
                className="font-bold underline hover:opacity-80"
                style={{ color: 'var(--theme-accent)' }}
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      )}

      {/* Loading Skeleton State */}
      {loading && (
        <div className="grid gap-6 sm:gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="rounded-2xl border overflow-hidden p-6 animate-pulse flex flex-col justify-between"
              style={{
                backgroundColor: 'var(--theme-card-bg)',
                borderColor: 'var(--theme-card-border)',
              }}
            >
              <div>
                <div className="w-full aspect-[16/10] rounded-xl bg-current/10 mb-5" />
                <div className="h-4 w-28 bg-current/15 rounded-md mb-2" />
                <div className="h-7 w-3/4 bg-current/20 rounded-md mb-4" />
                <div className="h-4 w-full bg-current/10 rounded-md mb-2" />
                <div className="h-4 w-5/6 bg-current/10 rounded-md" />
              </div>
              <div className="mt-6 pt-4 border-t flex gap-2 border-current/10">
                <div className="h-6 w-16 bg-current/10 rounded-full" />
                <div className="h-6 w-20 bg-current/10 rounded-full" />
                <div className="h-6 w-14 bg-current/10 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Error State */}
      {!loading && error && (
        <div
          className="p-6 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{
            backgroundColor: 'var(--theme-card-bg)',
            borderColor: 'var(--theme-card-border)',
          }}
        >
          <div className="flex items-center gap-3">
            <AlertCircle className="w-6 h-6 text-red-400 shrink-0" />
            <div>
              <p className="font-bold text-sm" style={{ color: 'var(--theme-main)' }}>
                Could not load portfolio projects
              </p>
              <p className="text-xs opacity-75">{error}</p>
            </div>
          </div>
          <button
            onClick={fetchProjects}
            className="btn text-xs sm:text-sm py-2 px-4 font-bold flex items-center gap-2 shrink-0 cursor-pointer"
            style={{
              backgroundColor: 'var(--theme-accent)',
              color: 'var(--theme-pill-text)',
            }}
          >
            <RefreshCw className="w-3.5 h-3.5" /> Retry Fetch
          </button>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && filteredProjects.length === 0 && (
        <div
          className="text-center py-16 px-4 rounded-2xl border"
          style={{
            backgroundColor: 'var(--theme-card-bg)',
            borderColor: 'var(--theme-card-border)',
          }}
        >
          <FolderGit2 className="w-12 h-12 mx-auto mb-3 opacity-40" />
          <h4 className="text-lg font-bold" style={{ color: 'var(--theme-main)' }}>
            No portfolio projects found
          </h4>
          <p className="text-sm opacity-70 mt-1 max-w-md mx-auto">
            {effectiveSearch
              ? `No items match the query "${effectiveSearch}". Try broadening your search or clearing active filters.`
              : 'No projects have been published yet.'}
          </p>
          {(effectiveSearch || selectedCategory !== 'All') && (
            <button
              onClick={() => {
                setLocalSearch('');
                setSelectedCategory('All');
              }}
              className="mt-4 text-xs font-bold underline hover:opacity-80"
              style={{ color: 'var(--theme-accent)' }}
            >
              Clear all filters
            </button>
          )}
        </div>
      )}

      {/* Responsive Grid Layout */}
      {!loading && !error && filteredProjects.length > 0 && (
        <div className="grid gap-6 sm:gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project, idx) => {
            const hasFailed = failedImageIds[project.id];
            const displayImage = hasFailed
              ? getProjectFallbackImage(project)
              : project.image_url || getProjectFallbackImage(project);

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.3) }}
                className="group relative rounded-2xl border backdrop-blur-md overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                style={{
                  backgroundColor: 'var(--theme-card-bg)',
                  borderColor: 'var(--theme-card-border)',
                  color: 'var(--theme-text)',
                }}
              >
                {/* Top Subtle Glow Accent Line */}
                <div
                  className="absolute top-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
                  style={{
                    background: `linear-gradient(90deg, transparent, var(--theme-accent), transparent)`,
                  }}
                />

                {/* Picture Section with Hover Zoom & Action Overlay */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/10">
                  <img
                    src={displayImage}
                    alt={project.title}
                    loading="lazy"
                    onError={() => handleImageError(project.id)}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108 group-hover:brightness-105"
                  />

                  {/* High contrast gradient scrim for text readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/20 opacity-60 group-hover:opacity-75 transition-opacity duration-300" />

                  {/* Top Badges: Index Number & Category */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10 pointer-events-none">
                    <span
                      className="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold tracking-wider backdrop-blur-md shadow-xs border border-white/20 text-white"
                      style={{ backgroundColor: 'rgba(0, 0, 0, 0.55)' }}
                    >
                      0{idx + 1}
                    </span>

                    <div className="flex items-center gap-1.5">
                      {project.featured && (
                        <span
                          className="px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide backdrop-blur-md flex items-center gap-1 shadow-sm border border-amber-400/30 text-amber-300 bg-amber-950/70"
                        >
                          <Sparkles className="w-3 h-3 fill-amber-300" /> Featured
                        </span>
                      )}
                      {project.year && (
                        <span
                          className="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold backdrop-blur-md text-white/90 border border-white/20"
                          style={{ backgroundColor: 'rgba(0, 0, 0, 0.55)' }}
                        >
                          {project.year}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Hover Action Toolbar: Quick View & Links */}
                  <div className="absolute inset-0 flex items-center justify-center gap-2.5 opacity-0 group-hover:opacity-100 transition-all duration-300 z-20 backdrop-blur-[2px] bg-black/30">
                    <button
                      onClick={() => openProjectModal(project)}
                      className="btn text-xs font-bold py-2 px-3.5 rounded-xl shadow-lg flex items-center gap-1.5 cursor-pointer transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:scale-105"
                      style={{
                        backgroundColor: 'var(--theme-accent)',
                        color: 'var(--theme-pill-text)',
                      }}
                      title="Inspect project details & full description"
                    >
                      <Maximize2 className="w-3.5 h-3.5" /> Details
                    </button>
                    {project.live_url && (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noreferrer"
                        className="btn text-xs font-bold py-2 px-3.5 rounded-xl shadow-lg flex items-center gap-1.5 cursor-pointer transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:scale-105 bg-white/95 text-gray-900 hover:bg-white"
                        title="Open live website"
                      >
                        <ExternalLink className="w-3.5 h-3.5" /> Demo
                      </a>
                    )}
                    {project.github_url && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noreferrer"
                        className="btn text-xs font-bold py-2 px-3.5 rounded-xl shadow-lg flex items-center gap-1.5 cursor-pointer transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:scale-105 bg-black/80 text-white hover:bg-black border border-white/20"
                        title="View GitHub repository"
                      >
                        <Github className="w-3.5 h-3.5" /> Code
                      </a>
                    )}
                  </div>

                  {/* Bottom Category pill inside picture frame */}
                  <div className="absolute bottom-3 left-3.5 z-10 pointer-events-none">
                    <span className="text-[11px] font-bold tracking-wide uppercase px-2.5 py-0.5 rounded-md bg-black/60 text-white/90 backdrop-blur-sm border border-white/10">
                      {project.category || 'Software Project'}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Title */}
                    <h3
                      onClick={() => openProjectModal(project)}
                      className="text-xl sm:text-2xl font-extrabold tracking-tight cursor-pointer hover:underline transition-colors line-clamp-2 leading-snug"
                      style={{ color: 'var(--theme-main)' }}
                    >
                      {project.title}
                    </h3>

                    {/* Role badge if available */}
                    {project.role && (
                      <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--theme-sub)' }}>
                        <User className="w-3.5 h-3.5 opacity-70" />
                        <span>Role: {project.role}</span>
                      </div>
                    )}

                    {/* Short Description */}
                    <p className="mt-3 text-sm sm:text-base opacity-85 leading-relaxed line-clamp-3 font-normal">
                      {project.short_description || project.full_description}
                    </p>
                  </div>

                  {/* Tech stack badges & action footer */}
                  <div className="mt-6 pt-4 border-t flex flex-col gap-3.5" style={{ borderColor: 'var(--theme-border)' }}>
                    {project.technologies && project.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border px-2.5 py-0.5 text-xs font-medium transition-all group-hover:border-[var(--theme-accent)]/40"
                            style={{
                              backgroundColor: 'var(--theme-bg)',
                              borderColor: 'var(--theme-card-border)',
                              color: 'var(--theme-text)',
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 5 && (
                          <span
                            className="rounded-lg border px-2 py-0.5 text-[11px] font-mono opacity-70"
                            style={{
                              backgroundColor: 'var(--theme-bg)',
                              borderColor: 'var(--theme-card-border)',
                            }}
                          >
                            +{project.technologies.length - 5}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Footer Links & Quick Inspect button */}
                    <div className="flex items-center justify-between pt-1">
                      <button
                        onClick={() => openProjectModal(project)}
                        className="text-xs sm:text-sm font-bold underline hover:opacity-80 cursor-pointer flex items-center gap-1"
                        style={{ color: 'var(--theme-accent)' }}
                      >
                        Inspect Details ↗
                      </button>

                      <div className="flex items-center gap-2">
                        {project.github_url && (
                          <a
                            href={project.github_url}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1.5 rounded-lg border hover:scale-105 transition-transform"
                            style={{
                              backgroundColor: 'var(--theme-bg)',
                              borderColor: 'var(--theme-card-border)',
                              color: 'var(--theme-text)',
                            }}
                            title="GitHub Repository"
                          >
                            <Github className="w-4 h-4" />
                          </a>
                        )}
                        {project.live_url && (
                          <a
                            href={project.live_url}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1.5 rounded-lg border hover:scale-105 transition-transform"
                            style={{
                              backgroundColor: 'var(--theme-accent)',
                              borderColor: 'var(--theme-accent)',
                              color: 'var(--theme-pill-text)',
                            }}
                            title="Live Application"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      {/* Interactive Project Detail Modal */}
      {/* Interactive Project Detail Modal - Spacious & Grand Presentation */}
      {/* Interactive Project Detail Modal - Spacious & Grand Presentation */}
      <AnimatePresence>
        {activeModalProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 lg:p-8 backdrop-blur-xl bg-black/85"
            onClick={() => setActiveModalProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl xl:max-w-7xl rounded-3xl border shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
              style={{
                backgroundColor: 'var(--theme-card-bg)',
                borderColor: 'var(--theme-card-border)',
                color: 'var(--theme-text)',
              }}
            >
              {/* Modal Top Header Bar */}
              <div
                className="px-6 sm:px-8 py-4 sm:py-5 border-b flex items-center justify-between gap-4 shrink-0 backdrop-blur-md"
                style={{
                  backgroundColor: 'var(--theme-card-bg)',
                  borderColor: 'var(--theme-border)',
                }}
              >
                {/* Left Meta Badges */}
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                  <span
                    className="text-xs sm:text-sm font-mono font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full border shadow-xs"
                    style={{
                      backgroundColor: 'var(--theme-bg)',
                      borderColor: 'var(--theme-card-border)',
                      color: 'var(--theme-accent)',
                    }}
                  >
                    {activeModalProject.category || 'Portfolio Project'}
                  </span>

                  {activeModalProject.year && (
                    <span
                      className="text-xs sm:text-sm font-mono font-semibold px-3 py-1.5 rounded-full border flex items-center gap-2 opacity-85"
                      style={{
                        backgroundColor: 'var(--theme-bg)',
                        borderColor: 'var(--theme-card-border)',
                      }}
                    >
                      <Calendar className="w-4 h-4" />
                      {activeModalProject.year}
                    </span>
                  )}

                  {activeModalProject.featured && (
                    <span className="px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold flex items-center gap-1.5 border border-amber-400/40 text-amber-400 bg-amber-500/15">
                      <Sparkles className="w-3.5 h-3.5 fill-amber-400" /> Featured Project
                    </span>
                  )}
                </div>

                {/* Right Actions: Demo, Code & Close Button */}
                <div className="flex items-center gap-2.5 sm:gap-3">
                  {activeModalProject.live_url && (
                    <a
                      href={activeModalProject.live_url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn text-sm sm:text-base font-bold py-2 px-4 sm:px-5 rounded-xl flex items-center gap-2 shadow-md hover:scale-105 transition-all cursor-pointer"
                      style={{
                        backgroundColor: 'var(--theme-accent)',
                        borderColor: 'var(--theme-accent)',
                        color: 'var(--theme-pill-text)',
                      }}
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live Demo</span>
                    </a>
                  )}

                  {activeModalProject.github_url && (
                    <a
                      href={activeModalProject.github_url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn text-sm sm:text-base font-bold py-2 px-4 sm:px-5 rounded-xl border flex items-center gap-2 hover:scale-105 transition-all cursor-pointer"
                      style={{
                        backgroundColor: 'var(--theme-bg)',
                        borderColor: 'var(--theme-card-border)',
                        color: 'var(--theme-text)',
                      }}
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub</span>
                    </a>
                  )}

                  <button
                    onClick={() => setActiveModalProject(null)}
                    className="p-2.5 rounded-xl border hover:opacity-80 transition-all cursor-pointer shadow-xs ml-1"
                    style={{
                      backgroundColor: 'var(--theme-bg)',
                      borderColor: 'var(--theme-card-border)',
                      color: 'var(--theme-text)',
                    }}
                    title="Close modal (Esc)"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Modal Body: Spacious & Grand Multi-Column Layout */}
              <div className="p-6 sm:p-8 lg:p-10 overflow-y-auto max-h-[calc(92vh-76px)] flex-1">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                  {/* Left Column (5 of 12 cols): High-Impact Image & Tech Specs */}
                  <div className="lg:col-span-5 flex flex-col gap-6">
                    {/* Generous Project Image Frame */}
                    <div className="relative w-full h-72 sm:h-84 lg:h-[420px] rounded-2xl sm:rounded-3xl overflow-hidden border shadow-xl bg-black/20 group">
                      <img
                        src={
                          failedImageIds[activeModalProject.id]
                            ? getProjectFallbackImage(activeModalProject)
                            : activeModalProject.image_url || getProjectFallbackImage(activeModalProject)
                        }
                        alt={activeModalProject.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white pointer-events-none">
                        <span className="text-xs sm:text-sm font-mono font-bold tracking-wider uppercase px-3 py-1 rounded-lg bg-black/70 backdrop-blur-md border border-white/20">
                          {activeModalProject.category || 'Engineering'}
                        </span>
                        {activeModalProject.year && (
                          <span className="text-xs sm:text-sm font-mono px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md border border-white/20">
                            {activeModalProject.year}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Metadata Card: Role & Involvement */}
                    {activeModalProject.role && (
                      <div
                        className="p-5 sm:p-6 rounded-2xl border flex flex-col gap-2 shadow-sm"
                        style={{
                          backgroundColor: 'var(--theme-bg)',
                          borderColor: 'var(--theme-card-border)',
                        }}
                      >
                        <div className="flex items-center gap-2 text-xs sm:text-sm font-mono font-bold uppercase tracking-wider opacity-75" style={{ color: 'var(--theme-sub)' }}>
                          <User className="w-4 h-4" /> Role & Responsibility
                        </div>
                        <div className="text-base sm:text-lg font-bold" style={{ color: 'var(--theme-main)' }}>
                          {activeModalProject.role}
                        </div>
                      </div>
                    )}

                    {/* Tech Stack Box */}
                    {activeModalProject.technologies && activeModalProject.technologies.length > 0 && (
                      <div
                        className="p-5 sm:p-6 rounded-2xl border flex flex-col gap-3.5 shadow-sm"
                        style={{
                          backgroundColor: 'var(--theme-bg)',
                          borderColor: 'var(--theme-card-border)',
                        }}
                      >
                        <div className="text-xs sm:text-sm font-mono font-bold uppercase tracking-wider flex items-center gap-2 opacity-85" style={{ color: 'var(--theme-sub)' }}>
                          <Code2 className="w-4 h-4" /> Technologies & Tools
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {activeModalProject.technologies.map((t) => (
                            <span
                              key={t}
                              className="px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold border shadow-xs transition-all hover:scale-105"
                              style={{
                                backgroundColor: 'var(--theme-card-bg)',
                                borderColor: 'var(--theme-card-border)',
                                color: 'var(--theme-text)',
                              }}
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Action Buttons in Left Column for Easy Access */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-1">
                      {activeModalProject.live_url && (
                        <a
                          href={activeModalProject.live_url}
                          target="_blank"
                          rel="noreferrer"
                          className="btn flex-1 py-3 px-5 text-sm sm:text-base font-bold rounded-xl flex items-center justify-center gap-2 shadow-md hover:scale-102 transition-all"
                          style={{
                            backgroundColor: 'var(--theme-accent)',
                            borderColor: 'var(--theme-accent)',
                            color: 'var(--theme-pill-text)',
                          }}
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>Launch Live Demo</span>
                        </a>
                      )}
                      {activeModalProject.github_url && (
                        <a
                          href={activeModalProject.github_url}
                          target="_blank"
                          rel="noreferrer"
                          className="btn flex-1 py-3 px-5 text-sm sm:text-base font-bold rounded-xl border flex items-center justify-center gap-2 hover:scale-102 transition-all"
                          style={{
                            backgroundColor: 'var(--theme-bg)',
                            borderColor: 'var(--theme-card-border)',
                            color: 'var(--theme-text)',
                          }}
                        >
                          <Github className="w-4 h-4" />
                          <span>Source Code</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right Column (7 of 12 cols): Grand Project Content & Analysis */}
                  <div className="lg:col-span-7 flex flex-col gap-6 lg:gap-7">
                    {/* Project Headline & Main Summary */}
                    <div className="space-y-4">
                      <h2
                        className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight"
                        style={{ color: 'var(--theme-main)' }}
                      >
                        {activeModalProject.title}
                      </h2>
                      <p className="text-base sm:text-lg lg:text-xl leading-relaxed opacity-95 font-normal">
                        {activeModalProject.full_description || activeModalProject.short_description}
                      </p>
                    </div>

                    {/* Problem Statement & Solution Cards */}
                    {(activeModalProject.problem_statement || activeModalProject.solution) && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {activeModalProject.problem_statement && (
                          <div
                            className="p-5 sm:p-6 rounded-2xl border shadow-sm flex flex-col gap-2.5"
                            style={{
                              backgroundColor: 'var(--theme-bg)',
                              borderColor: 'var(--theme-card-border)',
                            }}
                          >
                            <h5 className="font-mono font-bold text-xs sm:text-sm uppercase tracking-wider text-amber-400 flex items-center gap-2">
                              Problem Statement
                            </h5>
                            <p className="text-sm sm:text-base opacity-90 leading-relaxed font-normal">
                              {activeModalProject.problem_statement}
                            </p>
                          </div>
                        )}

                        {activeModalProject.solution && (
                          <div
                            className="p-5 sm:p-6 rounded-2xl border shadow-sm flex flex-col gap-2.5"
                            style={{
                              backgroundColor: 'var(--theme-bg)',
                              borderColor: 'var(--theme-card-border)',
                            }}
                          >
                            <h5
                              className="font-mono font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2"
                              style={{ color: 'var(--theme-accent)' }}
                            >
                              Engineered Solution
                            </h5>
                            <p className="text-sm sm:text-base opacity-90 leading-relaxed font-normal">
                              {activeModalProject.solution}
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    {/* System Architecture & Key Contributions */}
                    {(activeModalProject.architecture || activeModalProject.contribution) && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {activeModalProject.architecture && (
                          <div
                            className="p-5 sm:p-6 rounded-2xl border shadow-sm flex flex-col gap-2.5"
                            style={{
                              backgroundColor: 'var(--theme-bg)',
                              borderColor: 'var(--theme-card-border)',
                            }}
                          >
                            <h5
                              className="font-mono font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2"
                              style={{ color: 'var(--theme-sub)' }}
                            >
                              <Layers className="w-4 h-4" /> System Architecture
                            </h5>
                            <p className="text-sm sm:text-base opacity-90 leading-relaxed font-normal">
                              {activeModalProject.architecture}
                            </p>
                          </div>
                        )}

                        {activeModalProject.contribution && (
                          <div
                            className="p-5 sm:p-6 rounded-2xl border shadow-sm flex flex-col gap-2.5"
                            style={{
                              backgroundColor: 'var(--theme-bg)',
                              borderColor: 'var(--theme-card-border)',
                            }}
                          >
                            <h5
                              className="font-mono font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2"
                              style={{ color: 'var(--theme-sub)' }}
                            >
                              <Sparkles className="w-4 h-4" /> Key Contributions
                            </h5>
                            <p className="text-sm sm:text-base opacity-90 leading-relaxed font-normal">
                              {activeModalProject.contribution}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
