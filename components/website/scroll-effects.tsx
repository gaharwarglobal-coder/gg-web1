'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

function animateCount(elem: HTMLElement, target: number, duration: number) {
  const startTime = performance.now();
  function update(currentTime: number) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
    const current = Math.floor(ease * target);
    elem.textContent = current >= 1000 ? current.toLocaleString() : String(current);
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      elem.textContent = target >= 1000 ? target.toLocaleString() : String(target);
    }
  }
  requestAnimationFrame(update);
}

export function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const reveals = Array.from(document.querySelectorAll<HTMLElement>('.reveal-up'));
    const revObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    reveals.forEach((el) => {
      revObserver.observe(el);
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 100) {
        el.classList.add('active');
      }
    });

    const counters = Array.from(document.querySelectorAll<HTMLElement>('.counter'));
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const target = parseInt(el.dataset.target || '0', 10);
            if (!Number.isNaN(target) && target > 0) {
              animateCount(el, target, 1400);
            }
            countObserver.unobserve(el);
          }
        });
      },
      { threshold: 0.2 }
    );
    counters.forEach((c) => countObserver.observe(c));

    return () => {
      revObserver.disconnect();
      countObserver.disconnect();
    };
  }, [pathname]);

  return null;
}
