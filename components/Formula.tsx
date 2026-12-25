'use client';

import { useLocale } from '@/context/LocaleContext';

export default function Formula() {
  const { dict } = useLocale();

  return (
    <section id="formule" className="text-blue-dark scroll-mt-16">
      <div className="mx-auto max-w-6xl px-5 lg:px-4 py-10 lg:py-24 grid lg:grid-cols-2 gap-8 lg:gap-16">
        <div>
          <h2 className="text-[2.6rem] lg:text-6xl"><span className="font-display block">{dict.formula.heading}</span></h2>
          <p className="mt-4 text-base lg:text-lg leading-relaxed max-w-md">{dict.formula.mobileSubtitle}</p>
          <p className="mt-4 text-base lg:text-lg leading-relaxed max-w-md">{dict.formula.posology}</p>
        </div>
        <div className="rounded-[1.5rem] bg-white px-5 pt-6 pb-3 lg:px-8 lg:pt-8 lg:pb-5">
          <p className="text-sm font-medium">{dict.formula.perServing}</p>
          <dl className="mt-3">
            {dict.formula.composition.map((c) => (
              <div key={c.name} className="flex justify-between items-baseline py-3.5 border-t border-[#1c1b19]/10">
                <dt className="text-base lg:text-lg">{c.name}</dt>
                <dd className="text-base lg:text-lg font-semibold tabular-nums text-blue-bright" dir="ltr">{c.amount}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
