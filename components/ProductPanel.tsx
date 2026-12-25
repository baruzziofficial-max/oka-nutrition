'use client';

import { useState } from 'react';
import Image from 'next/image';
import { OFFER_IMAGES, OLD_PRICES } from '@/lib/offers';
import { useOrder, type Offer } from '@/context/OrderContext';
import { useLocale } from '@/context/LocaleContext';

export default function ProductPanel() {
  const { openModal } = useOrder();
  const { dict } = useLocale();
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
    <section id="offres" className="bg-white text-blue-dark scroll-mt-16">
      <div className="mx-auto max-w-6xl lg:px-4 lg:py-20 grid lg:grid-cols-2 lg:gap-16 lg:items-center">
        <div className="relative aspect-[10/9] bg-blue-light">
          <Image src={selected.image} alt={selected.description} fill sizes="(max-width: 1023px) 100vw, 560px" className="object-cover" />
        </div>

        <div className="px-5 py-8 lg:p-0">
          <h2 className="text-6xl lg:text-7xl"><span className="font-display block">{product.name}</span></h2>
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
                    className={`flex items-center gap-4 rounded-[0.625rem] border p-4 cursor-pointer has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#1c1b19] ${
                      active ? 'border-[#2e4db5] ring-1 ring-[#2e4db5]' : 'border-[#1c1b19]/20'
                    }`}
                  >
                    <input type="radio" name="cure" value={o.id} checked={active} onChange={() => setSelectedId(o.id)} className="w-5 h-5 shrink-0 accent-[#2e4db5]" />
                    <span className="flex-1">
                      <span className="block font-semibold">{o.duration}</span>
                      <span className="block text-sm">{o.detail}</span>
                    </span>
                    <span dir="ltr" className="text-end">
                      <span className="block font-semibold text-lg whitespace-nowrap">{o.price} DH</span>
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
