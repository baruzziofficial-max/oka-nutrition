'use client';

import { useLocale } from '@/context/LocaleContext';

export default function PromoBar() {
  const { dict } = useLocale();

  return (
    <div className="bg-white text-blue-bright text-xs sm:text-sm font-medium py-2.5 px-4 text-center">
      {dict.promoBar.text}
    </div>
  );
}
