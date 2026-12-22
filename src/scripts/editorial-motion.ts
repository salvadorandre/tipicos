import { animate, inView, scroll, stagger } from 'motion';

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const ease = [0.22, 1, 0.36, 1] as const;
const cleanup = new Set<() => void>();

function clearMotion() {
  cleanup.forEach(dispose => dispose());
  cleanup.clear();
}

function track(animation: ReturnType<typeof animate>) {
  const cancel = () => animation.cancel();
  cleanup.add(cancel);
  void animation.then(() => cleanup.delete(cancel));
}

function playMotion() {
  clearMotion();
  if (reduced.matches) return;

  const hero = document.querySelectorAll<HTMLElement>('[data-motion-hero]');
  if (hero.length && window.scrollY < 80) {
    track(animate([...hero], { opacity: [0, 1], y: [18, 0] }, {
      duration: 0.66, delay: stagger(0.075), ease,
    }));
  }

  const reveals = document.querySelectorAll<HTMLElement>('[data-motion-reveal]');
  if (reveals.length) {
    cleanup.add(inView([...reveals], element => {
      const node = element as HTMLElement;
      // Never hide focused content or elements already visible above the fold.
      if (node.matches(':focus-within') || node.getBoundingClientRect().top < innerHeight * 0.75) return;
      track(animate(node, { opacity: [0.6, 1], y: [12, 0] }, { duration: 0.5, ease }));
    }, { amount: 0.18 }));
  }

  document.querySelectorAll<HTMLElement>('[data-textile-parallax]').forEach(node => {
    const effect = animate(node, { y: [0, 25] }, { ease: 'linear' });
    const stop = scroll(effect, { target: node.parentElement ?? node, offset: ['start start', 'end start'] });
    cleanup.add(() => { stop(); effect.cancel(); });
  });
  document.querySelectorAll<HTMLElement>('[data-hero-parallax]').forEach(node => {
    const target = node.closest('section');
    if (!target) return;
    const effect = animate(node, { y: [0, -15] }, { ease: 'linear' });
    const stop = scroll(effect, { target, offset: ['start start', 'end start'] });
    cleanup.add(() => { stop(); effect.cancel(); });
  });
}

document.addEventListener('astro:page-load', playMotion);
document.addEventListener('astro:before-swap', clearMotion);
reduced.addEventListener('change', () => { if (reduced.matches) clearMotion(); });
