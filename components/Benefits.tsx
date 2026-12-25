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
      </div>
    </section>
  );
}
