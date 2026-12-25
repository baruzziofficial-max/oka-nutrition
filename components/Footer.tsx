'use client';

import Image from 'next/image';
import { useLocale } from '@/context/LocaleContext';

const link = 'inline-block py-1.5 hover:underline underline-offset-4';

export default function Footer() {
  const { dict } = useLocale();
  const f = dict.footer;

  return (
    <footer id="contact" className="bg-blue-light text-blue-dark">
      <div className="mx-auto max-w-6xl px-5 lg:px-4 pt-14 pb-8">
        <div className="grid grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] gap-x-6 gap-y-10">
          <div className="col-span-2 lg:col-span-1">
            <Image src="/images/logo-bleu.png" alt="Öka Nutrition" width={398} height={280} className="h-14 w-auto" />
            <p className="mt-4 text-sm leading-relaxed max-w-xs">{f.description}</p>
          </div>
          <div>
            <h2 className="text-sm font-semibold">{f.usefulLinks}</h2>
            <ul className="mt-3 text-sm">
              <li><a href="#offres" className={link}>{f.offresLink}</a></li>
              <li><a href="#formule" className={link}>{dict.header.tabs.formule}</a></li>
              <li><a href="#avis" className={link}>{f.avisLink}</a></li>
              <li><a href="#faq" className={link}>{f.faqLink}</a></li>
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold">{f.help}</h2>
            <ul className="mt-3 text-sm">
              <li><a href={`https://wa.me/212663822682?text=${encodeURIComponent(dict.whatsappButton.message)}`} target="_blank" rel="noopener noreferrer" className={link}>{f.whatsapp}</a></li>
              <li><a href="tel:+212663822682" className={link}><span dir="ltr">066 382 2682</span></a></li>
              <li><a href="https://www.instagram.com/okanutrition" target="_blank" rel="noopener noreferrer" className={link}>{f.instagram}</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-[#1c1b19]/20 text-xs leading-relaxed">
          <p className="max-w-2xl">{f.disclaimer}</p>
          <p className="mt-4">© {new Date().getFullYear()} Öka Nutrition. {f.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
