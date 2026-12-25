'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import Image from 'next/image';
import { useLocale } from '@/context/LocaleContext';

export default function Hero() {
  const { dict, locale } = useLocale();
  const section = useRef<HTMLElement>(null);
  const bottle = useRef<HTMLDivElement>(null);

  // Le flacon se redresse pendant que l'accueil sort de l'écran.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let current = 0;

    const tick = () => {
      frame = 0;
      const el = section.current;
      if (!el || !bottle.current) return;
      const progress = Math.min(1, Math.max(0, window.scrollY / (el.offsetHeight * 0.75)));
      const target = reduce.matches ? 0 : progress;
      current += (target - current) * 0.14;
      if (Math.abs(target - current) < 0.001) current = target;
      bottle.current.style.setProperty('--turn', current.toFixed(4));
      if (current !== target) frame = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    wake();
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake);
    reduce.addEventListener('change', wake);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', wake);
      reduce.removeEventListener('change', wake);
    };
  }, []);

  return (
    <section ref={section} id="dht-control" className="relative overflow-hidden bg-white text-blue-dark h-[57rem] lg:h-[47rem]">
      <div className="relative z-10 mx-auto max-w-6xl px-5 lg:px-4 pt-7 lg:pt-14">
        <p className="text-base lg:text-lg font-medium">{dict.hero.problem}</p>
        <h1 className="mt-2 text-[clamp(5rem,25.5vw,8.5rem)] lg:text-[10.5rem]">
          <span className="font-display block ltr:max-w-[3.9em] rtl:max-w-[9em]">
            {dict.hero.desktop.headline1} {dict.hero.desktop.headline2}
          </span>
        </h1>
        <p className="mt-4 text-base lg:text-lg">{dict.hero.desktop.description}</p>
        <p className="mt-2 text-base lg:text-lg">
          {dict.hero.product.months3} : <strong dir="ltr" className="inline-block font-semibold">349 DH</strong>{' '}
          <s dir="ltr" className="inline-block text-[#1c1b19]/70">597 DH</s>
        </p>
        <a href="#offres" className="btn-primary hidden lg:inline-block mt-7">
          {dict.hero.chooseCure}
        </a>
      </div>
      <div ref={bottle} style={{ '--side': locale === 'ar' ? -1 : 1 } as CSSProperties} className="hero-bottle absolute top-[26.5rem] -end-[15%] w-[92%] max-w-[27rem] sm:end-[4%] lg:top-10 lg:end-[6%] lg:max-w-none lg:w-[30rem]">
        <Image src="/images/flacon-seul.webp" alt="Flacon Öka DHT Control" width={1160} height={1870} sizes="(max-width: 1023px) 92vw, 480px" className="w-full h-auto" priority />
      </div>
    </section>
  );
}
