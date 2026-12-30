import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_SKILLS,
  DEFAULT_TIMELINE,
  STORAGE_KEYS,
  THEME_PALETTES,
  loadStored,
  saveStored,
  type PortfolioProfile,
  type ProjectItem,
  type SkillNode,
  type ThemeId,
  type TimelineItem,
} from './data/kineticData';
import { MorphStage3D } from './components/MorphStage3D';
import { DotHero } from './components/DotHero';
import { IntroSection3D } from './components/IntroSection3D';
import { ExperienceSection3D } from './components/ExperienceSection3D';
import { SkillsOrbitSection } from './components/SkillsOrbitSection';
import { ProjectDeckSection } from './components/ProjectDeckSection';
import { ContactSection3D } from './components/ContactSection3D';
import { EditProfileModal } from './components/EditProfileModal';

const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

export default function App() {
  const [themeId, setThemeId] = useState<ThemeId>(() => {
    const saved = loadStored<string>(STORAGE_KEYS.theme, 'black-gold');
    return saved === 'black-gold' ? saved : 'black-gold';
  });
  const [profile, setProfile] = useState<PortfolioProfile>(() =>
    DEFAULT_PROFILE,
  );
  const [timeline, setTimeline] = useState<TimelineItem[]>(() =>
    DEFAULT_TIMELINE,
  );
  const [skills, setSkills] = useState<SkillNode[]>(() =>
    DEFAULT_SKILLS,
  );
  const [projects, setProjects] = useState<ProjectItem[]>(() =>
    DEFAULT_PROJECTS,
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [editOpen, setEditOpen] = useState(false);

  const lockedRef = useRef(false);
  const unlockTimerRef = useRef(0);
  const touchStartYRef = useRef<number | null>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);

  const theme = THEME_PALETTES[themeId] ?? THEME_PALETTES['black-gold'];

  useEffect(() => {
    saveStored(STORAGE_KEYS.theme, themeId);
    document.documentElement.style.backgroundColor = theme.bg;
    document.documentElement.style.color = theme.text;
  }, [themeId, theme.bg, theme.text]);

  useEffect(() => {
    saveStored(STORAGE_KEYS.profile, profile);
  }, [profile]);

  useEffect(() => {
    saveStored(STORAGE_KEYS.timeline, timeline);
  }, [timeline]);

  useEffect(() => {
    saveStored(STORAGE_KEYS.skills, skills);
  }, [skills]);

  useEffect(() => {
    saveStored(STORAGE_KEYS.projects, projects);
  }, [projects]);

  const goTo = useCallback((next: number) => {
    const clamped = Math.max(0, Math.min(SECTIONS.length - 1, next));
    setActiveIndex((curr) => {
      if (clamped === curr) return curr;
      lockedRef.current = true;
      window.clearTimeout(unlockTimerRef.current);
      // Lock until the 980ms slide transition settles (+ small inertia buffer)
      unlockTimerRef.current = window.setTimeout(() => {
        lockedRef.current = false;
      }, 1060);
      return clamped;
    });
  }, []);

  const stepSection = useCallback(
    (dir: 1 | -1) => {
      if (lockedRef.current) return;
      setActiveIndex((curr) => {
        const next = Math.max(0, Math.min(SECTIONS.length - 1, curr + dir));
        if (next === curr) return curr;
        lockedRef.current = true;
        window.clearTimeout(unlockTimerRef.current);
        unlockTimerRef.current = window.setTimeout(() => {
          lockedRef.current = false;
        }, 1060);
        return next;
      });
    },
    [],
  );

  // Guaranteed one-section-at-a-time wheel, keyboard & touch swipe deck controller (all screen widths)
  useEffect(() => {
    const isModalOrEditable = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return false;
      if (target.closest('[role="dialog"]')) return true;
      const tag = target.tagName;
      return tag === 'TEXTAREA' || tag === 'INPUT' || tag === 'SELECT';
    };

    const onWheel = (e: WheelEvent) => {
      if (editOpen || isModalOrEditable(e.target)) return;
      // Allow scrolling inside the active slide ONLY if that slide genuinely overflows its viewport
      const activeEl = slideRefs.current[activeIndex];
      if (activeEl && activeEl.scrollHeight > activeEl.clientHeight + 6) {
        const atTop = activeEl.scrollTop <= 2;
        const atBottom =
          activeEl.scrollTop + activeEl.clientHeight >= activeEl.scrollHeight - 2;
        if ((e.deltaY > 0 && !atBottom) || (e.deltaY < 0 && !atTop)) {
          return;
        }
      }

      if (Math.abs(e.deltaY) < 10) return;
      e.preventDefault();
      stepSection(e.deltaY > 0 ? 1 : -1);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (editOpen || isModalOrEditable(e.target)) return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        stepSection(1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        stepSection(-1);
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (editOpen || isModalOrEditable(e.target)) return;
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (touchStartYRef.current === null || editOpen) return;
      const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
      const delta = touchStartYRef.current - endY;
      touchStartYRef.current = null;
      if (Math.abs(delta) < 42) return;

      const activeEl = slideRefs.current[activeIndex];
      if (activeEl && activeEl.scrollHeight > activeEl.clientHeight + 6) {
        const atTop = activeEl.scrollTop <= 2;
        const atBottom =
          activeEl.scrollTop + activeEl.clientHeight >= activeEl.scrollHeight - 2;
        if ((delta > 0 && !atBottom) || (delta < 0 && !atTop)) {
          return;
        }
      }
      stepSection(delta > 0 ? 1 : -1);
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [activeIndex, editOpen, stepSection]);

  // Intercept in-page anchor clicks (#about, #projects, etc.) so buttons also slide smoothly
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const id = anchor.getAttribute('href')?.slice(1);
      const idx = SECTIONS.findIndex((s) => s.id === id);
      if (idx >= 0) {
        e.preventDefault();
        goTo(idx);
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [goTo]);

  useEffect(() => {
    return () => window.clearTimeout(unlockTimerRef.current);
  }, []);

  const progress = SECTIONS.length > 1 ? activeIndex / (SECTIONS.length - 1) : 0;

  return (
    <div
      className="relative h-[100svh] w-full overflow-hidden transition-colors duration-500"
      style={{ backgroundColor: theme.bg, color: theme.text }}
    >
      {/* Synchronized 3D connected constellation & luxury rings backdrop */}
      <MorphStage3D
        theme={theme}
        activeIndex={activeIndex}
        totalSections={SECTIONS.length}
      />

      {/* Top hairline progress rail */}
      <div
        className="fixed top-0 inset-x-0 h-[1.5px] z-50 origin-left pointer-events-none transition-transform duration-700 ease-out"
        style={{
          backgroundColor: theme.accent,
          transform: `scaleX(${progress})`,
        }}
        aria-hidden="true"
      />

      {/* Minimal 3-zone top bar */}
      <header
        hidden={activeIndex === 0}
        className="fixed top-0 inset-x-0 z-40 border-b transition-colors duration-500"
        style={{
          backgroundColor: `rgba(${theme.bgRgb}, 0.72)`,
          borderColor: theme.border,
        }}
      >
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 h-16 flex items-center justify-between gap-8">
          <a
            href="#home"
            className="font-display text-lg font-bold tracking-tight whitespace-nowrap shrink-0"
            style={{ color: theme.text }}
          >
            {profile.name}
          </a>

          <nav
            className="topnav flex items-center gap-8 text-sm font-medium"
            aria-label="Primary navigation"
          >
            {['about', 'projects', 'skills', 'experience', 'contact'].map((id) => SECTIONS.find((s) => s.id === id)!).map((link) => {
              const idx = SECTIONS.findIndex((s) => s.id === link.id);
              const active = activeIndex === idx;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className="whitespace-nowrap shrink-0 transition-colors hover:underline underline-offset-4"
                  style={{ color: active ? theme.accent : theme.muted }}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Right-edge section slide dots */}
      <nav
        aria-label="Section progress"
        hidden={activeIndex === 0}
        style={{ display: activeIndex === 0 ? 'none' : undefined }}
        className="hidden sm:flex fixed right-5 lg:right-7 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3"
      >
        {SECTIONS.map((sec, idx) => {
          const active = activeIndex === idx;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => goTo(idx)}
              aria-label={`Go to ${sec.label}`}
              title={sec.label}
              className="group flex items-center gap-2.5"
            >
              <span
                className="hidden lg:inline text-[11px] font-medium transition-opacity duration-300"
                style={{
                  color: active ? theme.accent : theme.muted,
                  opacity: active ? 1 : 0,
                }}
              >
                {sec.label}
              </span>
              <span
                className="block rounded-full transition-all duration-500"
                style={{
                  width: active ? '22px' : '7px',
                  height: '7px',
                  backgroundColor: active ? theme.accent : theme.borderStrong,
                }}
              />
            </button>
          );
        })}
      </nav>

      {/* True one-section-at-a-time 3D vertical slide deck */}
      <main className="relative z-10 h-full w-full" style={{ perspective: '1400px' }}>
        {[
          <DotHero
            key="home"
            name={profile.name}
            role="Software Developer"
            photoUrl={profile.photoUrl}
            resumeDataUrl={profile.resumeDataUrl}
          />,
          <IntroSection3D
            key="about"
            profile={profile}
            theme={theme}
            onOpenEditProfile={() => setEditOpen(true)}
          />,
          <ProjectDeckSection
            key="projects"
            projects={projects}
            theme={theme}
            onAddProject={(prj) =>
              setProjects((prev) => [{ ...prj, id: `prj-${Date.now()}` }, ...prev])
            }
            onUpdateProjectImage={(id, dataUrl) =>
              setProjects((prev) =>
                prev.map((p) => (p.id === id ? { ...p, imageUrl: dataUrl } : p)),
              )
            }
            onDeleteProject={(id) =>
              setProjects((prev) => prev.filter((p) => p.id !== id))
            }
          />,
          <SkillsOrbitSection key="skills" />,
          <ExperienceSection3D key="experience" />,
          <ContactSection3D key="contact" gmail={profile.gmail} linkedinUrl={profile.linkedinUrl} githubUrl={profile.githubUrl} />,
        ].map((sectionNode, idx) => {
          const offset = idx - activeIndex;
          const isCurrent = offset === 0;
          return (
            <div
              key={SECTIONS[idx].id}
              ref={(el) => {
                slideRefs.current[idx] = el;
              }}
              aria-hidden={!isCurrent}
              className="absolute inset-0 overflow-y-auto overflow-x-hidden"
              style={{
                transform: `translate3d(0, ${offset * 100}%, 0) scale(${isCurrent ? 1 : 0.96})`,
                opacity: isCurrent ? 1 : 0.12,
                pointerEvents: isCurrent ? 'auto' : 'none',
                transition:
                  'transform 960ms cubic-bezier(0.22, 1, 0.36, 1), opacity 760ms ease',
                willChange: 'transform, opacity',
              }}
            >
              {sectionNode}
            </div>
          );
        })}
      </main>

      {editOpen && (
        <EditProfileModal
          profile={profile}
          theme={theme}
          onSave={setProfile}
          onClose={() => setEditOpen(false)}
        />
      )}
    </div>
  );
}
