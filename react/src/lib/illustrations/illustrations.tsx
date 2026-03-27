import { useEffect, useRef, useCallback } from 'react';
import styles from './illustrations.module.scss';

export const ILLUSTRATION_NAMES = [
  // HR / Recruitment
  'candidate',
  'hiring',
  'interview',
  'job-offers',
  'resume',
  'selecting-team',
  'career-progress',
  'agreement',
  'certification',
  'checklist',
  'fill-forms',
  'feedback',

  // People / Teams
  'people-search',
  'profile',
  'team-collaboration',
  'onboarding',
  'welcome',
  'celebration',

  // App states
  'empty',
  'no-data',
  'not-found',
  'server-down',
  'confirmed',
  'completed-tasks',
  'pending-approval',
  'searching',

  // Auth
  'login',
  'forgot-password',
  'access-denied',

  // Features
  'analytics',
  'preferences',
  'filter',
  'notify',
] as const;

export type IllustrationName = (typeof ILLUSTRATION_NAMES)[number];

const svgCache = new Map<string, string>();

export interface IllustrationProps {
  name: IllustrationName;
  alt?: string;
  size?: number | string;
  className?: string;
}

export function Illustration({
  name,
  alt,
  size,
  className,
}: IllustrationProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const loadSvg = useCallback(async (svgName: string) => {
    const cached = svgCache.get(svgName);
    if (cached) {
      if (containerRef.current) {
        containerRef.current.innerHTML = cached;
      }
      return;
    }

    try {
      const response = await fetch(`assets/illustrations/${svgName}.svg`);
      if (!response.ok) return;

      const svg = await response.text();
      svgCache.set(svgName, svg);
      if (containerRef.current) {
        containerRef.current.innerHTML = svg;
      }
    } catch {
      // Silently fail - illustration is decorative
    }
  }, []);

  useEffect(() => {
    loadSvg(name);
  }, [name, loadSvg]);

  const style: React.CSSProperties = {};
  if (size) {
    const sizeValue = typeof size === 'number' ? `${size}px` : size;
    style.width = sizeValue;
    style.height = sizeValue;
  }

  return (
    <div
      ref={containerRef}
      className={`${styles.illustration} ${className || ''}`}
      role="img"
      aria-label={alt || name}
      data-name={name}
      style={style}
    />
  );
}

// Avatar helper functions

export const AVATAR_COUNT = 50;

export function getAvatarUrl(index: number): string {
  const clamped = Math.max(1, Math.min(index, AVATAR_COUNT));
  const padded = String(clamped).padStart(2, '0');
  return `assets/avatars/avatar-${padded}.jpg`;
}

export function getAvatarUrlFromSeed(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) | 0;
  }
  const index = (Math.abs(hash) % AVATAR_COUNT) + 1;
  return getAvatarUrl(index);
}
