'use client';

import dynamic from 'next/dynamic';
import PromoBar from '@/components/PromoBar';
import Header from '@/components/Header';
import PromoStory from '@/components/PromoStory';
import WhatsAppButton from '@/components/WhatsAppButton';
import TikTokPixel from '@/components/TikTokPixel';
import MobileOrderBar from '@/components/MobileOrderBar';
import MetaPixel from '@/components/MetaPixel';

const Benefits = dynamic(() => import('@/components/Benefits'));
const Formula = dynamic(() => import('@/components/Formula'));
const Routine = dynamic(() => import('@/components/Routine'));
const Reviews = dynamic(() => import('@/components/Reviews'));
const FAQ = dynamic(() => import('@/components/FAQ'));
const Footer = dynamic(() => import('@/components/Footer'));
const OrderModal = dynamic(() => import('@/components/OrderModal'), { ssr: false });

export default function HomePage() {
  return (
    <div className="bg-blue-light">
      <TikTokPixel />
      <MetaPixel />
      <PromoBar />
      <Header />
      <main>
        <PromoStory />
        <Benefits />
        <Formula />
        <Routine />
        <Reviews />
        <FAQ />
      </main>
      <Footer />
      <OrderModal />
      <WhatsAppButton />
      <MobileOrderBar />
    </div>
  );
}
