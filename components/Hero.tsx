'use client';

import { useLocale } from '@/context/LocaleContext';

export default function Hero() {
  const { dict } = useLocale();

  return (
    <section id="dht-control" className="bg-white text-blue-dark h-[54rem] lg:h-[47rem]">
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
    </section>
  );
}
