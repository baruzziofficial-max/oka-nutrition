'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { useLocale } from '@/context/LocaleContext';

/* Trois podiums qui montent : un flacon par mois. */
const STEPS = [
  { height: 'h-[3.6rem] lg:h-[5rem]', body: 'bg-[#d9ccb6] text-blue-dark', top: 'bg-[#e6dcca]' },
  { height: 'h-[6.6rem] lg:h-[9rem]', body: 'bg-[#d9ccb6] text-blue-dark', top: 'bg-[#e6dcca]' },
  { height: 'h-[9.6rem] lg:h-[13rem]', body: 'bg-blue-bright text-white', top: 'bg-[#4562c4]' },
];

export default function Routine() {
  const { dict } = useLocale();
  const scene = useRef<HTMLUListElement>(null);

  // Les flacons se posent l'un après l'autre à l'arrivée à l'écran. Sans animation, ils sont déjà posés.
  useEffect(() => {
    const el = scene.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.6) return;
    el.dataset.months = 'wait';
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.months = 'go';
        observer.disconnect();
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      delete el.dataset.months;
    };
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-5 lg:px-4 py-12 lg:py-20 text-blue-dark grid lg:grid-cols-2 gap-8 lg:gap-20 lg:items-center">
      <div>
        <h2 className="text-[2.6rem] lg:text-6xl"><span className="font-display block">{dict.hero.routineHeading.replace(/-/g, '\u2011')}</span></h2>
        <p className="mt-4 max-w-md text-pretty text-base lg:text-lg leading-relaxed">{dict.hero.routineText}</p>
      </div>
      <ul ref={scene} className="months mx-auto grid w-full max-w-[30rem] grid-cols-3 items-end gap-2 lg:gap-4">
        {STEPS.map((step, n) => (
          <li key={n} className="flex flex-col items-center" style={{ '--n': n } as React.CSSProperties}>
            <Image src="/images/flacon-seul.webp" alt="" width={1160} height={1870} sizes="(max-width: 1023px) 32vw, 150px" className="month-bottle relative z-10 h-auto w-[96%] -mb-[17%]" />
            <div className={`month-step relative w-full ${step.height} ${step.body} rounded-b-[50%_0.9rem] flex items-center justify-center pt-4`}>
              <span className={`absolute inset-x-0 -top-[0.9rem] h-[1.8rem] rounded-[50%] ${step.top}`} aria-hidden="true" />
              <span className="month-label relative text-[1.05rem] lg:text-xl font-semibold">{dict.hero.month} {n + 1}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
