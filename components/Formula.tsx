'use client';

import { useEffect, useRef } from 'react';
import { useLocale } from '@/context/LocaleContext';

/** La formule est dans la gélule : elle se redresse, s'ouvre, et les 6 actifs apparaissent un par un. */
export default function Formula() {
  const { dict } = useLocale();
  const capsule = useRef<HTMLDivElement>(null);

  // Sans animation ni JavaScript, la gélule est déjà ouverte.
  useEffect(() => {
    const el = capsule.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.5) return;
    el.dataset.capsule = 'closed';
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.capsule = 'open';
        observer.disconnect();
      },
      { threshold: 0.55 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      delete el.dataset.capsule;
    };
  }, []);

  return (
    <section id="formule" className="text-blue-dark scroll-mt-16">
      <div className="mx-auto max-w-6xl px-5 lg:px-4 py-10 lg:py-24 grid lg:grid-cols-2 gap-8 lg:gap-16 lg:items-center">
        <div>
          <h2 className="text-[2.6rem] lg:text-6xl"><span className="font-display block">{dict.formula.heading}</span></h2>
          <p className="mt-4 text-base lg:text-lg leading-relaxed max-w-md">{dict.formula.mobileSubtitle}</p>
          <p className="mt-4 text-base lg:text-lg leading-relaxed max-w-md">{dict.formula.posology}</p>
        </div>
        <div ref={capsule} className="capsule relative mx-auto h-[33rem] w-full max-w-[20rem]">
          {/* Dessinée d'après la vraie gélule : crème, deux moitiés de même taille. */}
          <div className="capsule-shell absolute inset-0 m-auto" aria-hidden="true">
            <div className="capsule-body absolute inset-x-[0.5%] top-[45%] bottom-0" />
            <div className="capsule-cap absolute inset-x-0 top-0" />
          </div>
          <p className="capsule-item absolute inset-x-0 top-[5.1rem] text-center text-xl font-semibold text-blue-bright" style={{ '--n': 0 } as React.CSSProperties}>{dict.formula.perServing}</p>
          <dl className="absolute inset-x-3 top-[9.9rem] grid grid-cols-2 gap-y-[1.85rem] text-center">
            {dict.formula.composition.map((c, n) => (
              <div key={c.name} className={`capsule-item flex flex-col-reverse ${n < 2 ? 'mb-[3.4rem]' : ''}`} style={{ '--n': n + 1 } as React.CSSProperties}>
                <dt className="mt-1 text-base leading-tight">{c.name}</dt>
                <dd className="text-[2.05rem] leading-none font-bold tracking-tight tabular-nums text-blue-bright" dir="ltr">{c.amount}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
