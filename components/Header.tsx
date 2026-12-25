'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useOrder } from '@/context/OrderContext';
import { useLocale } from '@/context/LocaleContext';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { openModal } = useOrder();
  const { dict, locale, otherLocaleHref } = useLocale();

  const tabs = [
    { href: '#dht-control', label: dict.header.tabs.dhtControl },
    { href: '#formule', label: dict.header.tabs.formule },
    { href: '#avis', label: dict.header.tabs.avis },
    { href: '#faq', label: dict.header.tabs.faq },
  ];

  return (
    <header className="sticky top-0 z-50 bg-blue-light border-b border-[#0b1b5c]/10">
      <div className="mx-auto max-w-6xl px-4 h-16 grid grid-cols-[1fr_auto_1fr] items-center">
        <div>
          <button
            type="button"
            className="md:hidden w-11 h-11 -ms-2 flex items-center justify-center text-blue-dark"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Menu"
            aria-expanded={isMenuOpen}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeWidth={2} d={isMenuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 8h16M4 16h16'} />
            </svg>
          </button>
          <nav className="hidden md:flex items-center gap-7">
            {tabs.map((tab) => (
              <Link key={tab.href} href={tab.href} className="text-sm font-medium whitespace-nowrap text-blue-dark hover:text-blue-bright transition">
                {tab.label}
              </Link>
            ))}
          </nav>
        </div>

        <Link href={locale === 'ar' ? '/ar' : '/'}>
          <Image src="/images/logo-marine.png" alt="Öka Nutrition" width={398} height={280} className="h-11 w-auto" loading="eager" />
        </Link>

        <div className="flex items-center justify-end gap-4">
          <Link href={otherLocaleHref} className="min-h-11 flex items-center text-sm font-semibold text-blue-dark hover:text-blue-bright transition whitespace-nowrap">
            {locale === 'fr' ? 'العربية' : 'Français'}
          </Link>
          <button type="button" onClick={() => openModal()} className="btn-primary hidden md:block text-sm !px-6 !py-2.5">
            {dict.header.commander}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav className="px-4 pb-4 flex flex-col md:hidden">
          {tabs.map((tab) => (
            <Link key={tab.href} href={tab.href} onClick={() => setIsMenuOpen(false)} className="py-3 text-lg font-semibold text-blue-dark">
              {tab.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
