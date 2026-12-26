'use client';

import HairStory from '@/components/HairStory';
import { useLocale } from '@/context/LocaleContext';

export default function Benefits() {
  const { dict } = useLocale();

  return (
    <section className="overflow-x-clip text-blue-dark pt-12 pb-8 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 lg:px-4 grid lg:grid-cols-2 lg:gap-20 lg:items-center">
        <h2 className="text-[2.6rem] lg:text-6xl"><span className="font-display block">{dict.benefits.heading}</span></h2>
        <HairStory />
      </div>
    </section>
  );
}
