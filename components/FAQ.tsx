'use client';

import { useLocale } from '@/context/LocaleContext';

export default function FAQ() {
  const { dict } = useLocale();

  return (
    <section id="faq" className="bg-white text-blue-dark py-14 md:py-20">
      <div className="mx-auto max-w-3xl px-4">
        <h2 className="font-heading text-3xl md:text-5xl font-bold">{dict.faq.heading}</h2>
        <div className="mt-6 border-b border-[#0b1b5c]/20">
          {dict.faq.items.map((faq) => (
            <details key={faq.q} className="group border-t border-[#0b1b5c]/20">
              <summary className="flex justify-between items-center gap-4 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-base md:text-lg font-semibold">
                {faq.q}
                <span aria-hidden="true" className="text-2xl leading-none text-blue-bright transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="pb-5 leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
