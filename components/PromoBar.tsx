'use client';

import { useLocale } from '@/context/LocaleContext';

/* Deux moitiés identiques : quand la première est sortie, la seconde a pris sa place et le défilement ne saute pas. */
const COPIES = Array.from({ length: 16 }, (_, i) => i);

export default function PromoBar() {
  const { dict } = useLocale();

  return (
    <div className="promo-bar overflow-hidden bg-blue-bright py-2.5 text-[0.8rem] sm:text-sm font-medium text-white">
      <p className="sr-only">{dict.promoBar.text}</p>
      <div className="promo-track flex w-max" aria-hidden="true">
        {COPIES.map((i) => (
          <span key={i} className="promo-copy flex shrink-0 items-center whitespace-nowrap">
            {dict.promoBar.text}
            <span className="promo-dot mx-6 size-1 rounded-full bg-white" />
          </span>
        ))}
      </div>
    </div>
  );
}
