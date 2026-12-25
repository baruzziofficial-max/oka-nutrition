'use client';

import Image from 'next/image';
import Price from '@/components/Price';
import { OFFER_IMAGES } from '@/lib/offers';
import { useOrder } from '@/context/OrderContext';
import { useLocale } from '@/context/LocaleContext';

export default function FinalCTA() {
  const { openModal } = useOrder();
  const { dict } = useLocale();

  return (
    <section className="bg-blue-light text-blue-dark px-4 py-14 md:py-20">
      <div className="mx-auto max-w-6xl bg-blue-bright text-white rounded-3xl overflow-hidden grid md:grid-cols-2">
        <div className="p-7 md:p-14 flex flex-col justify-center items-start">
          <h2 className="font-heading text-3xl md:text-5xl font-bold leading-tight text-balance">{dict.finalCta.heading}</h2>
          <p className="mt-3 mb-5 text-base md:text-lg">{dict.finalCta.body}</p>
          <Price offerId="offre-2" price={349} insteadOf={dict.hero.insteadOf} className="text-5xl" oldClassName="text-white" />
          <button type="button" onClick={() => openModal()} className="mt-7 min-h-13 px-9 rounded-full bg-blue-light text-blue-dark font-semibold hover:bg-white transition">
            {dict.finalCta.cta}
          </button>
        </div>
        <div className="relative aspect-[10/9] md:aspect-auto md:min-h-[26rem]">
          <Image src={OFFER_IMAGES['offre-2']} alt="" fill sizes="(max-width: 767px) 92vw, 576px" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
