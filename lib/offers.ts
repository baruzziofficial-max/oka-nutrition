import type { Offer } from '@/context/OrderContext';

// Prix barrés : 199 DH le flacon, soit 597 DH pour 3 flacons.
export const OLD_PRICES: Record<Offer['id'], number> = {
  'offre-1': 199,
  'offre-2': 597,
};

export const OFFER_IMAGES: Record<Offer['id'], string> = {
  'offre-1': '/images/promo-1-mois.jpg',
  'offre-2': '/images/promo-3-mois.jpg',
};
