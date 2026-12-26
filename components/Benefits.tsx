'use client';

import BrandVideo from '@/components/BrandVideo';
import HairArches from '@/components/HairArches';
import { useLocale } from '@/context/LocaleContext';

export default function Benefits() {
  const { dict } = useLocale();

  return (
    <section className="text-blue-dark">
      <div className="mx-auto max-w-6xl px-5 lg:px-4 pt-10 pb-14 lg:py-24 grid lg:grid-cols-2 gap-12 lg:gap-20 lg:items-center">
        {/* L'arche de l'affiche : une blanche derrière, la vidéo de la marque devant. */}
        <div className="relative mx-auto w-full max-w-[30rem] pe-5 pt-5">
          <div className="absolute inset-y-0 end-0 start-5 rounded-t-full bg-white" aria-hidden="true" />
          <BrandVideo />
        </div>
        <div>
          <h2 className="text-[2.6rem] lg:text-6xl"><span className="font-display block">{dict.benefits.heading}</span></h2>
          <HairArches />
        </div>
      </div>
    </section>
  );
}
