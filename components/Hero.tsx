'use client';

import { useLocale } from '@/context/LocaleContext';

export default function Hero() {
  const { dict } = useLocale();
  const { product } = dict.hero;

  return (
    <section id="dht-control" className="text-blue-dark h-[52rem] lg:h-[46rem]">
      <div className="relative z-10 mx-auto max-w-6xl px-5 lg:px-4 pt-6 lg:pt-16 text-center lg:text-start">
        <p className="text-base lg:text-lg font-medium">{dict.hero.problem}</p>
        <h1 className="mt-2 text-[clamp(2.9rem,14.2vw,4.75rem)] rtl:text-[clamp(2.4rem,11vw,4rem)] lg:text-[5.5rem] lg:rtl:text-[4.5rem]">
          <span className="font-display block mx-auto lg:mx-0 ltr:max-w-[6.6em] rtl:max-w-[8em]">
            {dict.hero.desktop.headline1} {dict.hero.desktop.headline2}
          </span>
        </h1>
        <div className="mt-5 lg:mt-8 mx-auto lg:mx-0 w-full max-w-[25rem] lg:max-w-[29rem] rounded-[1.25rem] bg-blue-bright text-white px-5 py-3.5 lg:px-7 lg:py-5 flex items-center justify-center gap-4 lg:gap-6">
          <strong dir="ltr" className="text-[2.1rem] lg:text-[2.75rem] leading-none font-bold tracking-tight whitespace-nowrap">349 DH</strong>
          <span className="text-start text-sm lg:text-base font-semibold leading-snug">
            <span className="block">{product.insteadOf} <s dir="ltr" className="inline-block font-medium text-white/80">597 DH</s></span>
            <span className="block">{product.deal}</span>
          </span>
        </div>
        <p className="mt-3 lg:mt-4 text-sm lg:text-base font-medium text-blue-bright">{product.reassure}</p>
        <a href="#offres" className="btn-primary hidden lg:inline-block mt-7">
          {dict.hero.chooseCure}
        </a>
      </div>
    </section>
  );
}
