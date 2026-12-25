'use client';

import { useState } from 'react';
import Image from 'next/image';
import { OFFER_IMAGES, OLD_PRICES } from '@/lib/offers';
import { useOrder, type Offer } from '@/context/OrderContext';
import { useLocale } from '@/context/LocaleContext';

export default function ProductPanel() {
  const { openModal } = useOrder();
  const { dict, locale } = useLocale();
  const [selectedId, setSelectedId] = useState('offre-2');
  const { product, packs } = dict.hero;

  const options: (Offer & { duration: string; detail: string })[] = [
    { id: 'offre-2', ...packs.offre2, price: 349, image: OFFER_IMAGES['offre-2'], duration: product.months3, detail: product.detail3 },
    { id: 'offre-1', ...packs.offre1, price: 175, image: OFFER_IMAGES['offre-1'], duration: product.months1, detail: product.detail1 },
  ];
  const selected = options.find((o) => o.id === selectedId) ?? options[0];

  const order = () => {
    const { id, title, price, badge, description, image } = selected;
    openModal({ id, title, price, badge, description, image });
  };

  return (
    <section id="offres" className="text-blue-dark scroll-mt-16">
      <div className="mx-auto max-w-6xl lg:px-4 lg:py-20 grid lg:grid-cols-2 lg:gap-16 lg:items-center">
        <div className="lg:order-2">
          {/* L'offre, juste au-dessus des flacons. Elle suit la cure choisie. */}
          <div data-offer className="relative z-10 px-5 lg:px-0 -mb-10 lg:mb-5 text-center">
            <div className="gift-offer">
            <div className="mx-auto w-full max-w-[25rem] lg:max-w-none rounded-[1.25rem] bg-blue-bright text-white px-5 py-3.5 lg:py-5 flex items-center justify-center gap-4 lg:gap-6">
              <strong dir="ltr" className="text-[2.1rem] lg:text-[2.75rem] leading-none font-bold tracking-tight whitespace-nowrap">{selected.price} DH</strong>
              <span className="text-start text-sm lg:text-base font-semibold leading-snug">
                <span className="block">{product.insteadOf} <s dir="ltr" className="inline-block font-medium text-white/80">{OLD_PRICES[selected.id]} DH</s></span>
                <span className="block">{selectedId === 'offre-2' ? product.deal : selected.detail}</span>
              </span>
            </div>
            <p className="mt-2.5 text-sm lg:text-base font-medium text-blue-bright">{product.reassure}</p>
            </div>
          </div>
          <div className="relative aspect-[1449/1620] overflow-hidden lg:rounded-[2rem]" dir="ltr">
            <Image src="/images/promo-solo.jpg" alt="" fill sizes="(max-width: 1023px) 100vw, 560px" className="scene-fade object-cover" />
            {/* Les 2 flacons achetés. Le 3e arrive de l'accueil (PromoStory). */}
            <Image
              src="/images/promo-duo.jpg"
              alt={selectedId === 'offre-2' ? selected.description : ''}
              fill
              sizes="(max-width: 1023px) 100vw, 560px"
              className={`scene-fade object-cover transition-opacity duration-300 ${selectedId === 'offre-2' ? '' : 'opacity-0'}`}
            />
            <div data-gift-slot className="absolute left-[30.02%] top-[24.07%] w-[40.03%] aspect-[1160/1870]">
              <div className="gift-shadow absolute left-[12%] bottom-[3.2%] w-[82%] h-[4.5%] rounded-[50%] bg-black/45 blur-[6px]" />
            </div>
            <span
              data-on={selectedId === 'offre-2'}
              className="gift-badge absolute z-30 left-[41.6%] top-[11%] rounded-full bg-blue-bright text-white w-[16.8%] aspect-square flex flex-col items-center justify-center text-center"
            >
              <span dir={locale === 'ar' ? 'rtl' : 'ltr'} className="text-[13px] sm:text-xl lg:text-lg font-semibold leading-tight">{product.gift}</span>
            </span>
          </div>
        </div>

        <div className="px-5 pt-2 pb-8 lg:p-0">
          <h2 className="text-[2.6rem] lg:text-6xl"><span className="font-display block">{product.name}</span></h2>
          <p className="mt-1 text-base">{product.type}</p>
          <p className="mt-4 text-base leading-relaxed">
            {dict.hero.formulaSummary}{' '}
            <a href="#formule" className="underline underline-offset-4 hover:text-blue-bright">{dict.hero.formulaLink}</a>
          </p>

          <fieldset className="mt-7">
            <legend className="text-sm font-medium">{product.choose}</legend>
            <div className="mt-3 grid gap-3">
              {options.map((o) => {
                const active = o.id === selectedId;
                return (
                  <label
                    key={o.id}
                    className={`flex items-center gap-4 rounded-[1.25rem] border-2 bg-white p-4 cursor-pointer has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#1c1b19] ${
                      active ? 'border-[#2e4db5]' : 'border-transparent'
                    }`}
                  >
                    <input type="radio" name="cure" value={o.id} checked={active} onChange={() => setSelectedId(o.id)} className="w-5 h-5 shrink-0 accent-[#2e4db5]" />
                    <span className="flex-1">
                      <span className="block font-semibold">{o.duration}</span>
                      <span className="block text-sm">{o.detail}</span>
                    </span>
                    <span dir="ltr" className="text-end">
                      <span className="block font-bold text-lg text-blue-bright whitespace-nowrap">{o.price} DH</span>
                      <s className="block text-sm text-[#1c1b19]/70 whitespace-nowrap">{OLD_PRICES[o.id]} DH</s>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
          <p className="mt-3 text-sm min-h-5">{selectedId === 'offre-2' ? dict.hero.savings : ''}</p>

          <button type="button" onClick={order} className="btn-primary mt-4 w-full min-h-13">
            {product.order}, <span dir="ltr">{selected.price} DH</span>
          </button>

          <ul className="mt-6 text-sm">
            {[dict.hero.shipping, dict.hero.delay, dict.hero.payment].map((t) => (
              <li key={t} className="py-3 border-t border-[#1c1b19]/15">{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
