export type Locale = 'fr' | 'ar';

export type Dictionary = {
  meta: { title: string; description: string };
  header: {
    tabs: { dhtControl: string; formule: string; avis: string; faq: string };
    commander: string;
  };
  promoBar: { text: string };
  hero: {
    rating: string;
    chooseCure: string;
    seeFormula: string;
    commander: string;
    shipping: string;
    payment: string;
    product: { name: string; type: string; months3: string; months1: string; detail3: string; detail1: string; order: string; choose: string; gift: string; deal: string; bottles3: string; capsules: string; dose: string; reassure: string[]; insteadOf: string };
    routineHeading: string;
    routineText: string;
    routineStart: string;
    months: string;
    heroOffer: string;
    formulaSummary: string;
    formulaLink: string;
    problem: string;
    delay: string;
    insteadOf: string;
    savings: string;
    packs: {
      offre2: { title: string; badge: string; description: string };
      offre1: { title: string; badge: string; description: string };
    };
        desktop: {
      headline1: string;
      headline2: string;
      description: string;
      originalPrice: string;
      oneMonthLabel: string;
      threeMonthLabel: string;
    };
  };
  benefits: {
    pause: string;
    play: string;
    watch: string;
    videos: string[];
    close: string;
    heading: string;
    items: { label: string; desc: string }[];
  };
  formula: {
    heading: string;
    headingHighlight: string;
     mobileSubtitle: string;
    tags: string;
    ingredients: string;
    posology: string;
    perServing: string;
    composition: { name: string; amount: string }[];
  };
  offers: {
    ratingBadge: string;
    limitedOffer: string;
    heading1: string;
    price: string;
    badge: string;
    ctaMain: string;
    ctaOutline: string;
  };
  productOffers: {
    heading: string;
    offre2: { title: string; badge: string; description: string };
    offre1: { title: string; badge: string; description: string };
    cta: string;
  };
  results: {
    heading: string;
    before: string;
    after: string;
    caption: string;
    note: string;
  };
  reviews: {
    previous: string;
    next: string;
    heading: string;
    ratingBadge: string;
    items: { name: string; text: string }[];
  };
  faq: {
    heading: string;
    items: { q: string; a: string }[];
  };
  finalCta: {
    heading: string;
    price: string;
    body: string;
    cta: string;
  };
  footer: {
    description: string;
    usefulLinks: string;
    offresLink: string;
    avisLink: string;
    faqLink: string;
    followUs: string;
    instagram: string;
    copyright: string;
    help: string;
    whatsapp: string;
    disclaimer: string;
  };
  orderModal: {
    chooseOffer: string;
    deliveryInfo: string;
    offre1: { title: string; badge: string; description: string };
    offre2: { title: string; badge: string; description: string };
    commander: string;
    fullName: string;
    fullNamePlaceholder: string;
    phone: string;
    phonePlaceholder: string;
    city: string;
    cityPlaceholder: string;
    address: string;
    addressPlaceholder: string;
     back: string;
    confirmOrder: string;
    whatsappStepTitle: string;
    whatsappStepMessage: string;
    confirmWhatsapp: string;
    skipWhatsapp: string;
    orderReceivedTitle: string;
    orderReceivedMessage: string;
    close: string;
    selectPrompt: string;
    whatsappMessage: (quantity: number, price: number, name: string, phone: string, city: string, address: string) => string;
  };
  whatsappButton: { message: string };
};