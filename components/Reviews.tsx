'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale } from '@/context/LocaleContext';

const isArabic = (text: string) => /[\u0600-\u06FF]/.test(text);

/** Un avis à la fois, en grand. Celui du centre est mis en avant et ses étoiles s'allument une par une. */
export default function Reviews() {
  const { dict, locale } = useLocale();
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState(false);
  // Les avis dans la langue de la page d'abord, les autres ensuite.
  const own = (text: string) => Number(isArabic(text) === (locale === 'ar'));
  const items = [...dict.reviews.items].sort((a, b) => own(b.text) - own(a.text));

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const find = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const middle = box.left + box.width / 2;
      let best = 0;
      let distance = Infinity;
      Array.from(el.children).forEach((card, n) => {
        const c = card.getBoundingClientRect();
        const d = Math.abs(c.left + c.width / 2 - middle);
        if (d < distance) {
          distance = d;
          best = n;
        }
      });
      setActive(best);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(find);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const go = (step: number) => {
    const el = track.current;
    const next = el?.children[active + step] as HTMLElement | undefined;
    if (!el || !next) return;
    const box = el.getBoundingClientRect();
    const card = next.getBoundingClientRect();
    el.scrollBy({ left: card.left + card.width / 2 - box.left - box.width / 2, behavior: 'smooth' });
  };

  const arrow = (step: number, label: string) => (
    <button
      type="button"
      onClick={() => go(step)}
      disabled={!items[active + step]}
      aria-label={label}
      className="grid size-12 place-items-center rounded-full bg-white text-blue-bright transition-opacity disabled:opacity-35"
    >
      <svg viewBox="0 0 24 24" className={`size-5 ${(step < 0) !== (locale === 'ar') ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </button>
  );

  return (
    <section id="avis" className="text-blue-dark py-12 lg:py-24 overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 lg:px-4">
        <h2 className="text-[2.6rem] lg:text-6xl"><span className="font-display block">{dict.reviews.heading}</span></h2>
        <p className="mt-3 text-base">{dict.reviews.ratingBadge}</p>
      </div>
      <div
        ref={track}
        data-seen={seen}
        className="reviews mt-7 flex overflow-x-auto snap-x snap-mandatory px-[calc(50%-min(39vw,11.5rem))] [&::-webkit-scrollbar]:hidden [scrollbar-width:none]"
      >
        {items.map((review, n) => {
          const arabic = isArabic(review.text);
          return (
            <figure key={review.name} data-active={n === active} className="review shrink-0 w-[min(78vw,23rem)] snap-center bg-white rounded-t-[12rem] rounded-b-[2rem] px-6 pt-14 pb-8 flex flex-col items-center text-center">
              <span className="font-display text-[9rem] !leading-[0.75] h-[3.6rem]" aria-hidden="true">“</span>
              <blockquote lang={arabic ? 'ar' : undefined} dir={arabic ? 'rtl' : 'ltr'} className={`my-auto py-6 text-[1.3rem] font-medium leading-[1.45] text-balance ${arabic ? 'font-arabic' : ''}`}>
                {review.text}
              </blockquote>
              <div className="flex gap-1 text-[1.35rem] leading-none text-blue-bright" role="img" aria-label="5/5" dir="ltr">
                {[0, 1, 2, 3, 4].map((s) => <span key={s} className="review-star" style={{ '--s': s } as React.CSSProperties}>★</span>)}
              </div>
              <figcaption className="mt-3 text-base font-semibold"><bdi className="inline-block first-letter:uppercase" dir={isArabic(review.name) ? 'rtl' : 'ltr'}>{review.name}</bdi></figcaption>
            </figure>
          );
        })}
      </div>
      <div className="mt-6 flex justify-center gap-3">
        {arrow(-1, dict.reviews.previous)}
        {arrow(1, dict.reviews.next)}
      </div>
    </section>
  );
}
