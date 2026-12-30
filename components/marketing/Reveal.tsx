'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const targets = '.m-main .m-split, .m-main .m-head, .m-main .m-cols, .m-main .m-cards';

/** Fades blocks in as they scroll into view. Only hides what is still below the screen, so nothing is lost without JavaScript. */
export function Reveal() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll(targets).forEach(node => {
      if (node.getBoundingClientRect().top < window.innerHeight) return;
      node.classList.add('reveal');
      observer.observe(node);
    });
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}
