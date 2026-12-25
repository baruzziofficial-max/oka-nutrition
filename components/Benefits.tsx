'use client';

import { useLocale } from '@/context/LocaleContext';

export default function Benefits() {
  const { dict } = useLocale();

  return (
    <section className="bg-blue-light text-blue-dark py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-balance">{dict.benefits.heading}</h2>
        <div className="mt-8 grid md:grid-cols-3 md:gap-10">
          {dict.benefits.items.map((b) => (
            <div key={b.label} className="py-5 border-t border-[#1c1b19]/15">
              <h3 className="font-heading text-xl font-bold">{b.label}</h3>
              <p className="mt-1 text-base">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
