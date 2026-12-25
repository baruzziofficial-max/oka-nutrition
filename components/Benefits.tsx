'use client';

import Image from 'next/image';
import { useLocale } from '@/context/LocaleContext';

const images = ['/images/icon-benefit-1.jpg', '/images/icon-benefit-2.jpg', '/images/icon-benefit-3.jpg'];

export default function Benefits() {
  const { dict } = useLocale();

  return (
    <section className="bg-white text-blue-dark py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-balance">{dict.benefits.heading}</h2>

        <div className="mt-8 grid md:grid-cols-3 gap-8">
          {dict.benefits.items.map((b, idx) => (
            <div key={b.label}>
              {/* Le haut des photos contient un titre incrusté : on le rogne. */}
              <div className="relative aspect-[3/2] rounded-3xl overflow-hidden">
                <Image src={images[idx]} alt="" fill sizes="(max-width: 767px) 92vw, 33vw" className="object-cover object-bottom" />
              </div>
              <h3 className="mt-4 font-heading text-xl font-bold">{b.label}</h3>
              <p className="mt-1 text-base">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
