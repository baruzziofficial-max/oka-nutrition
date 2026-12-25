'use client';

import { useOrder } from '@/context/OrderContext';
import { useLocale } from '@/context/LocaleContext';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function MobileOrderBar() {
  const { isOpen, openModal } = useOrder();
  const { locale } = useLocale();
  const arabic = locale === 'ar';
  if (isOpen) return null;

  return (
    <>
      <div className="h-[calc(6.5rem+env(safe-area-inset-bottom))] lg:hidden" aria-hidden="true" />
      <div className="fixed inset-x-0 bottom-0 z-40 rounded-t-[1.5rem] bg-white shadow-[0_-6px_24px_rgba(28,27,25,0.08)] px-4 pt-2.5 pb-[calc(0.75rem+env(safe-area-inset-bottom))] lg:hidden" dir={arabic ? 'rtl' : 'ltr'}>
        <p className="mb-1.5 text-center text-xs text-blue-dark">
          {arabic ? 'توصيل مجاني • الدفع عند الاستلام' : 'Livraison gratuite • Paiement à réception'}
        </p>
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
