'use client';

import Image from 'next/image';
import { useLocale } from '@/context/LocaleContext';

export default function Benefits() {
  const { dict } = useLocale();

  return (
    <section className="bg-white text-blue-dark">
      <div className="grid lg:grid-cols-2">
        <div className="relative aspect-square lg:aspect-auto lg:min-h-[42rem] bg-[#dcd6cc]">
          <Image src="/images/hero-homme.jpg" alt="Homme tenant un flacon Öka DHT Control" fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover object-[50%_28%]" />
        </div>
        <div className="px-5 py-14 lg:px-16 xl:px-24 lg:self-center">
          <h2 className="text-6xl lg:text-8xl"><span className="font-display block">{dict.benefits.heading}</span></h2>
          <div className="mt-8">
            {dict.benefits.items.map((b) => (
              <div key={b.label} className="py-5 border-t border-[#1c1b19]/15">
                <h3 className="text-lg font-semibold">{b.label}</h3>
                <p className="mt-1 text-base leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
