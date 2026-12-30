import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ImagePlus,
  Layers,
  LayoutGrid,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import type { ProjectDomain, ProjectItem, ThemePalette } from '../data/kineticData';
import { ScrollReveal } from './KineticText';
import { Tilt3DCard } from './Tilt3DCard';
import { GitHubLogo } from './BrandLogos';
import { readAndResizeImage } from '../utils/imageUpload';

interface ProjectDeckSectionProps {
  projects: ProjectItem[];
  theme: ThemePalette;
  onAddProject: (project: Omit<ProjectItem, 'id'>) => void;
  onUpdateProjectImage: (id: string, dataUrl: string) => void;
  onDeleteProject: (id: string) => void;
}

function ProjectVisual({
  project,
  theme,
  className = '',
}: {
  project: ProjectItem;
  theme: ThemePalette;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (project.imageUrl && !failed) {
    return (
      <img
        src={project.imageUrl}
        alt={project.title}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  // Bespoke SVG architectural blueprint visual when no image is attached yet.
  return (
    <div
      className={`w-full h-full flex items-center justify-center relative overflow-hidden ${className}`}
      style={{
        background: `linear-gradient(135deg, ${theme.surfaceElev}, ${theme.bg})`,
      }}
    >
      <svg
        viewBox="0 0 480 270"
        className="w-full h-full opacity-80"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`grid-${project.id}`} width="32" height="32" patternUnits="userSpaceOnUse">
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke={theme.accent}
              strokeOpacity="0.14"
              strokeWidth="0.8"
            />
          </pattern>
        </defs>
        <rect width="480" height="270" fill={`url(#grid-${project.id})`} />
        <g stroke={theme.accent} strokeOpacity="0.55" fill="none" strokeWidth="1.2">
          <rect x="64" y="68" width="112" height="68" rx="8" />
          <rect x="218" y="48" width="128" height="72" rx="8" />
          <rect x="218" y="148" width="128" height="68" rx="8" />
          <rect x="378" y="102" width="56" height="66" rx="8" />
          <path d="M176 102 H218 M282 120 V148 M346 84 H362 V135 H378 M346 182 H362 V135" />
        </g>
        <circle cx="120" cy="102" r="5" fill={theme.accent} />
        <circle cx="282" cy="84" r="5" fill={theme.secondary} />
        <circle cx="282" cy="182" r="5" fill={theme.accent} />
        <circle cx="406" cy="135" r="5" fill={theme.accent} />
      </svg>
      <div
        className="absolute inset-x-0 bottom-4 text-center text-xs font-medium tracking-wide"
        style={{ color: theme.muted }}
      >
        {project.title}
      </div>
    </div>
  );
}

export function ProjectDeckSection({
  projects,
  theme,
  onAddProject,
  onUpdateProjectImage,
  onDeleteProject,
}: ProjectDeckSectionProps) {
  const [viewMode, setViewMode] = useState<'deck' | 'grid'>('deck');
  const [activeIndex, setActiveIndex] = useState(0);
  const [inspectProject, setInspectProject] = useState<ProjectItem | null>(null);
  const [adding, setAdding] = useState(false);
  const [uploadError, setUploadError] = useState('');

  // Add project form state
  const [title, setTitle] = useState('');
  const [newDomain, setNewDomain] = useState<ProjectDomain>('Full-Stack');
  const [year, setYear] = useState('2026');
  const [summary, setSummary] = useState('');
  const [impact, setImpact] = useState('');
  const [techText, setTechText] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [draftImage, setDraftImage] = useState('');

  const replaceInputRef = useRef<HTMLInputElement | null>(null);
  const draftImgInputRef = useRef<HTMLInputElement | null>(null);

  const visible = projects;
  const safeIndex = visible.length > 0 ? activeIndex % visible.length : 0;

  useEffect(() => {
    setActiveIndex(0);
  }, [visible.length]);

  useEffect(() => {
    if (!inspectProject && viewMode !== 'deck') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setInspectProject(null);
        setAdding(false);
      } else if (!inspectProject && !adding && viewMode === 'deck' && visible.length > 1) {
        if (e.key === 'ArrowRight') setActiveIndex((i) => (i + 1) % visible.length);
        if (e.key === 'ArrowLeft')
          setActiveIndex((i) => (i - 1 + visible.length) % visible.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [inspectProject, adding, viewMode, visible.length]);

  const handleReplaceImage = async (e: React.ChangeEvent<HTMLInputElement>, projectId: string) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploadError('');
    try {
      const dataUrl = await readAndResizeImage(file, 1100);
      onUpdateProjectImage(projectId, dataUrl);
      setInspectProject((curr) => (curr && curr.id === projectId ? { ...curr, imageUrl: dataUrl } : curr));
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Unable to load image.');
    }
  };

  const handleDraftImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploadError('');
    try {
      const dataUrl = await readAndResizeImage(file, 1100);
      setDraftImage(dataUrl);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Unable to load image.');
    }
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddProject({
      title: title.trim(),
      domain: newDomain,
      year: year.trim() || '2026',
      summary: summary.trim() || 'Designed and implemented end-to-end with clean modular code.',
      impact: impact.trim() || 'Built and benchmarked for fast response times.',
      tech: techText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      imageUrl: draftImage,
      githubUrl: githubUrl.trim(),
      liveUrl: liveUrl.trim(),
    });
    setTitle('');
    setSummary('');
    setImpact('');
    setTechText('');
    setGithubUrl('');
    setLiveUrl('');
    setDraftImage('');
    setAdding(false);
  };

  const goPrev = () => setActiveIndex((i) => (i - 1 + visible.length) % visible.length);
  const goNext = () => setActiveIndex((i) => (i + 1) % visible.length);

  return (
    <section
      id="projects"
      className="relative z-10 snap-start min-h-[100svh] flex flex-col justify-center px-6 sm:px-10 lg:px-14 py-20 max-w-[1280px] mx-auto"
    >
      <ScrollReveal
        variant="flip-up"
        className="flex flex-col lg:flex-row justify-end gap-6 mb-8"
      >

        <div className="flex flex-wrap items-center gap-3">
          {/* 3D Deck vs Bento Grid switch */}
          <div
            className="inline-flex items-center gap-1 p-1 rounded-lg border"
            style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          >
            <button
              type="button"
              onClick={() => setViewMode('deck')}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0"
              style={{
                backgroundColor: viewMode === 'deck' ? theme.accentSoft : 'transparent',
                color: viewMode === 'deck' ? theme.text : theme.muted,
              }}
              aria-label="3D Deck view"
            >
              <Layers className="w-3.5 h-3.5" />
              3D Deck
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0"
              style={{
                backgroundColor: viewMode === 'grid' ? theme.accentSoft : 'transparent',
                color: viewMode === 'grid' ? theme.text : theme.muted,
              }}
              aria-label="Grid view"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              Grid
            </button>
          </div>
        </div>
      </ScrollReveal>

      {visible.length === 0 ? (
        <div
          className="rounded-xl p-12 border text-center"
          style={{ backgroundColor: theme.surface, borderColor: theme.border, color: theme.muted }}
        >
          No projects in this category yet.
        </div>
      ) : viewMode === 'deck' ? (
        /* Signature 3D Stacked Perspective Fan Deck */
        <div className="space-y-8">
          <div
            className="relative h-[470px] sm:h-[450px] flex items-center justify-center overflow-hidden rounded-2xl"
            style={{ perspective: '1600px' }}
          >
            {visible.map((proj, idx) => {
              let offset = idx - safeIndex;
              if (offset > visible.length / 2) offset -= visible.length;
              if (offset < -visible.length / 2) offset += visible.length;

              const absOff = Math.abs(offset);
              const hidden = absOff > 2;
              const isActive = offset === 0;
              const tx = offset * 54;
              const tz = -absOff * 150 + (isActive ? 40 : 0);
              const ry = offset * -26;
              const scale = isActive ? 1 : Math.max(0.7, 0.88 - absOff * 0.08);
              const opacity = hidden ? 0 : isActive ? 1 : Math.max(0.28, 0.68 - absOff * 0.22);

              return (
                <article
                  key={proj.id}
                  onClick={() => (isActive ? setInspectProject(proj) : setActiveIndex(idx))}
                  className="absolute w-[min(92%,640px)] rounded-2xl border overflow-hidden shadow-2xl cursor-pointer select-none"
                  style={{
                    backgroundColor: theme.surfaceSolid,
                    borderColor: isActive ? theme.borderStrong : theme.border,
                    transform: `translate3d(${tx}%, 0, ${tz}px) rotateY(${ry}deg) scale(${scale})`,
                    opacity,
                    zIndex: 40 - absOff * 10,
                    pointerEvents: hidden ? 'none' : 'auto',
                    transition:
                      'transform 680ms cubic-bezier(0.16, 1, 0.3, 1), opacity 480ms ease, border-color 280ms ease',
                  }}
                >
                  <div className="aspect-[16/9] w-full overflow-hidden relative bg-black/20">
                    <ProjectVisual project={proj} theme={theme} />
                  </div>
                  <div className="p-5 sm:p-6 space-y-2.5">
                    <div
                      className="flex items-center justify-between gap-3 text-xs tabular-nums"
                      style={{ color: theme.muted }}
                    >
                      <span>
                        {proj.domain}
                      </span>
                      <span className="font-mono">
                        {String(idx + 1).padStart(2, '0')} / {String(visible.length).padStart(2, '0')}
                      </span>
                    </div>
                    <h3
                      className="font-display text-xl sm:text-2xl font-bold leading-snug truncate"
                      style={{ color: theme.text }}
                    >
                      {proj.title}
                    </h3>
                    <p
                      className="text-sm line-clamp-2 leading-relaxed"
                      style={{ color: theme.muted }}
                    >
                      {proj.summary}
                    </p>
                    <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs truncate" style={{ color: theme.accent }}>
                        {proj.tech.slice(0, 4).join(' · ')}
                      </span>
                      {isActive && (
                        <span
                          className="inline-flex items-center gap-1 text-xs font-semibold whitespace-nowrap shrink-0"
                          style={{ color: theme.text }}
                        >
                          Inspect Project
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Deck navigation controls */}
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous project"
              className="w-11 h-11 rounded-full border flex items-center justify-center transition-transform hover:-translate-x-0.5"
              style={{
                backgroundColor: theme.surface,
                borderColor: theme.border,
                color: theme.text,
              }}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              {visible.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  aria-label={`Focus ${p.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className="h-2 rounded-full transition-all duration-300"
                  style={{
                    width: idx === safeIndex ? '28px' : '8px',
                    backgroundColor: idx === safeIndex ? theme.accent : theme.borderStrong,
                  }}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next project"
              className="w-11 h-11 rounded-full border flex items-center justify-center transition-transform hover:translate-x-0.5"
              style={{
                backgroundColor: theme.surface,
                borderColor: theme.border,
                color: theme.text,
              }}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      ) : (
        /* 3D Hover-Tilt Bento Grid view */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((proj, idx) => (
            <ScrollReveal key={proj.id} variant="rise-depth" delayMs={idx * 70}>
              <Tilt3DCard
                className="h-full rounded-2xl border overflow-hidden cursor-pointer flex flex-col"
                onClick={() => setInspectProject(proj)}
                accentColor={theme.accent}
              >
                <div
                  className="h-full flex flex-col"
                  style={{ backgroundColor: theme.surface, borderColor: theme.border }}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <ProjectVisual project={proj} theme={theme} />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="text-xs tabular-nums" style={{ color: theme.muted }}>
                        {proj.domain}
                      </div>
                      <h3 className="text-lg font-bold leading-snug" style={{ color: theme.text }}>
                        {proj.title}
                      </h3>
                      <p className="text-sm line-clamp-2" style={{ color: theme.muted }}>
                        {proj.summary}
                      </p>
                    </div>
                    <div className="text-xs truncate pt-2" style={{ color: theme.accent }}>
                      {proj.tech.slice(0, 4).join(' · ')}
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            </ScrollReveal>
          ))}
        </div>
      )}

      {/* Project Inspector Modal */}
      {inspectProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75"
          role="dialog"
          aria-modal="true"
          onClick={() => setInspectProject(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border shadow-2xl"
            style={{ backgroundColor: theme.surfaceSolid, borderColor: theme.borderStrong }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/9] w-full relative overflow-hidden">
              <ProjectVisual project={inspectProject} theme={theme} />
              <button
                type="button"
                onClick={() => setInspectProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/75 text-white flex items-center justify-center border border-white/20 hover:bg-black"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="space-y-1.5">
                <div className="text-xs tabular-nums" style={{ color: theme.accent }}>
                  {inspectProject.domain}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold" style={{ color: theme.text }}>
                  {inspectProject.title}
                </h3>
              </div>

              <p className="text-sm sm:text-base leading-relaxed" style={{ color: theme.muted }}>
                {inspectProject.summary}
              </p>

              <div className="text-xs" style={{ color: theme.muted }}>
                Stack: <span style={{ color: theme.text }}>{inspectProject.tech.join(' · ')}</span>
              </div>

              {uploadError && (
                <p className="text-xs font-medium text-red-500">{uploadError}</p>
              )}

              <div
                className="pt-4 border-t flex flex-wrap items-center justify-between gap-3"
                style={{ borderColor: theme.border }}
              >
                <div className="flex flex-wrap items-center gap-3">
                  {inspectProject.githubUrl && (
                    <a
                      href={inspectProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold border"
                      style={{
                        backgroundColor: theme.surfaceElev,
                        borderColor: theme.border,
                        color: theme.text,
                      }}
                    >
                      <GitHubLogo className="w-4 h-4" />
                      Source Code
                    </a>
                  )}
                  {inspectProject.liveUrl && (
                    <a
                      href={inspectProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold"
                      style={{ backgroundColor: theme.accent, color: theme.accentContrast }}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Project Modal */}
      {adding && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75"
          role="dialog"
          aria-modal="true"
          onClick={() => setAdding(false)}
        >
          <form
            onSubmit={handleCreate}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl border p-6 space-y-4 shadow-2xl"
            style={{ backgroundColor: theme.surfaceSolid, borderColor: theme.borderStrong }}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold" style={{ color: theme.text }}>
                Add Project
              </h3>
              <button
                type="button"
                onClick={() => setAdding(false)}
                className="p-1.5 rounded-lg"
                style={{ color: theme.muted }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                placeholder="Project title"
                className="sm:col-span-2 px-3 py-2 rounded-lg border text-sm bg-transparent"
                style={{ borderColor: theme.border, color: theme.text }}
              />
              <input
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="Year"
                className="px-3 py-2 rounded-lg border text-sm bg-transparent tabular-nums"
                style={{ borderColor: theme.border, color: theme.text }}
              />
            </div>

            <select
              value={newDomain}
              onChange={(e) => setNewDomain(e.target.value as ProjectDomain)}
              className="w-full px-3 py-2 rounded-lg border text-sm bg-transparent"
              style={{ borderColor: theme.border, color: theme.text }}
            >
              <option value="Full-Stack" className="text-slate-900">
                Full-Stack
              </option>
              <option value="Cloud & Backend" className="text-slate-900">
                Cloud & Backend
              </option>
              <option value="AI" className="text-slate-900">
                AI
              </option>
            </select>

            <textarea
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              rows={3}
              placeholder="What problem did you solve and how?"
              className="w-full px-3 py-2 rounded-lg border text-sm bg-transparent resize-none"
              style={{ borderColor: theme.border, color: theme.text }}
            />

            <input
              value={impact}
              onChange={(e) => setImpact(e.target.value)}
              placeholder="Outcome (e.g. Reduced latency by 35%)"
              className="w-full px-3 py-2 rounded-lg border text-sm bg-transparent"
              style={{ borderColor: theme.border, color: theme.text }}
            />

            <input
              value={techText}
              onChange={(e) => setTechText(e.target.value)}
              placeholder="Tech stack (comma separated: React, Node.js, SQL)"
              className="w-full px-3 py-2 rounded-lg border text-sm bg-transparent"
              style={{ borderColor: theme.border, color: theme.text }}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                placeholder="GitHub URL"
                className="px-3 py-2 rounded-lg border text-sm bg-transparent"
                style={{ borderColor: theme.border, color: theme.text }}
              />
              <input
                value={liveUrl}
                onChange={(e) => setLiveUrl(e.target.value)}
                placeholder="Live Demo URL (optional)"
                className="px-3 py-2 rounded-lg border text-sm bg-transparent"
                style={{ borderColor: theme.border, color: theme.text }}
              />
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <input
                ref={draftImgInputRef}
                type="file"
                accept="image/*"
                onChange={handleDraftImage}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => draftImgInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border"
                style={{ borderColor: theme.border, color: theme.text }}
              >
                <ImagePlus className="w-4 h-4" />
                {draftImage ? 'Screenshot Attached' : 'Attach Screenshot'}
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg text-xs font-semibold"
                style={{ backgroundColor: theme.accent, color: theme.accentContrast }}
              >
                Publish Project
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
