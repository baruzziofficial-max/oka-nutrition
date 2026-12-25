'use client';

import { useLocale } from '@/context/LocaleContext';

const isArabic = (text: string) => /[\u0600-\u06FF]/.test(text);

export default function Reviews() {
  const { dict } = useLocale();

  return (
    <section id="avis" className="bg-blue-light text-blue-dark py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-balance">{dict.reviews.heading}</h2>
        <p className="mt-3 text-base font-medium">{dict.reviews.ratingBadge}</p>

        <div className="mt-8 flex gap-4 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 scroll-px-4 md:mx-0 md:px-0 md:grid md:grid-cols-3 md:gap-6 [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
          {dict.reviews.items.map((review) => {
            const arabic = isArabic(review.text);
            return (
              <figure key={review.name} className="shrink-0 w-[82%] md:w-auto snap-start bg-white rounded-3xl p-6 flex flex-col">
                <div className="text-blue-bright text-lg tracking-widest" role="img" aria-label="5/5">★★★★★</div>
                <blockquote lang={arabic ? 'ar' : undefined} dir={arabic ? 'rtl' : 'ltr'} className={`mt-3 text-lg leading-relaxed ${arabic ? 'font-arabic' : ''}`}>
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
