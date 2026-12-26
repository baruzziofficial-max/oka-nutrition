'use client';

import { useEffect, useRef } from 'react';
import { useLocale } from '@/context/LocaleContext';

/** Le cuir chevelu : une courbe douce en bas de chaque arche. */
const skin = (x: number) => 128 + ((x - 50) / 50) ** 2 * 9;

/** Un cheveu : large à la racine, fin à la pointe, avec une légère vague. */
function strand(x: number, i: number, length: number, width: number) {
  const root = skin(x) + 6;
  const l = length - ((i * 37) % 9) - Math.abs(x - 46) * 0.2;
  const tip = root - l;
  const lean = 9 + (x - 46) * 0.2 + ((i * 23) % 4);
  const w = width / 2;
  const side = (d: number) => [x + d - 5, root - l * 0.4, x + d * 0.9 + lean * 0.1 - 2, root - l * 0.72];
  const [a, b, c, e] = side(-w);
  const [g, h, k, m] = side(w);
  return `M${x - w} ${root}C${a} ${b} ${c} ${e} ${x + lean} ${tip}C${k} ${m} ${g} ${h} ${x + w} ${root}Z`;
}

const spread = (n: number) => Array.from({ length: n }, (_, i) => 10 + (i * 72) / (n - 1) + (((i * 29) % 3) - 1) * 0.6);

/* Du même cuir chevelu, trois états : quelques cheveux qui tiennent, beaucoup de cheveux, des cheveux épais. */
const STAGES = [
  { ratio: '100 / 128', hairs: spread(6), width: 2.6, length: 72, dark: false },
  { ratio: '100 / 143', hairs: spread(14), width: 2.6, length: 86, dark: false },
  { ratio: '100 / 158', hairs: spread(11), width: 5.2, length: 100, dark: true },
];

export default function HairArches() {
  const { dict } = useLocale();
  const root = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.grow = 'wait';
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.grow = 'go';
        observer.disconnect();
      },
      { threshold: 0.45 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      delete el.dataset.grow;
    };
  }, []);

  return (
    <ul ref={root} className="hair-arches mt-9 grid grid-cols-3 gap-2.5 lg:gap-5">
      {dict.benefits.items.map((label, n) => {
        const stage = STAGES[n];
        return (
          <li key={label} className="flex flex-col">
            <div className="flex flex-1 items-end">
              <div
                className={`w-full overflow-hidden ${stage.dark ? 'bg-blue-bright' : 'bg-white'}`}
                style={{ aspectRatio: stage.ratio, borderRadius: '50vw 50vw 0 0' }}
              >
                <svg viewBox="0 0 100 158" preserveAspectRatio="xMidYMax slice" className="block h-full w-full" aria-hidden="true">
                  <g fill={stage.dark ? '#fff' : '#2e4db5'}>
                    {stage.hairs.map((x, i) => (
                      <path key={i} className="hair" d={strand(x, i, stage.length, stage.width)} style={{ transitionDelay: `${n * 350 + i * 40}ms` }} />
                    ))}
                  </g>
                  <path d="M-1 137 Q50 119 101 137 V159 H-1Z" fill="#d9ccb6" />
                </svg>
              </div>
            </div>
            <h3 className="mt-3 min-h-[2.5em] text-center text-[1rem] leading-tight font-semibold text-balance text-blue-bright lg:text-xl">{label}</h3>
          </li>
        );
      })}
    </ul>
  );
}
