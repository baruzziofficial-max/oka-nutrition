'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { useLocale } from '@/context/LocaleContext';

const BEAT = 1300;

/**
 * Le titre est l'image : « Donne-lui » puis un chiffre géant qui compte 1, 2, 3.
 * À chaque mois un flacon arrive, et le 3e se pose entre les 2 autres, comme dans l'offre.
 */
export default function Routine() {
  const { dict } = useLocale();
  const scene = useRef<HTMLDivElement>(null);

  // Sans animation ni JavaScript, la scène est déjà à 3.
  useEffect(() => {
    const el = scene.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.5) return;
    const timers: number[] = [];
    el.dataset.step = '0';
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        [1, 2, 3].forEach((n) => timers.push(window.setTimeout(() => { el.dataset.step = String(n); }, (n - 1) * BEAT + 100)));
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
      el.dataset.step = '3';
    };
  }, []);

  return (
    <section className="[overflow-x:clip] mx-auto max-w-6xl px-5 lg:px-4 py-12 lg:py-20 text-blue-dark grid lg:grid-cols-2 lg:gap-x-16 lg:grid-rows-[auto_1fr]">
      <h2 className="lg:row-start-1 lg:pt-6 text-[2.6rem] lg:text-7xl">
        <span className="sr-only">{dict.hero.routineHeading}</span>
        <span className="font-display block" aria-hidden="true">{dict.hero.routineStart.replace(/-/g, '\u2011')}</span>
      </h2>
      <div className="mt-6 lg:mt-0 lg:col-start-2 lg:row-start-1 lg:row-span-2 [container-type:inline-size]" aria-hidden="true">
        <div ref={scene} data-step="3" className="count relative mx-auto h-[107cqw]">
          {[1, 2, 3].map((n) => (
            <span key={n} data-n={n} className="count-digit font-display absolute start-[-1cqw] top-0 !leading-[0.72] text-[100cqw]">{n}</span>
          ))}
          <span className="count-word font-display absolute start-[60cqw] top-[3cqw] !leading-none text-[15.5cqw]">{dict.hero.months}</span>
          {[1, 2, 3].map((n) => (
            <span key={n} data-n={n} className="count-bottle absolute bottom-0 left-1/2 w-[37cqw]">
              <span className="absolute inset-x-[6%] bottom-[2.5%] h-[7%] rounded-[50%] bg-black/25 blur-md" />
              <Image src="/images/flacon-seul.webp" alt="" width={1160} height={1870} sizes="(max-width: 1023px) 40vw, 220px" className="relative h-auto w-full" />
            </span>
          ))}
        </div>
      </div>
      <p className="mt-6 lg:mt-5 lg:row-start-2 max-w-md text-pretty text-base lg:text-lg leading-relaxed">{dict.hero.routineText}</p>
    </section>
  );
}
