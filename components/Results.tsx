'use client';

import Image from 'next/image';
import { useLocale } from '@/context/LocaleContext';

export default function Results() {
  const { dict } = useLocale();

  return (
    <section className="bg-white text-blue-dark py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4 grid md:grid-cols-2 gap-8 md:gap-16 md:items-center">
        <div>
          <h2 className="md:hidden mb-6 font-heading text-3xl font-bold">{dict.results.heading}</h2>
          {/* La photo a toujours l'avant à gauche, même en arabe. */}
          <div dir="ltr" className="relative aspect-[900/582] rounded-3xl overflow-hidden">
            <Image src="/images/results-2.jpg" alt={`${dict.results.before} / ${dict.results.after}`} fill sizes="(max-width: 767px) 92vw, 50vw" className="object-cover" />
            <span className="absolute bottom-3 left-3 bg-white text-blue-dark text-xs font-bold px-3 py-1.5 rounded-full">{dict.results.before}</span>
            <span className="absolute bottom-3 right-3 bg-blue-bright text-white text-xs font-bold px-3 py-1.5 rounded-full">{dict.results.after}</span>
          </div>
          <p className="mt-3 text-sm">{dict.results.caption}. {dict.results.note}</p>
        </div>
        <div>
          <h2 className="hidden md:block mb-8 font-heading text-5xl font-bold text-balance">{dict.results.heading}</h2>
          <blockquote>
            <p className="font-heading text-xl md:text-2xl font-semibold leading-snug">{dict.results.testimonial.text}</p>
            <footer className="mt-4 text-base font-medium text-blue-bright">{dict.results.testimonial.name}</footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
