'use client';

import HairStory from '@/components/HairStory';
import VideoTiles from '@/components/VideoTiles';
import { useLocale } from '@/context/LocaleContext';

export default function Benefits() {
  const { dict } = useLocale();

  return (
    <section className="text-blue-dark pt-10 pb-8 lg:py-24">
      <VideoTiles />
      <div className="mx-auto max-w-6xl px-5 lg:px-4 pt-12 lg:pt-24 grid lg:grid-cols-2 lg:gap-20 lg:items-center">
        <h2 className="text-[2.6rem] lg:text-6xl"><span className="font-display block">{dict.benefits.heading}</span></h2>
        <HairStory />
      </div>
    </section>
  );
}
