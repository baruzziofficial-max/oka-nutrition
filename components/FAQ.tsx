'use client';

import { useLocale } from '@/context/LocaleContext';

export default function FAQ() {
  const { dict } = useLocale();

  return (
    <section id="faq" className="bg-white text-blue-dark py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-5">
        <h2 className="text-6xl lg:text-8xl"><span className="font-display block">{dict.faq.heading}</span></h2>
        <div className="mt-6 border-b border-[#1c1b19]/20">
          {dict.faq.items.map((faq) => (
            <details key={faq.q} className="group border-t border-[#1c1b19]/20">
              <summary className="flex justify-between items-center gap-4 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-base md:text-lg font-medium">
                {faq.q}
                <span aria-hidden="true" className="text-2xl font-normal leading-none transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="pb-5 leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
