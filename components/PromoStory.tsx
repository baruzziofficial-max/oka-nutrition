'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Hero from '@/components/Hero';
import ProductPanel from '@/components/ProductPanel';
import { useLocale } from '@/context/LocaleContext';

const START_ANGLE = 34;

/**
 * Raconte la promo : 2 flacons attendent dans la fiche produit, et celui de
 * l'accueil descend avec le défilement pour se poser au milieu. C'est l'offert.
 */
export default function PromoStory() {
  const { locale } = useLocale();
  const root = useRef<HTMLDivElement>(null);
  const bottle = useRef<HTMLDivElement>(null);
  const side = locale === 'ar' ? 1 : -1;

  useEffect(() => {
    const wrap = root.current;
    const el = bottle.current;
    const slot = wrap?.querySelector<HTMLElement>('[data-gift-slot]');
    if (!wrap || !el || !slot) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let current = -1;
    let path = { x: 0, y: 0, scale: 1, end: 1 };

    const measure = () => {
      const w = wrap.getBoundingClientRect();
      const s = slot.getBoundingClientRect();
      const badge = wrap.querySelector<HTMLElement>('[data-gift-badge]');
      // offsetTop ignore l'animation d'apparition de la pastille.
      const badgeTop = badge?.parentElement ? badge.parentElement.getBoundingClientRect().top + badge.offsetTop : Infinity;
      // Là où s'arrête le lien « Nos offres ».
      const offer = wrap.querySelector<HTMLElement>('#offres');
      const anchorTop = offer ? offer.getBoundingClientRect().top - parseFloat(getComputedStyle(offer).scrollMarginTop || '0') : Infinity;
      // offsetLeft / offsetTop ignorent la transformation en cours.
      path = {
        x: s.left - w.left + s.width / 2 - (el.offsetLeft + el.offsetWidth / 2),
        y: s.top - w.top + s.height / 2 - (el.offsetTop + el.offsetHeight / 2),
        scale: s.width / el.offsetWidth,
        // Posé un peu au-dessus du milieu de l'écran, et toujours avant que « 1 offert » passe sous l'en-tête.
        end: Math.max(1, window.scrollY + Math.min(s.top + s.height / 2 - window.innerHeight * 0.44, badgeTop - 96, anchorTop - 8)),
      };
    };

    const draw = (p: number) => {
      const e = p * p * (3 - 2 * p);
      el.style.setProperty('--x', `${(path.x * e).toFixed(2)}px`);
      el.style.setProperty('--y', `${(path.y * p).toFixed(2)}px`);
      el.style.setProperty('--s', (1 + (path.scale - 1) * e).toFixed(4));
      el.style.setProperty('--r', `${(side * START_ANGLE * (1 - e)).toFixed(2)}deg`);
      el.style.setProperty('--idle', (1 - e).toFixed(3));
      wrap.dataset.landed = String(p > 0.985);
    };

    const tick = () => {
      frame = 0;
      const raw = Math.min(1, Math.max(0, window.scrollY / path.end));
      const target = reduce.matches ? Math.round(raw) : raw;
      if (current < 0 || reduce.matches) current = target;
      current += (target - current) * 0.2;
      if (Math.abs(target - current) < 0.0008) current = target;
      draw(current);
      if (current !== target) frame = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const remeasure = () => {
      measure();
      wake();
    };

    remeasure();
    const observer = new ResizeObserver(remeasure);
    observer.observe(wrap);
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', remeasure);
    reduce.addEventListener('change', wake);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', remeasure);
      reduce.removeEventListener('change', wake);
    };
  }, [side]);

  return (
    <div ref={root} className="promo-story relative overflow-x-clip">
      <Hero />
      <ProductPanel />
      <div
        ref={bottle}
        className="gift-bottle pointer-events-none absolute z-20 top-[18.5rem] end-[11%] w-[78%] max-w-[25rem] sm:end-[calc(50%-12.5rem)] lg:top-8 lg:end-[6%] lg:max-w-none lg:w-[28rem]"
      >
        <Image src="/images/flacon-seul.webp" alt="Flacon Öka DHT Control" width={1160} height={1870} sizes="(max-width: 1023px) 78vw, 450px" className="w-full h-auto" priority />
      </div>
    </div>
  );
}
