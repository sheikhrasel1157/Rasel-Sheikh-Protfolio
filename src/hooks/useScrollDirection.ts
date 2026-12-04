import { useState, useEffect, useRef } from 'react';

export type ScrollDirection = 'down' | 'up';

// Shared singleton state to prevent registering dozens of scroll event listeners on window
let globalDirection: ScrollDirection = 'down';
let globalScrollY = 0;
let lastScrollY = 0;
let ticking = false;
const listeners = new Set<(dir: ScrollDirection, scrollY: number) => void>();

function handleScroll() {
  if (typeof window === 'undefined') return;

  const currentScrollY = window.scrollY;
  globalScrollY = currentScrollY;
  const diff = currentScrollY - lastScrollY;
  const threshold = 8;

  if (Math.abs(diff) >= threshold) {
    const newDir: ScrollDirection = diff > 0 ? 'down' : 'up';
    lastScrollY = currentScrollY > 0 ? currentScrollY : 0;
    if (newDir !== globalDirection) {
      globalDirection = newDir;
      listeners.forEach((callback) => callback(globalDirection, globalScrollY));
    }
  }
  ticking = false;
}

function onWindowScroll() {
  if (!ticking) {
    window.requestAnimationFrame(handleScroll);
    ticking = true;
  }
}

export function useScrollDirection(threshold = 8): {
  direction: ScrollDirection;
  scrollY: number;
} {
  const [direction, setDirection] = useState<ScrollDirection>(globalDirection);
  const scrollYRef = useRef(globalScrollY);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (listeners.size === 0) {
      lastScrollY = window.scrollY;
      globalScrollY = window.scrollY;
      window.addEventListener('scroll', onWindowScroll, { passive: true });
    }

    const update = (newDir: ScrollDirection, y: number) => {
      scrollYRef.current = y;
      setDirection(newDir);
    };

    listeners.add(update);

    return () => {
      listeners.delete(update);
      if (listeners.size === 0) {
        window.removeEventListener('scroll', onWindowScroll);
      }
    };
  }, [threshold]);

  return { direction, scrollY: scrollYRef.current };
}

