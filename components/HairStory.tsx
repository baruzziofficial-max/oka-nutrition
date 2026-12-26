'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocale } from '@/context/LocaleContext';

/*
 * Chaque action apparaît seule, en grand, joue sa scène, puis les trois restent côte à côte :
 * 1. des cheveux tombent, puis deux qui allaient partir se remettent en place ;
 * 2. de nouveaux cheveux poussent entre les autres ;
 * 3. tous s'épaississent et brillent.
 */
const SCENES = [5.4, 4.2, 3.9];
const STARTS = [0, 5.4, 9.6];
const GATHER = 13.5;
const END = 15.4;
/** Le temps que met une arche à descendre avant que sa scène commence. */
const FALL = 0.45;

const COUNT = 11;
const XS = Array.from({ length: COUNT }, (_, i) => 10 + i * 7 + ((i * 29) % 3) * 0.5);
const LOST = [2, 8];
const HELD = [4];
const THIN = 2.5;
const THICK = 5.4;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => 1 - (1 - clamp(v)) ** 3;
const smooth = (v: number) => clamp(v) ** 2 * (3 - 2 * clamp(v));
/** Dépasse un peu avant de se poser : le cheveu se remet en place avec un petit rebond. */
const settle = (v: number) => (v >= 1 ? 1 : 1 - Math.exp(-6 * clamp(v)) * Math.cos(6 * clamp(v)));

/** Une chute qui ralentit, touche sa place et rebondit à peine. */
const land = (v: number) => (v >= 1 ? 1 : v < 0.72 ? 1 - (1 - clamp(v) / 0.72) ** 2.4 : 1 - Math.sin(((v - 0.72) / 0.28) * Math.PI) * 0.025);

const skin = (x: number) => 95 + ((x - 50) / 50) ** 2 * 7;

function hairPath(i: number, grow: number, width: number, sway: number) {
  const x = XS[i];
  const root = skin(x) + 5;
  const l = (82 - ((i * 37) % 9) - Math.abs(x - 46) * 0.24) * grow;
  if (l < 0.5) return '';
  const lean = (9 + (x - 46) * 0.05 + ((i * 23) % 4) + sway) * grow;
  const w = width / 2;
  const f = (n: number) => n.toFixed(2);
  const side = (d: number) => [f(x + d - 4 * grow), f(root - l * 0.4), f(x + d * 0.95 + lean * 0.1 - 1.5), f(root - l * 0.72)];
  const [a, b, c, e] = side(-w);
  const [g, h, k, m] = side(w);
  return `M${f(x - w)} ${f(root)}C${a} ${b} ${c} ${e} ${f(x + lean)} ${f(root - l)}C${k} ${m} ${g} ${h} ${f(x + w)} ${f(root)}Z`;
}

function hairState(i: number, t: number) {
  const s = { grow: 1, width: THIN, dx: 0, dy: 0, rot: 0, alpha: 1, front: false };
  const lost = LOST.indexOf(i);
  const held = HELD.indexOf(i);
  const isNew = i % 2 === 1;

  if (lost >= 0) {
    const p = clamp((t - 0.4 - lost * 0.7) / 1.5);
    s.dy = -5 * smooth(p * 4) + 66 * p * p;
    s.dx = 7 * p + Math.sin(p * 7) * 2.5 * p;
    s.rot = 62 * p * p;
    s.alpha = 1 - smooth((p - 0.7) / 0.3);
    s.front = p > 0;
  }
  if (held >= 0 && t < STARTS[1]) {
    const off = smooth((t - 1.7 - held * 0.25) / 0.7) * (1 - settle((t - 2.75 - held * 0.12) / 1.3));
    s.dy = -9 * off;
    s.dx = 3 * off;
    s.rot = 17 * off;
  }
  if (t >= STARTS[1] ? lost >= 0 || isNew : isNew) {
    s.grow = ease((t - STARTS[1] - 0.25 - (i / COUNT) * 1.5) / 1.3);
    if (t >= STARTS[1]) Object.assign(s, { dx: 0, dy: 0, rot: 0, alpha: 1, front: false });
  }
  s.width = THIN + (THICK - THIN) * settle((t - STARTS[2] - 0.25 - (i / COUNT) * 1.1) / 1.2);
  return s;
}

export default function HairStory() {
  const { dict } = useLocale();
  const items = dict.benefits.items;
  const root = useRef<HTMLButtonElement>(null);
  const clock = useRef(END);
  const [mode, setMode] = useState<'playing' | 'paused' | 'done'>('done');
  const paused = mode === 'paused';

  const draw = useCallback((t: number, time: number) => {
    const el = root.current;
    if (!el) return;
    // Chaque arche vit sa scène, attend avant et garde son résultat après.
    const local = STARTS.map((start, n) => Math.min(Math.max(t - FALL, start), start + SCENES[n] - 0.01));
    el.querySelectorAll<SVGPathElement>('[data-hair]').forEach((path) => {
      const i = Number(path.dataset.hair);
      const inFront = 'front' in path.dataset;
      const s = hairState(i, local[Number(path.dataset.arch)]);
      const x = XS[i];
      path.setAttribute('d', hairPath(i, s.grow, s.width, Math.sin(time * 1.5 + i * 0.35) * 1.3));
      path.setAttribute('transform', `translate(${s.dx.toFixed(2)} ${s.dy.toFixed(2)}) rotate(${s.rot.toFixed(2)} ${x.toFixed(2)} ${(skin(x) + 5).toFixed(2)})`);
      // Un cheveu qui tombe passe devant la peau, pas derrière.
      path.style.opacity = inFront === s.front ? s.alpha.toFixed(3) : '0';
    });
    // L'onde part du milieu du cuir chevelu au moment où la chute s'arrête.
    const wave = clamp((t - FALL - 2.5) / 1);
    const waveEl = el.querySelector<SVGPathElement>('[data-wave]');
    if (waveEl) {
      waveEl.style.strokeDasharray = `${wave} 1`;
      waveEl.style.strokeDashoffset = String(-(0.5 - wave / 2));
      waveEl.style.opacity = String(wave > 0 && t < STARTS[1] ? 1 - smooth((t - FALL - 3.4) / 0.9) : 0);
    }
    const shine = clamp((t - FALL - STARTS[2] - 1.7) / 1.3);
    el.querySelector('[data-shine]')?.setAttribute('transform', `translate(${(-60 + 190 * smooth(shine)).toFixed(2)} 0) skewX(-18)`);
    // Seule et en grand au centre, puis à sa place sur la ligne.
    const big = parseFloat(getComputedStyle(el).getPropertyValue('--big')) || 1;
    el.querySelectorAll<HTMLElement>('[data-card]').forEach((card, n) => {
      const fall = land((t - STARTS[n]) / 0.85);
      const enter = smooth((t - STARTS[n]) / 0.22);
      const leave = smooth((t - STARTS[n] - SCENES[n] + 0.45) / 0.45);
      const back = land((t - GATHER - 0.35 - n * 0.27) / 0.8);
      const shown = smooth((t - GATHER - 0.35 - n * 0.27) / 0.22);
      const last = n === 2;
      const place = last ? smooth((t - GATHER) / 0.85) : t >= GATHER ? 1 : 0;
      const alpha = last ? enter : t >= GATHER ? shown : enter * (1 - leave);
      const dx = (el.clientWidth / 2 - card.offsetLeft - card.offsetWidth / 2) * (1 - place);
      // Comme le flacon : d'en haut et penchée, puis droite.
      const up = t >= GATHER && !last ? 1 - back : 1 - fall;
      const dy = -(t >= GATHER && !last ? 150 : 300) * up + (last || t >= GATHER ? 0 : 14 * leave);
      const side = document.documentElement.dir === 'rtl' ? 1 : -1;
      card.style.transform = `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px) rotate(${(side * 24 * up).toFixed(2)}deg) scale(${(1 + (big - 1) * (1 - place)).toFixed(4)})`;
      card.style.opacity = alpha.toFixed(3);
      // Sur la ligne, le texte de chaque arche arrive juste après son dessin.
      const words = ease((t - GATHER - 0.55 - n * 0.27) / 0.6);
      const text = card.querySelector<HTMLElement>('[data-text]');
      if (text) {
        text.style.opacity = words.toFixed(3);
        text.style.transform = `translateY(${(12 * (1 - words)).toFixed(2)}px)`;
      }
      // Quand l'action est seule, son texte est centré sous la grande arche.
      const solo = el.querySelectorAll<HTMLElement>('[data-solo]')[n];
      const arch = card.firstElementChild as HTMLElement | null;
      if (solo && arch) {
        const come = ease((t - STARTS[n] - 0.6) / 0.55);
        const go = last ? smooth((t - GATHER) / 0.3) : leave;
        solo.style.top = `${(card.offsetTop + arch.offsetHeight * big + 16).toFixed(1)}px`;
        solo.style.opacity = (come * (1 - go)).toFixed(3);
        solo.style.transform = `translateY(${(12 * (1 - come)).toFixed(2)}px)`;
      }
    });
  }, []);

  const started = useRef(false);

  // Avant l'arrivée à l'écran, la scène est vide et prête ; sans animation, les trois arches sont déjà en place.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      draw(END, 0);
      return;
    }
    let frame = 0;
    let last = 0;
    let visible = false;
    if (!started.current) clock.current = 0;
    draw(clock.current, 0);

    const tick = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      if (clock.current < END) {
        clock.current = Math.min(END, clock.current + dt);
        if (clock.current === END) setMode('done');
      }
      draw(clock.current, now / 1000);
      frame = visible && !paused ? requestAnimationFrame(tick) : 0;
    };
    let timer = 0;
    const run = () => {
      if (!started.current) {
        started.current = true;
        setMode('playing');
      }
      last = 0;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    // La première arche descend quand sa place est bien à l'écran, ou si le client s'arrête juste avant.
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        visible = entry.isIntersecting && entry.intersectionRatio >= 0.25;
        if (!visible || paused) return;
        if (started.current || entry.intersectionRatio >= 0.6) run();
        else timer = window.setTimeout(run, 800);
      },
      { threshold: [0.25, 0.6], rootMargin: '-64px 0px -40px 0px' },
    );
    observer.observe(el);
    const resize = () => draw(clock.current, 0);
    window.addEventListener('resize', resize);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [draw, paused]);

  // Toucher : pause pendant l'histoire, relance une fois finie.
  const press = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (mode === 'done') clock.current = 0;
    setMode(mode === 'playing' ? 'paused' : 'playing');
  };

  const hairs = (arch: number, fill: string) =>
    XS.map((_, i) => <path key={i} data-hair={i} data-arch={arch} fill={fill} d={hairPath(i, 1, arch === 2 ? THICK : THIN, 0)} />);

  return (
    <button
      ref={root}
      type="button"
      onClick={press}
      aria-label={`${items.map((b) => `${b.label} : ${b.desc}`).join(' ')} ${mode === 'playing' ? dict.benefits.pause : dict.benefits.play}`}
      className="relative mt-8 grid w-full grid-cols-3 items-start gap-2.5 pb-[7%] [--big:1.4] lg:gap-5 lg:[--big:1.28]"
    >
      {items.map(({ label, desc }, n) => (
        <span key={label} data-card className="flex origin-top flex-col items-center">
          <span className="block w-full overflow-hidden rounded-t-[50vw] bg-white aspect-[100/146]">
            <svg viewBox="0 -34 100 146" className="block h-full w-full" aria-hidden="true">
              {n === 2 && (
                <defs>
                  <mask id="hair-shine" maskUnits="userSpaceOnUse" x="0" y="-34" width="100" height="146">{hairs(n, '#fff')}</mask>
                </defs>
              )}
              <g>
                {hairs(n, '#2e4db5')}
                {n === 2 && (
                  <g mask="url(#hair-shine)">
                    <rect data-shine x="0" y="-34" width="18" height="146" fill="#fff" opacity="0.55" transform="translate(-60 0)" />
                  </g>
                )}
              </g>
              <path d="M-1 102 Q50 88 101 102 V113 H-1Z" fill="#d9ccb6" />
              {n === 0 && (
                <>
                  {LOST.map((i) => <path key={i} data-hair={i} data-arch={0} data-front="" fill="#2e4db5" style={{ opacity: 0 }} />)}
                  <path data-wave d="M-1 102 Q50 88 101 102" pathLength={1} fill="none" stroke="#2e4db5" strokeWidth={2.4} strokeLinecap="round" style={{ opacity: 0 }} />
                </>
              )}
            </svg>
          </span>
          <span data-text className="mt-3 block w-full text-center">
            <span className="mx-auto block max-w-[6.8em] text-[1rem] lg:text-xl leading-tight font-semibold text-balance text-blue-bright">{label}</span>
            <span className="mt-1.5 block text-[0.875rem] lg:text-base leading-snug">{desc}</span>
          </span>
        </span>
      ))}
      {items.map(({ label, desc }) => (
        <span key={label} data-solo className="absolute inset-x-0 mx-auto block max-w-[21rem] text-center" style={{ opacity: 0 }}>
          <span className="block text-[1.5rem] leading-tight font-semibold text-blue-bright">{label}</span>
          <span className="mt-1.5 block text-base leading-relaxed text-balance">{desc}</span>
        </span>
      ))}
    </button>
  );
}
