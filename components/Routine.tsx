'use client';

import Image from 'next/image';
import { useLocale } from '@/context/LocaleContext';

export default function Routine() {
  const { dict } = useLocale();

  return (
    <section className="bg-[#e4dccf] text-blue-dark">
      <div className="grid lg:grid-cols-2">
        <div className="relative aspect-square lg:aspect-auto lg:min-h-[40rem] lg:order-2">
          <Image src="/images/flacon-detail.jpg" alt="Flacon Öka DHT Control" fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" />
        </div>
        <div className="px-5 py-12 lg:px-16 xl:px-24 lg:self-center">
          <h2 className="font-heading font-semibold leading-[1.05] text-4xl lg:text-6xl">{dict.hero.routineHeading}</h2>
          <p className="mt-5 max-w-md text-base lg:text-lg leading-relaxed">{dict.faq.items[1].a}</p>
        </div>
      </div>
    </section>
  );
}
