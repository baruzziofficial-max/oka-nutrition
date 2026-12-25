'use client';

import { useLocale } from '@/context/LocaleContext';

export default function FAQ() {
  const { dict } = useLocale();

  return (
    <section id="faq" className="text-blue-dark py-12 lg:py-24">
      <div className="mx-auto max-w-3xl px-5">
        <h2 className="text-[2.6rem] lg:text-6xl"><span className="font-display block">{dict.faq.heading}</span></h2>
        <div className="mt-7 grid gap-3">
          {dict.faq.items.map((faq) => (
            <details key={faq.q} className="group rounded-[1.25rem] bg-white px-5">
              <summary className="flex justify-between items-center gap-4 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-base md:text-lg font-medium">
                {faq.q}
                <span aria-hidden="true" className="text-2xl font-normal leading-none text-blue-bright transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="pb-5 leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
