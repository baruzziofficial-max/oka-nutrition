'use client';

import Image from 'next/image';
import { useLocale } from '@/context/LocaleContext';

export default function Footer() {
  const { dict } = useLocale();

  return (
    <footer
      id="contact"
      className="bg-blue-light text-blue-dark pt-10 pb-4 border-t border-[#0b1b5c]/10"
    >
      <div className="mx-auto max-w-6xl px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Logo & Description */}
        <div>
          <Image
            src="/images/logo-marine.png"
            alt="OKA Nutrition"
            width={398}
            height={280}
            className="h-20 w-auto"
          />

          <p className="mt-4 text-blue-dark text-sm leading-relaxed max-w-xs">
            {dict.footer.description}
          </p>
        </div>

        {/* Useful Links */}
        <div>
          <h4 className="text-base font-bold">
            {dict.footer.usefulLinks}
          </h4>

          <div className="h-3" />

          <ul className="space-y-3 text-sm">
            <li>
              <a
                href="#offres"
                className="text-blue-dark hover:text-blue-bright transition"
              >
                {dict.footer.offresLink}
              </a>
            </li>

            <li>
              <a
                href="#avis"
                className="text-blue-dark hover:text-blue-bright transition"
              >
                {dict.footer.avisLink}
              </a>
            </li>

            <li>
              <a
                href="#faq"
                className="text-blue-dark hover:text-blue-bright transition"
              >
                {dict.footer.faqLink}
              </a>
            </li>
          </ul>
        </div>

        {/* Follow Us */}
        <div>
          <h4 className="text-base font-bold">
            {dict.footer.followUs}
          </h4>

          <div className="h-3" />

          {/* Instagram */}
          <a
            href="https://www.instagram.com/okanutrition"
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-fit items-center gap-3 text-blue-dark hover:text-blue-bright transition group"
          >
            <span className="w-9 h-9 rounded-full bg-blue-bright text-white flex items-center justify-center shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                <rect x="4" y="4" width="16" height="16" rx="5" />
                <circle cx="12" cy="12" r="3.5" />
                <path d="M16.5 7.5h.01" strokeLinecap="round" />
              </svg>
            </span>

            {dict.footer.instagram}
          </a>

          {/* Phone */}
          <a
            href="tel:+212663822682"
            className="mt-3 flex w-fit items-center gap-3 text-blue-dark hover:text-blue-bright transition group"
          >
            <span className="w-9 h-9 rounded-full bg-blue-bright text-white flex items-center justify-center shrink-0">
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.36 11.36 0 003.56.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.36 11.36 0 00.57 3.56 1 1 0 01-.25 1.02l-2.2 2.21z" />
              </svg>
            </span>

            <span dir="ltr">066 382 2682</span>
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="container mx-auto px-4">
        <div className="border-t border-[#0b1b5c]/10 mt-6 pt-3 md:mt-4 md:pt-3 flex flex-col sm:flex-row items-center justify-center gap-2 text-xs text-[#0b1b5c]/80 text-center">
          <span>
            © {new Date().getFullYear()} OKA Nutrition.{' '}
            {dict.footer.copyright}
          </span>
        </div>
      </div>
    </footer>
  );
}
