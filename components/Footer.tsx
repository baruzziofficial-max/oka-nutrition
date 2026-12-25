'use client';

import Image from 'next/image';
import { useLocale } from '@/context/LocaleContext';

const link = 'inline-block py-1.5 hover:underline underline-offset-4';

export default function Footer() {
  const { dict } = useLocale();
  const f = dict.footer;

  return (
    <footer id="contact" className="bg-white text-blue-dark border-t border-[#1c1b19]/15 overflow-hidden">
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
      {/* Signature : le Ö du logo, coupé par le bas de page. */}
      <div className="mx-auto w-4/5 max-w-lg" aria-hidden="true">
        <svg viewBox="3 0 145 152" className="block w-full fill-[#f3ecdf]">
          <path fillRule="evenodd" d="M4.7 146.9a70.6 75.0 0 1 0 141.2 0a70.6 75.0 0 1 0 -141.2 0ZM38.4 146.9a36.9 43.8 0 1 0 73.8 0a36.9 43.8 0 1 0 -73.8 0ZM91.1 46.1Q91.6 46.0 92.1 45.9Q92.6 45.9 93.1 46.1Q93.6 46.4 93.9 46.9Q94.1 47.4 94.1 47.9Q94.0 48.4 93.8 48.9Q93.5 49.4 93.0 49.8Q92.5 50.2 92.0 50.7Q91.5 51.1 91.0 51.6Q90.5 52.0 90.0 52.4Q89.5 52.8 89.0 53.1Q88.5 53.5 88.0 53.9Q87.5 54.4 87.0 54.8Q86.5 55.1 86.0 55.5Q85.5 55.9 85.0 56.3Q84.5 56.8 84.0 57.2Q83.5 57.6 83.0 58.0Q82.5 58.4 82.0 58.8Q81.5 59.2 81.0 59.7Q80.5 60.1 80.0 60.6Q79.5 61.0 79.0 61.3Q78.5 61.6 78.0 61.8Q77.5 61.9 77.1 61.6Q76.6 61.4 76.6 60.9Q76.6 60.4 77.1 59.9Q77.5 59.4 77.9 58.9Q78.4 58.4 78.9 57.9Q79.4 57.5 79.9 57.0Q80.4 56.5 80.9 56.0Q81.4 55.5 81.9 55.0Q82.4 54.5 82.9 54.1Q83.4 53.6 83.9 53.1Q84.4 52.6 84.9 52.2Q85.4 51.9 85.9 51.5Q86.4 51.1 86.9 50.8Q87.4 50.5 87.9 50.2Q88.4 49.9 88.9 49.5Q89.4 49.1 89.5 48.6Q89.6 48.1 89.8 47.6Q89.9 47.1 90.2 46.7Q90.6 46.2 91.1 46.1ZM27.8 6.8Q26.5 6.5 26.8 10.3Q27.0 14.1 28.1 18.1Q29.2 22.0 30.7 25.9Q32.1 29.9 34.4 33.8Q36.6 37.8 40.0 41.4Q43.4 45.1 46.4 47.8Q49.5 50.5 53.4 51.8Q57.4 53.1 61.3 53.2Q65.2 53.2 67.5 49.9Q69.8 46.6 68.4 42.7Q67.0 38.8 64.4 34.8Q61.9 30.9 65.7 33.2Q69.5 35.5 72.5 38.7Q75.5 41.9 74.6 45.8Q73.8 49.8 73.2 53.7Q72.8 57.6 74.7 61.3Q76.6 65.0 80.6 65.6Q84.5 66.2 88.4 66.5Q92.4 66.8 96.3 66.1Q100.2 65.4 104.2 63.1Q108.1 60.9 111.4 57.1Q114.8 53.4 116.6 49.4Q118.5 45.5 120.3 41.6Q122.1 37.6 123.9 33.7Q125.6 29.8 127.1 25.8Q128.6 21.9 125.2 20.9Q121.9 19.9 117.9 19.9Q114.0 19.9 110.1 20.1Q106.1 20.2 102.2 20.9Q98.2 21.5 94.3 23.1Q90.4 24.6 86.4 27.7Q82.5 30.8 79.5 34.1Q76.5 37.4 76.8 33.4Q77.1 29.5 76.1 25.6Q75.0 21.6 71.7 17.9Q68.4 14.2 64.4 12.2Q60.5 10.2 56.6 9.6Q52.6 9.0 48.7 8.8Q44.8 8.6 40.8 8.4Q36.9 8.2 32.9 7.7Q29.0 7.1 27.8 6.8Z" />
        </svg>
      </div>
    </footer>
  );
}
