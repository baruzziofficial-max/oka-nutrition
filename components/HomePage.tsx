'use client';

import dynamic from 'next/dynamic';
import PromoBar from '@/components/PromoBar';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import WhatsAppButton from '@/components/WhatsAppButton';
import TikTokPixel from '@/components/TikTokPixel';
import MobileOrderBar from '@/components/MobileOrderBar';
import MetaPixel from '@/components/MetaPixel';

const Benefits = dynamic(() => import('@/components/Benefits'));
const Formula = dynamic(() => import('@/components/Formula'));
const Results = dynamic(() => import('@/components/Results'));
const Reviews = dynamic(() => import('@/components/Reviews'));
const FAQ = dynamic(() => import('@/components/FAQ'));
const FinalCTA = dynamic(() => import('@/components/FinalCTA'));
const Footer = dynamic(() => import('@/components/Footer'));
const OrderModal = dynamic(() => import('@/components/OrderModal'), { ssr: false });

export default function HomePage() {
  return (
    <>
      <TikTokPixel />
      <MetaPixel />
      <PromoBar />
      <Header />
      <main>
        <Hero />
        <Formula />
        <Benefits />
        <Results />
        <Reviews />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <OrderModal />
      <WhatsAppButton />
      <MobileOrderBar />
    </>
  );
}
