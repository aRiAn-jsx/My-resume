import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let registered = false;

/**
 * Ensures GSAP ScrollTrigger preserves its plugin name under Vite 8 / Oxc minification
 * and binds reliably to the bundled ESM gsap instance even when legacy window.gsap exists.
 */
export function initGsapScrollTrigger(): void {
  if (registered) return;
  try {
    if (ScrollTrigger.name !== 'ScrollTrigger') {
      Object.defineProperty(ScrollTrigger, 'name', {
        value: 'ScrollTrigger',
        configurable: true,
      });
    }
  } catch {
    // Ignore environments where Function.prototype.name is read-only
  }

  gsap.registerPlugin(ScrollTrigger);

  const globalsObj = (gsap as unknown as { globals?: () => Record<string, unknown> }).globals?.();
  if (globalsObj && !globalsObj.ScrollTrigger) {
    globalsObj.ScrollTrigger = ScrollTrigger;
  }
  registered = true;
}

initGsapScrollTrigger();

export { gsap, ScrollTrigger };
