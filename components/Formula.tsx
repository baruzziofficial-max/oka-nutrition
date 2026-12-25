'use client';

import Image from 'next/image';
import { useLocale } from '@/context/LocaleContext';

export default function Formula() {
  const { dict } = useLocale();

  return (
    <section id="formule" className="bg-white text-blue-dark overflow-hidden scroll-mt-16">
      <div className="mx-auto max-w-6xl px-4 pt-14 md:pt-20 grid md:grid-cols-2 gap-10 md:gap-16 md:items-end">
        <div className="md:pb-20">
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-balance">{dict.formula.heading}</h2>
          <p className="mt-4 text-base md:text-lg">{dict.formula.mobileSubtitle}</p>

          <p className="mt-8 text-sm font-semibold">{dict.formula.perServing}</p>
          <dl className="mt-2">
            {dict.formula.composition.map((c) => (
              <div key={c.name} className="flex justify-between items-baseline py-3 border-t border-[#1c1b19]/15">
                <dt className="text-lg font-medium">{c.name}</dt>
                <dd className="font-heading text-xl font-bold" dir="ltr">{c.amount}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 rounded-2xl bg-blue-light px-5 py-4 text-base font-medium">{dict.formula.posology}</p>
        </div>

        <div className="relative mx-auto w-full max-w-[20rem] md:max-w-md aspect-[4/5]">
          <div className="absolute inset-0 rounded-t-full bg-blue-light" />
          <Image src="/images/flacon.webp" alt="Flacon Öka DHT Control" width={560} height={890} className="absolute top-[11%] left-1/2 -translate-x-1/2 w-[72%] h-auto max-w-none" />
        </div>
      </div>
    </section>
  );
}
