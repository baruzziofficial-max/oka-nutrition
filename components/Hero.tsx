'use client';

import { useLocale } from '@/context/LocaleContext';

export default function Hero() {
  const { dict } = useLocale();

  return (
    <section id="dht-control" className="text-blue-dark h-[47.5rem] lg:h-[44rem]">
      <div className="relative z-10 mx-auto max-w-6xl px-5 lg:px-4 pt-6 lg:pt-24 text-center lg:text-start">
        <p className="text-base lg:text-lg font-medium">{dict.hero.problem}</p>
        <h1 className="mt-2 text-[clamp(2.9rem,14.2vw,4.75rem)] rtl:text-[clamp(2.4rem,11vw,4rem)] lg:text-[5.5rem] lg:rtl:text-[4.5rem]">
          <span className="font-display block mx-auto lg:mx-0 ltr:max-w-[6.6em] rtl:max-w-[8em]">
            {dict.hero.desktop.headline1} {dict.hero.desktop.headline2}
          </span>
        </h1>
        <p className="mt-4 lg:mt-6 text-balance text-base lg:text-xl">{dict.hero.desktop.description}</p>
        <a href="#offres" className="btn-primary hidden lg:inline-block mt-7">
          {dict.hero.chooseCure}
        </a>
      </div>
    </section>
  );
}
