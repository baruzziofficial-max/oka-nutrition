'use client';

import { useLocale } from '@/context/LocaleContext';

export default function PromoBar() {
  const { dict } = useLocale();

  return (
    <div className="bg-blue-bright text-white text-xs sm:text-sm font-semibold py-2.5 px-4 text-center">
      {dict.promoBar.text}
    </div>
  );
}
