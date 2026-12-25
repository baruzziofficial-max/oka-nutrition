'use client';

import { useLocale } from '@/context/LocaleContext';

const isArabic = (text: string) => /[\u0600-\u06FF]/.test(text);

export default function Reviews() {
  const { dict } = useLocale();

  return (
    <section id="avis" className="bg-white text-blue-dark py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 lg:px-4">
        <h2 className="text-6xl lg:text-8xl"><span className="font-display block">{dict.reviews.heading}</span></h2>
        <p className="mt-3 text-base">{dict.reviews.ratingBadge}</p>

        <div className="mt-8 flex gap-4 overflow-x-auto snap-x snap-mandatory -mx-5 px-5 scroll-px-5 md:mx-0 md:px-0 md:grid md:grid-cols-3 md:gap-6 [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
          {dict.reviews.items.map((review) => {
            const arabic = isArabic(review.text);
            return (
              <figure key={review.name} className="shrink-0 w-[82%] md:w-auto snap-start border border-[#1c1b19]/15 rounded-[0.625rem] p-6 flex flex-col">
                <div className="text-blue-dark text-sm tracking-widest" role="img" aria-label="5/5">★★★★★</div>
                <blockquote lang={arabic ? 'ar' : undefined} dir={arabic ? 'rtl' : 'ltr'} className={`mt-3 text-base leading-relaxed ${arabic ? 'font-arabic' : ''}`}>
                  {review.text}
                </blockquote>
                <figcaption className="mt-auto pt-5 text-sm font-semibold capitalize">{review.name}</figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
