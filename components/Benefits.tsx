'use client';

import { useLocale } from '@/context/LocaleContext';

export default function Benefits() {
  const { dict } = useLocale();

  return (
    <section className="bg-white text-blue-dark">
      <div className="mx-auto max-w-6xl px-5 lg:px-4 py-16 lg:py-24">
        <h2 className="font-heading text-3xl lg:text-4xl font-semibold text-balance">{dict.benefits.heading}</h2>
        <div className="mt-8 grid md:grid-cols-3 gap-7 md:gap-12">
          {dict.benefits.items.map((b) => (
            <div key={b.label}>
              <h3 className="text-lg font-semibold">{b.label}</h3>
              <p className="mt-1 text-base leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 lg:mt-16 pt-12 lg:pt-16 border-t border-[#1c1b19]/15 grid lg:grid-cols-2 gap-4 lg:gap-16">
          <h2 className="font-heading text-3xl lg:text-4xl font-semibold">{dict.hero.routineHeading}</h2>
          <p className="text-base lg:text-lg leading-relaxed">{dict.faq.items[1].a}</p>
        </div>
      </div>
    </section>
  );
}
