import { useState, useEffect } from 'react';
import { projects } from '../data/projects';
import bgImage from '../resources/engineering_grid_background.jpg';
import profileImage from '../resources/profile (1).jpeg';

const MIN_LOAD_MS = 1400;
const EXIT_ANIM_MS = 550;

const preloadImage = (src) =>
  new Promise((resolve) => {
    const img = new Image();
    img.onload = img.onerror = () => resolve();
    img.src = src;
  });

const waitForWindowLoad = () =>
  new Promise((resolve) => {
    if (document.readyState === 'complete') {
      resolve();
      return;
    }
    window.addEventListener('load', resolve, { once: true });
  });

const waitForFonts = () =>
  document.fonts?.ready?.catch(() => undefined) ?? Promise.resolve();

/**
 * Tracks initial asset readiness and drives the splash → app transition.
 */
export function useAppReady() {
  const [phase, setPhase] = useState('loading'); // loading | exiting | ready

  useEffect(() => {
    let exitTimer;
    let readyTimer;
    let cancelled = false;

    const start = Date.now();

    const criticalAssets = [
      bgImage,
      profileImage,
      ...projects.map((p) => p.img),
    ];

    Promise.all([
      waitForFonts(),
      waitForWindowLoad(),
      ...criticalAssets.map(preloadImage),
    ]).then(() => {
      if (cancelled) return;

      const remaining = Math.max(0, MIN_LOAD_MS - (Date.now() - start));

      exitTimer = window.setTimeout(() => {
        if (cancelled) return;
        setPhase('exiting');

        readyTimer = window.setTimeout(() => {
          if (!cancelled) setPhase('ready');
        }, EXIT_ANIM_MS);
      }, remaining);
    });

    return () => {
      cancelled = true;
      clearTimeout(exitTimer);
      clearTimeout(readyTimer);
    };
  }, []);

  return {
    isReady: phase === 'ready',
    isExiting: phase === 'exiting',
    showLoader: phase !== 'ready',
  };
}
