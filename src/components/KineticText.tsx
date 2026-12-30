import React, { useEffect, useRef, useState } from 'react';

interface SplitRevealNameProps {
  text: string;
  accentColor: string;
  className?: string;
}

export function SplitRevealName({ text, accentColor, className = '' }: SplitRevealNameProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  const chars = Array.from(text);

  return (
    <h1
      className={`kinetic-perspective font-display font-bold tracking-tight leading-[0.98] ${className}`}
      aria-label={text}
    >
      {chars.map((char, idx) => {
        if (char === ' ') {
          return (
            <span key={`sp-${idx}`} className="inline-block w-[0.26em]">
              &nbsp;
            </span>
          );
        }
        const isLast = idx === chars.length - 1;
        return (
          <span
            key={`${char}-${idx}`}
            aria-hidden="true"
            className="kinetic-char inline-block"
            style={{
              color: isLast ? accentColor : undefined,
              opacity: mounted ? 1 : 0,
              transform: mounted
                ? 'perspective(900px) rotateX(0deg) translate3d(0, 0, 0)'
                : 'perspective(900px) rotateX(-85deg) translate3d(0, 42px, -36px)',
              transition: `transform 720ms cubic-bezier(0.16, 1, 0.3, 1) ${idx * 48}ms, opacity 520ms ease ${idx * 48}ms`,
              transformOrigin: '50% 85%',
            }}
          >
            {char}
          </span>
        );
      })}
    </h1>
  );
}

interface RoleCyclistProps {
  roles: string[];
  accentColor: string;
  mutedColor: string;
}

export function RoleCyclist({ roles, accentColor, mutedColor }: RoleCyclistProps) {
  const safeRoles = roles.length > 0 ? roles : ['Software Engineer'];
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<'in' | 'out'>('in');

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || safeRoles.length <= 1) return;

    const timer = window.setInterval(() => {
      setPhase('out');
      window.setTimeout(() => {
        setIndex((prev) => (prev + 1) % safeRoles.length);
        setPhase('in');
      }, 340);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [safeRoles.length]);

  const current = safeRoles[index % safeRoles.length];

  return (
    <div className="flex items-center gap-3 overflow-hidden" style={{ perspective: '700px' }}>
      <span
        className="inline-block h-[2px] w-7 shrink-0"
        style={{ backgroundColor: accentColor }}
        aria-hidden="true"
      />
      <div className="relative h-8 flex items-center overflow-hidden">
        <span
          className="block whitespace-nowrap text-lg sm:text-xl font-medium tracking-tight"
          style={{
            color: mutedColor,
            opacity: phase === 'in' ? 1 : 0,
            transform:
              phase === 'in'
                ? 'rotateX(0deg) translate3d(0, 0, 0)'
                : 'rotateX(72deg) translate3d(0, -18px, -24px)',
            transition: 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1), opacity 280ms ease',
            transformOrigin: '50% 50%',
          }}
        >
          {current}
        </span>
      </div>
    </div>
  );
}

export type RevealVariant =
  | 'rise-depth'
  | 'tilt-left'
  | 'tilt-right'
  | 'scale-unfold'
  | 'flip-up';

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delayMs?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  variant = 'rise-depth',
  delayMs = 0,
  className = '',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShown(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const hiddenTransforms: Record<RevealVariant, string> = {
    'rise-depth': 'perspective(1100px) translate3d(0, 44px, -40px) rotateX(10deg)',
    'tilt-left': 'perspective(1100px) translate3d(-48px, 24px, -30px) rotateY(14deg)',
    'tilt-right': 'perspective(1100px) translate3d(48px, 24px, -30px) rotateY(-14deg)',
    'scale-unfold': 'perspective(1100px) scale3d(0.9, 0.9, 1) translate3d(0, 32px, -50px)',
    'flip-up': 'perspective(1000px) rotateX(22deg) translate3d(0, 38px, -24px)',
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown
          ? 'perspective(1100px) translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
          : hiddenTransforms[variant],
        transition: `transform 760ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms, opacity 580ms ease ${delayMs}ms`,
        transformOrigin: '50% 60%',
        willChange: 'transform, opacity',
      }}
    >
      {children}
    </div>
  );
}
