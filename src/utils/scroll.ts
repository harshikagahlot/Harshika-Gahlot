import Lenis from 'lenis';

let activeLenis: Lenis | null = null;

export function setLenisInstance(instance: Lenis | null) {
  activeLenis = instance;
}

export function stopSmoothScroll() {
  activeLenis?.stop();
}

export function startSmoothScroll() {
  activeLenis?.start();
}

export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;

  if (activeLenis) {
    activeLenis.scrollTo(el, {
      offset: -68,
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
