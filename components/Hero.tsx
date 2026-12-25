'use client';

import Image from 'next/image';
import { useLocale } from '@/context/LocaleContext';

export default function Hero() {
  const { dict } = useLocale();

  return (
    <section id="dht-control" className="bg-white text-blue-dark">
      <div className="grid lg:grid-cols-2 lg:min-h-[38rem]">
        <div className="relative aspect-square sm:aspect-[4/3] lg:aspect-auto lg:order-2 bg-[#dcd6cc]">
          <Image
            src="/images/hero-homme.jpg"
            alt="Öka DHT Control"
            fill
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="object-cover object-[50%_28%]"
            priority
          />
        </div>
        <div className="px-5 py-7 lg:px-16 xl:px-24 lg:self-center">
          <p className="text-base font-medium">{dict.hero.problem}</p>
          <h1 className="mt-2 font-heading font-semibold leading-[1.05] text-[2.25rem] sm:text-5xl xl:text-7xl">
            {dict.hero.desktop.headline1} {dict.hero.desktop.headline2}
          </h1>
          <p className="mt-4 text-base lg:text-lg">{dict.hero.desktop.description}</p>
          <p className="mt-3 text-base lg:text-lg">
            {dict.hero.product.months3} : <strong dir="ltr" className="inline-block font-semibold">349 DH</strong>{' '}
            <s dir="ltr" className="inline-block text-[#1c1b19]/70">597 DH</s>
          </p>
          <a href="#offres" className="btn-primary hidden lg:inline-block mt-8">
            {dict.hero.chooseCure}
          </a>
        </div>
      </div>
    </section>
  );
}
