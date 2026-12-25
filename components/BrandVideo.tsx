'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useLocale } from '@/context/LocaleContext';
import { useOrder } from '@/context/OrderContext';

/** La vidéo de la marque dans l'arche : la photo sert de couverture, la vidéo ne se charge qu'au toucher. */
export default function BrandVideo() {
  const { dict } = useLocale();
  const { isOpen } = useOrder();
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  // Pause dès que la vidéo sort de l'écran ou que la commande s'ouvre.
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) el.pause();
    }, { threshold: 0.2 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (isOpen) video.current?.pause();
  }, [isOpen]);

  const start = () => {
    const el = video.current;
    if (!el) return;
    setStarted(true);
    el.currentTime = 0;
    el.play().catch(() => setStarted(false));
    el.focus();
  };

  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-blue-bright">
      <video
        ref={video}
        src="/videos/oka-dht-control.mp4"
        preload="none"
        playsInline
        controls={started}
        tabIndex={started ? 0 : -1}
        onEnded={() => setStarted(false)}
        aria-label={dict.benefits.videoLabel}
        className="absolute inset-0 w-full h-full object-cover"
      />
      {!started && (
        <button type="button" onClick={start} className="group absolute inset-0 w-full h-full cursor-pointer focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-white">
          <Image src="/images/homme-video.jpg" alt={dict.benefits.videoLabel} fill sizes="(max-width: 1023px) 90vw, 460px" className="object-cover object-center" />
          <span className="absolute inset-x-0 bottom-5 mx-auto w-fit flex items-center gap-3 rounded-full bg-white ps-2 pe-5 py-2 text-blue-bright font-semibold shadow-[0_6px_24px_rgba(28,27,25,0.25)] transition-transform group-hover:scale-105 motion-reduce:transition-none">
            <span className="w-10 h-10 rounded-full bg-blue-bright flex items-center justify-center" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white translate-x-px"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5Z" /></svg>
            </span>
            {dict.benefits.watch}
          </span>
        </button>
      )}
    </div>
  );
}
