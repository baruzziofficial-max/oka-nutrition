'use client';

import Image from 'next/image';
import { useLocale } from '@/context/LocaleContext';

export default function Benefits() {
  const { dict } = useLocale();

  return (
    <section className="text-blue-dark">
      <div className="mx-auto max-w-6xl px-5 lg:px-4 pt-10 pb-14 lg:py-24 grid lg:grid-cols-2 gap-12 lg:gap-20 lg:items-center">
        {/* L'arche de l'affiche : une blanche derrière, la photo sur fond bleu devant. */}
        <div className="relative mx-auto w-full max-w-[30rem] pe-5 pt-5">
          <div className="absolute inset-y-0 end-0 start-5 rounded-t-full bg-white" aria-hidden="true" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-blue-bright">
            <Image src="/images/homme-video.jpg" alt="Homme tenant un flacon Öka DHT Control" fill sizes="(max-width: 1023px) 90vw, 460px" className="object-cover object-center" />
          </div>
        </div>
        <div>
          <h2 className="text-[2.6rem] lg:text-6xl"><span className="font-display block">{dict.benefits.heading}</span></h2>
          <div className="mt-7 grid gap-3">
            {dict.benefits.items.map((b) => (
              <div key={b.label} className="rounded-[1.25rem] bg-white p-5">
                <h3 className="text-lg font-semibold text-blue-bright">{b.label}</h3>
                <p className="mt-1 text-base leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
