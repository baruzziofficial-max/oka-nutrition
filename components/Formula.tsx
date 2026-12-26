'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { useLocale } from '@/context/LocaleContext';

/** La gélule se forme quand on arrive : ses deux moitiés s'emboîtent, puis les 6 actifs en sortent un par un. */
export default function Formula() {
  const { dict } = useLocale();
  const capsule = useRef<HTMLDivElement>(null);

  // Sans animation ni JavaScript, tout est déjà en place.
  useEffect(() => {
    const el = capsule.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.dataset.capsule = 'closed';
    let timer = 0;
    const open = () => {
      el.dataset.capsule = 'open';
      observer.disconnect();
    };
    // Elle se forme quand elle est presque entière à l'écran, sans compter l'en-tête ni la barre de commande.
    // Sur un petit écran, ou si le client s'arrête pour lire, une partie suffit après un court instant.
    const whole = Math.min(0.9, ((window.innerHeight - 150) / el.offsetHeight) * 0.9);
    const half = Math.min(window.innerHeight < 700 ? 0.3 : 0.5, whole);
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        if (entry.intersectionRatio >= whole) open();
        else if (entry.intersectionRatio >= half) timer = window.setTimeout(open, 1200);
      },
      { threshold: [half, whole], rootMargin: '-64px 0px -84px 0px' },
    );
    observer.observe(el);
    return () => {
      clearTimeout(timer);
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
        <div ref={capsule} className="capsule mx-auto w-full max-w-[25rem] lg:max-w-[29rem]">
          <div className="relative grid grid-cols-[1fr_min(31vw,8.4rem)_1fr]">
            <div className="capsule-shell relative col-start-2 row-start-1">
              <Image src="/images/gelule-bas.webp" alt="" width={480} height={1392} sizes="(max-width: 1023px) 31vw, 135px" className="capsule-bottom h-auto w-full" />
              <Image src="/images/gelule-haut.webp" alt="" width={480} height={1392} sizes="(max-width: 1023px) 31vw, 135px" className="capsule-top absolute inset-0 h-auto w-full" />
            </div>
            <dl className="absolute inset-x-0 top-0 bottom-[12%] grid grid-cols-[1fr_min(31vw,8.4rem)_1fr] grid-rows-3 items-end">
              {dict.formula.composition.map((c, n) => {
                const start = n % 2 === 0;
                return (
                  <div
                    key={c.name}
                    data-side={start ? 'start' : 'end'}
                    className={`capsule-item relative flex flex-col-reverse pb-2.5 ${start ? 'col-start-1 pe-2 text-start' : 'col-start-3 ps-2 text-end'}`}
                    style={{ '--n': n, gridRow: Math.floor(n / 2) + 1 } as React.CSSProperties}
                  >
                    <dt className="mt-1 text-[0.9rem] lg:text-base leading-tight">
                      {c.name}
                      {/* Le trait relie l'actif à la gélule. */}
                      <span aria-hidden="true" className={`absolute bottom-0 h-[1.5px] bg-blue-bright ${start ? 'start-0 -end-3' : 'end-0 -start-3'}`}>
                        <span className={`absolute top-1/2 size-2.5 -translate-y-1/2 rounded-full border-[1.5px] border-blue-bright bg-white ${start ? '-end-2.5' : '-start-2.5'}`} />
                      </span>
                    </dt>
                    <dd className="text-[1.45rem] lg:text-[1.8rem] leading-none font-bold tracking-tight whitespace-nowrap text-blue-bright"><bdi dir="ltr">{c.amount}</bdi></dd>
                  </div>
                );
              })}
            </dl>
          </div>
          <p className="capsule-item mt-7 text-center text-base font-semibold text-blue-bright" style={{ '--n': 6 } as React.CSSProperties}>{dict.formula.perServing}</p>
        </div>
      </div>
    </section>
  );
}
