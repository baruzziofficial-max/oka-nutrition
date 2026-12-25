'use client';

import { useEffect, useState } from 'react';
import { useOrder } from '@/context/OrderContext';
import { useLocale } from '@/context/LocaleContext';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function MobileOrderBar() {
  const { isOpen, openModal } = useOrder();
  const { locale } = useLocale();
  const arabic = locale === 'ar';
  const [hidden, setHidden] = useState(false);

  // La barre s'efface quand le bouton « Commander » de la fiche est à l'écran.
  useEffect(() => {
    const button = document.querySelector('[data-order]');
    if (!button) return;
    const observer = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), { rootMargin: '-64px 0px -8px 0px' });
    observer.observe(button);
    return () => observer.disconnect();
  }, []);

  if (isOpen) return null;

  return (
    <>
      <div className="h-[calc(5rem+env(safe-area-inset-bottom))] lg:hidden" aria-hidden="true" />
      <div inert={hidden} className={`fixed inset-x-0 bottom-0 z-40 transition-transform duration-300 motion-reduce:transition-none ${hidden ? 'translate-y-full' : ''} rounded-t-[1.5rem] bg-white shadow-[0_-6px_24px_rgba(28,27,25,0.08)] px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] lg:hidden`} dir={arabic ? 'rtl' : 'ltr'}>
        <div className="flex items-center gap-3">
          <button type="button" className="btn-primary flex-1 min-h-12 py-3" onClick={() => openModal()}>
            {arabic ? 'اختر العرض المناسب لك' : 'Choisir ma cure'}
          </button>
          <WhatsAppButton inBar />
        </div>
      </div>
    </>
  );
}
