'use client';

import Image from 'next/image';
import { useLocale } from '@/context/LocaleContext';

export default function Routine() {
  const { dict } = useLocale();

  return (
    <section className="mx-auto max-w-6xl px-3 lg:px-4 py-8 lg:py-12">
      <div className="overflow-hidden rounded-[2rem] bg-blue-bright text-white grid lg:grid-cols-2 lg:min-h-[34rem]">
        <div className="px-6 pt-10 pb-2 lg:p-16 lg:self-center">
          <h2 className="text-5xl lg:text-7xl"><span className="font-display block !text-white ltr:max-w-[5.2em]">{dict.hero.routineHeading.replace(/-/g, '\u2011')}</span></h2>
          <p className="mt-5 max-w-md text-base lg:text-lg leading-relaxed">{dict.faq.items[1].a}</p>
        </div>
        {/* Arche crème, flacon coupé par le bord du bloc. */}
        <div className="relative h-[24rem] lg:h-auto">
          <div className="absolute -bottom-px inset-x-0 mx-auto w-[78%] max-w-[24rem] h-[88%] lg:h-[82%] rounded-t-full bg-blue-light" aria-hidden="true" />
          <Image src="/images/flacon-seul.webp" alt="Flacon Öka DHT Control" width={1160} height={1870} sizes="300px" className="absolute inset-x-0 mx-auto top-[24%] lg:top-[28%] w-[62%] max-w-[18.5rem] h-auto" />
        </div>
      </div>
    </section>
  );
}
