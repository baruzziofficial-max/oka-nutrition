'use client';

import { useOrder } from '@/context/OrderContext';
import { useLocale } from '@/context/LocaleContext';
import Image from 'next/image';
import { OFFER_IMAGES, OLD_PRICES } from '@/lib/offers';
import { dictionaries } from '@/lib/i18n/dictionaries';
import { normalizeMoroccanPhone } from '@/lib/phone';
import { useState, useEffect, useRef } from 'react';

type Offer = {
  id: string;
  title: string;
  price: number;
  badge: string;
  description: string;
  image: string;
};

type FormData = {
  name: string;
  phone: string;
  city: string;
};

function trackMeta(eventName: string, params: Record<string, unknown>, eventId?: string) {
  if (typeof window === 'undefined' || !(window as any).fbq) return;

  if (eventId) {
    (window as any).fbq('track', eventName, params, { eventID: eventId });
    return;
  }

  (window as any).fbq('track', eventName, params);
}

export default function OrderModal() {
  const { isOpen, selectedOffer, modalLocale, closeModal } = useOrder();
  const { locale: pageLocale } = useLocale();
  const locale = modalLocale ?? pageLocale;
  const dict = dictionaries[locale];
  const [step, setStep] = useState<'offers' | 'form' | 'success'>('offers');
  const [chosenOffer, setChosenOffer] = useState<Offer | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [phoneTouched, setPhoneTouched] = useState(false);
  const trackedCheckoutOfferRef = useRef<string | null>(null);

  useEffect(() => {
    if (isOpen && selectedOffer) {
      setChosenOffer(selectedOffer);
      setStep('form');
      setSubmitError('');

      if (trackedCheckoutOfferRef.current !== selectedOffer.id) {
        const quantity = selectedOffer.id === 'offre-2' ? 3 : 1;
        trackMeta('InitiateCheckout', {
          content_name: selectedOffer.title,
          content_ids: [selectedOffer.id],
          content_type: 'product',
          num_items: quantity,
          value: selectedOffer.price,
          currency: 'MAD',
        });
        trackedCheckoutOfferRef.current = selectedOffer.id;
      }
    }
  }, [isOpen, selectedOffer]);

  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    city: '',
  });

  const offers: Offer[] = [
    {
      id: 'offre-2',
      title: dict.orderModal.offre2.title,
      price: 349,
      badge: dict.orderModal.offre2.badge,
      description: dict.orderModal.offre2.description,
      image: OFFER_IMAGES['offre-2'],
    },
    {
      id: 'offre-1',
      title: dict.orderModal.offre1.title,
      price: 175,
      badge: dict.orderModal.offre1.badge,
      description: dict.orderModal.offre1.description,
      image: OFFER_IMAGES['offre-1'],
    },
  ];

  if (!isOpen) return null;

  const handleClose = () => {
    setStep('offers');
    setChosenOffer(null);
    setFormData({ name: '', phone: '', city: '' });
    setPhoneTouched(false);
    setIsSubmitting(false);
    setSubmitError('');
    trackedCheckoutOfferRef.current = null;
    closeModal();
  };

  const handleSelectOffer = (offer: Offer) => {
    setChosenOffer(offer);
    setStep('form');
    setSubmitError('');

    if (trackedCheckoutOfferRef.current !== offer.id) {
      const quantity = offer.id === 'offre-2' ? 3 : 1;
      trackMeta('InitiateCheckout', {
        content_name: offer.title,
        content_ids: [offer.id],
        content_type: 'product',
        num_items: quantity,
        value: offer.price,
        currency: 'MAD',
      });
      trackedCheckoutOfferRef.current = offer.id;
    }
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const normalizedPhone = normalizeMoroccanPhone(formData.phone);
  const isFormValid =
    formData.name.trim().length >= 2 &&
    Boolean(normalizedPhone) &&
    formData.city.trim().length >= 2;

  const quantityFor = (offer: Offer) => (offer.id === 'offre-2' ? 3 : 1);

  const handleSubmit = async () => {
    if (!chosenOffer || !isFormValid || isSubmitting) return;

    const quantity = quantityFor(chosenOffer);
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          phone: normalizedPhone,
          city: formData.city.trim(),
          offerTitle: chosenOffer.title,
          offerDescription: chosenOffer.description,
          quantity,
          totalAmount: chosenOffer.price,
        }),
      });

      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.ok) {
        throw new Error(result?.error || 'Order could not be saved');
      }

      const orderId = result.orderId ? String(result.orderId) : '';
      const leadEventId = orderId ? `oka_lead_${orderId}` : undefined;

      trackMeta(
        'Lead',
        {
          content_name: chosenOffer.title,
          content_ids: [chosenOffer.id],
          content_type: 'product',
          num_items: quantity,
          value: chosenOffer.price,
          currency: 'MAD',
        },
        leadEventId
      );

      if (typeof window !== 'undefined' && (window as any).ttq) {
        (window as any).ttq.track('SubmitForm', {
          content_id: chosenOffer.id,
          content_name: chosenOffer.title,
          quantity,
          value: chosenOffer.price,
          currency: 'MAD',
        });
      }

      setStep('success');
    } catch (error) {
      console.error('Failed to save order:', error);
      setSubmitError(
        locale === 'ar'
          ? 'تعذر تسجيل الطلب. المرجو المحاولة مرة أخرى.'
          : "Impossible d’enregistrer la commande. Veuillez réessayer."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsappContact = () => {
    if (!chosenOffer) return;
    const quantity = quantityFor(chosenOffer);
    const message = dict.orderModal.whatsappMessage(
      quantity,
      chosenOffer.price,
      formData.name,
      formData.phone,
      formData.city,
      ''
    );
    const url = `https://wa.me/212663822682?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const reassurance =
    locale === 'ar'
      ? 'التوصيل مجاني • الدفع عند الاستلام'
      : 'Livraison gratuite • Paiement à la réception';

  return (
    <div lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-5 md:p-8 text-blue-dark">
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-heading text-2xl font-semibold">
            {step === 'offers'
              ? dict.orderModal.chooseOffer
              : step === 'form'
              ? dict.orderModal.deliveryInfo
              : dict.orderModal.orderReceivedTitle}
          </h2>
          <button
            onClick={handleClose}
            className="w-11 h-11 -me-2 shrink-0 text-3xl font-light leading-none"
            aria-label={locale === 'ar' ? 'إغلاق' : 'Fermer'}
          >
            ×
          </button>
        </div>

        {step === 'offers' && (
          <div className="space-y-3">
            {offers.map((offer) => (
              <button
                key={offer.id}
                type="button"
                onClick={() => handleSelectOffer(offer)}
                className="w-full flex items-center gap-4 p-3 text-start rounded-[0.625rem] border border-[#1c1b19]/20 hover:border-[#2e4db5] transition-colors"
              >
                <span className="relative w-24 h-24 rounded-md overflow-hidden shrink-0">
                  <Image src={offer.image} alt="" fill sizes="96px" className="object-cover" />
                </span>
                <span className="flex-1">
                  <span className="block text-lg font-semibold">{offer.id === 'offre-2' ? dict.hero.product.months3 : dict.hero.product.months1}</span>
                  <span className="block text-sm">{offer.id === 'offre-2' ? dict.hero.product.detail3 : dict.hero.product.detail1}</span>
                  <span className="mt-1 block" dir="ltr">
                    <span className="font-semibold">{offer.price} DH</span>{' '}
                    <s className="text-sm text-[#1c1b19]/70">{OLD_PRICES[offer.id]} DH</s>
                  </span>
                </span>
                <svg className="w-5 h-5 shrink-0 rtl:rotate-180" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            ))}
          </div>
        )}

        {step === 'form' && chosenOffer && (
          <div>
            <div className="flex items-center gap-4 pb-5 mb-5 border-b border-[#1c1b19]/15">
              <div className="relative w-20 h-20 rounded-md overflow-hidden flex-shrink-0">
                <Image src={chosenOffer.image} alt={chosenOffer.title} fill sizes="(max-width: 639px) 80vw, 160px" className="object-cover" />
              </div>
              <div>
                <p className="font-semibold">{chosenOffer.title}</p>
                <p className="text-sm">{chosenOffer.description}</p>
                <p className="mt-1 font-semibold" dir="ltr">{chosenOffer.price} DH <s className="text-sm font-medium text-[#1c1b19]/75">{OLD_PRICES[chosenOffer.id]} DH</s></p>
              </div>
            </div>

            <div className="mb-5 text-sm leading-relaxed">
              {reassurance}
              <span className="block">{dict.hero.delay}</span>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium mb-1.5">
                  {dict.orderModal.fullName}
                </label>
                <input
                  type="text"
                  autoComplete="name"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder={dict.orderModal.fullNamePlaceholder}
                  className="w-full border border-[#1c1b19]/30 rounded-[0.625rem] px-4 py-3 text-base focus:outline-2 focus:outline-[#2e4db5] focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5">
                  {dict.orderModal.phone}
                </label>
                <input
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  dir="ltr"
                  maxLength={24}
                  aria-invalid={phoneTouched && Boolean(formData.phone.trim()) && !normalizedPhone}
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  onBlur={() => setPhoneTouched(true)}
                  placeholder={dict.orderModal.phonePlaceholder}
                  className="w-full border border-[#1c1b19]/30 rounded-[0.625rem] px-4 py-3 text-base focus:outline-2 focus:outline-[#2e4db5] focus:border-transparent"
                />
                {phoneTouched && formData.phone.trim() && !normalizedPhone && (
                  <p className="mt-1 text-sm text-red-600" role="alert">
                    {locale === 'ar'
                      ? 'دخل رقم هاتف مغربي صحيح، مثلاً 0612345678.'
                      : 'Saisis un numéro marocain valide, ex. 0612345678.'}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5">
                  {dict.orderModal.city}
                </label>
                <input
                  type="text"
                  autoComplete="address-level2"
                  value={formData.city}
                  onChange={(e) => handleChange('city', e.target.value)}
                  placeholder={dict.orderModal.cityPlaceholder}
                  className="w-full border border-[#1c1b19]/30 rounded-[0.625rem] px-4 py-3 text-base focus:outline-2 focus:outline-[#2e4db5] focus:border-transparent"
                />
              </div>
            </div>

            <p className="mt-3 text-sm text-[#1c1b19]/75">
              {locale === 'ar'
                ? 'سيتم تأكيد عنوان التوصيل معك قبل الإرسال.'
                : 'Ton adresse de livraison sera confirmée avec toi avant expédition.'}
            </p>

            {submitError && (
              <p className="mt-4 text-sm text-red-600 text-center" role="alert">
                {submitError}
              </p>
            )}

            <div className="flex gap-3 mt-5">
              <button
                onClick={() => setStep('offers')}
                disabled={isSubmitting}
                className="btn-outline flex-1 py-3 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {dict.orderModal.back}
              </button>
              <button
                onClick={handleSubmit}
                disabled={!isFormValid || isSubmitting}
                className="btn-primary flex-1 py-3 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {dict.orderModal.confirmOrder}
              </button>
            </div>
          </div>
        )}

        {step === 'success' && (
          <div className="text-center py-6">
            <svg className="w-12 h-12 mx-auto mb-4 text-blue-bright" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="M7.5 12.5l3 3 6-6.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <p className="">{dict.orderModal.orderReceivedMessage}</p>
            <p className="mt-3 text-sm font-medium text-[#1c1b19]/75">
              {locale === 'ar'
                ? 'سنتواصل معك لتأكيد الطلب وعنوان التوصيل قبل الإرسال.'
                : 'Nous te contacterons pour confirmer la commande et l’adresse avant expédition.'}
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <button onClick={handleClose} className="btn-primary py-3 px-10">
                {dict.orderModal.close}
              </button>
              <button onClick={handleWhatsappContact} className="btn-outline py-3 px-10">
                {locale === 'ar' ? 'تواصل معنا على واتساب' : 'Nous contacter sur WhatsApp'}
              </button>
            </div>
          </div>
        )}

        {step === 'offers' && (
          <p className="mt-6 text-center text-sm text-[#1c1b19]/75">{dict.orderModal.selectPrompt}</p>
        )}
      </div>
    </div>
  );
}
