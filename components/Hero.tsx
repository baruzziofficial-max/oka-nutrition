'use client';

import Image from 'next/image';
import Price from '@/components/Price';
import { OFFER_IMAGES } from '@/lib/offers';
import { useOrder, type Offer } from '@/context/OrderContext';
import { useLocale } from '@/context/LocaleContext';

export default function Hero() {
  const { openModal } = useOrder();
  const { dict } = useLocale();

  const packs: Offer[] = [
    {
      id: 'offre-2',
      title: dict.hero.packs.offre2.title,
      price: 349,
      badge: dict.hero.packs.offre2.badge,
      description: dict.hero.packs.offre2.description,
      image: OFFER_IMAGES['offre-2'],
    },
    {
      id: 'offre-1',
      title: dict.hero.packs.offre1.title,
      price: 175,
      badge: dict.hero.packs.offre1.badge,
      description: dict.hero.packs.offre1.description,
      image: OFFER_IMAGES['offre-1'],
    },
  ];

  return (
    <section id="dht-control" className="bg-blue-light text-blue-dark">
      <div className="mx-auto max-w-6xl px-4 pt-8 lg:pt-14 grid lg:grid-cols-2 gap-8 lg:gap-16 lg:items-center">
        <div className="text-center lg:text-start lg:pb-14">
          <p className="mb-2 text-lg sm:text-xl font-semibold">{dict.hero.problem}</p>
          <h1 className="font-heading font-bold leading-[1.08] text-[2.125rem] sm:text-5xl xl:text-6xl">
            <span className="block">{dict.hero.desktop.headline1}</span>
            <span className="block text-blue-bright">{dict.hero.desktop.headline2}</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg font-medium text-balance">{dict.hero.desktop.description}</p>
          <div className="mt-5 flex flex-col items-center lg:items-start">
            <span className="text-sm font-medium">{dict.hero.heroOffer}</span>
            <Price offerId="offre-2" price={349} insteadOf={dict.hero.insteadOf} className="text-4xl text-blue-bright" />
          </div>
          <a href="#offres" className="btn-primary hidden lg:inline-block mt-7 !py-4 !px-10">
            {dict.hero.chooseCure}
          </a>
        </div>

        <div className="relative w-full max-w-[21rem] sm:max-w-md mx-auto aspect-[4/5] rounded-t-full overflow-hidden bg-[#e7e2d8]">
          <Image src="/images/hero-homme.jpg" alt="Öka DHT Control" fill sizes="(max-width: 1023px) 340px, 448px" className="object-cover object-[50%_35%]" priority />
        </div>
      </div>

      <div className="bg-white">
        <ul className="mx-auto max-w-6xl px-4 py-5 flex flex-col sm:flex-row items-center justify-center gap-x-12 gap-y-1 text-sm font-semibold">
          <li>{dict.hero.shipping}</li>
          <li>{dict.hero.delay}</li>
          <li>{dict.hero.payment}</li>
        </ul>
      </div>

      <div id="offres" className="mx-auto max-w-5xl px-4 py-14 md:py-20 scroll-mt-16">
        <h2 className="text-center font-heading text-3xl md:text-5xl font-bold">{dict.hero.chooseCure}</h2>
        <p className="mt-3 text-center text-sm font-medium">{dict.hero.rating}</p>
        <p className="mt-5 mx-auto max-w-md text-center text-base text-balance">
          {dict.hero.formulaSummary}{' '}
          <a href="#formule" className="inline-block py-1 font-semibold text-blue-bright underline underline-offset-4">{dict.hero.formulaLink}</a>
        </p>

        <div className="mt-8 grid md:grid-cols-2 gap-5 md:gap-8">
          {packs.map((pack) => {
            const best = pack.id === 'offre-2';
            return (
              <article key={pack.id} className="rounded-3xl overflow-hidden flex flex-col bg-white">
                <div className="relative aspect-[10/9]">
                  <Image src={pack.image} alt={pack.description} fill sizes="(max-width: 767px) 92vw, 480px" className="object-cover" />
                </div>
                <div className="p-6 md:p-8 flex flex-col flex-1">
                  <h3 className="font-heading text-2xl font-bold">{pack.title}</h3>
                  <p className="mt-1 mb-4 text-base">{pack.description}</p>
                  <Price
                    offerId={pack.id}
                    price={pack.price}
                    insteadOf={dict.hero.insteadOf}
                    className="text-5xl text-blue-bright"
                  />
                  {best && <p className="mt-2 text-sm font-semibold">{dict.hero.savings}</p>}
                  <div className="mt-auto pt-6">
                    <button
                      type="button"
                      onClick={() => openModal(pack)}
                      className={`w-full min-h-13 ${best ? 'btn-primary' : 'btn-outline'}`}
                    >
                      {dict.hero.commander}
                    </button>
                    <p className="mt-3 text-center text-sm">{dict.hero.delay}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
