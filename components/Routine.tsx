'use client';

import Image from 'next/image';
import { useLocale } from '@/context/LocaleContext';

export default function Routine() {
  const { dict } = useLocale();

  return (
    <section className="bg-blue-bright text-white">
      <div className="grid lg:grid-cols-2">
        <div className="relative aspect-square lg:aspect-auto lg:min-h-[40rem] lg:order-2">
          <Image src="/images/flacon-detail.jpg" alt="Flacon Öka DHT Control" fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" />
        </div>
        <div className="px-5 py-12 lg:px-16 xl:px-24 lg:self-center">
          <h2 className="text-8xl lg:text-[7.5rem]"><span className="font-display block">{dict.hero.routineHeading}</span></h2>
          <p className="mt-5 max-w-md text-base lg:text-lg leading-relaxed">{dict.faq.items[1].a}</p>
        </div>
      </div>
    </section>
  );
}
