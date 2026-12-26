'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocale } from '@/context/LocaleContext';

/*
 * Trois arches sur la même ligne, qui s'animent l'une après l'autre :
 * 1. des cheveux tombent, puis deux qui allaient partir se remettent en place ;
 * 2. de nouveaux cheveux poussent entre les autres ;
 * 3. tous s'épaississent et brillent.
 */
const SCENES = [4.6, 3.2, 4.4];
const STARTS = [0, 4.6, 7.8];
const TOTAL = 12.2;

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
  const root = useRef<HTMLDivElement>(null);
  const clock = useRef(TOTAL - 0.6);
  const [scene, setScene] = useState(2);
  const [paused, setPaused] = useState(false);
  const wake = useRef<() => void>(() => {});

  const draw = useCallback((t: number, time: number) => {
    const el = root.current;
    if (!el) return;
    // Chaque arche vit sa scène, attend avant et garde son résultat après.
    const local = STARTS.map((start, n) => Math.min(Math.max(t, start), start + SCENES[n] - 0.01));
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
    const wave = clamp((t - 2.5) / 1);
    const waveEl = el.querySelector<SVGPathElement>('[data-wave]');
    if (waveEl) {
      waveEl.style.strokeDasharray = `${wave} 1`;
      waveEl.style.strokeDashoffset = String(-(0.5 - wave / 2));
      waveEl.style.opacity = String(wave > 0 && t < STARTS[1] ? 1 - smooth((t - 3.4) / 0.9) : 0);
    }
    const shine = clamp((t - STARTS[2] - 1.7) / 1.3);
    el.querySelector('[data-shine]')?.setAttribute('transform', `translate(${(-60 + 190 * smooth(shine)).toFixed(2)} 0) skewX(-18)`);
    // Fondu entre la fin et le recommencement.
    const fade = String(Math.min(smooth(t / 0.35), smooth((TOTAL - t) / 0.35)));
    el.querySelectorAll<SVGGElement>('[data-stage]').forEach((stage) => {
      stage.style.opacity = fade;
    });
    el.querySelectorAll<HTMLElement>('[data-bar]').forEach((bar, n) => {
      bar.style.transform = `scaleX(${clamp((t - STARTS[n]) / SCENES[n]).toFixed(4)})`;
    });
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      draw(clock.current, 0);
      wake.current = () => draw(clock.current, 0);
      return;
    }
    let frame = 0;
    let last = 0;
    let seen = false;
    let visible = false;

    const tick = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      if (!paused) clock.current = (clock.current + dt) % TOTAL;
      const t = clock.current;
      setScene(t >= STARTS[2] ? 2 : t >= STARTS[1] ? 1 : 0);
      draw(t, paused ? 0 : now / 1000);
      frame = visible && !paused ? requestAnimationFrame(tick) : 0;
    };
    wake.current = () => {
      last = 0;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        // La première fois, l'histoire commence quand l'arche est vraiment à l'écran.
        if (visible && !seen && !paused) clock.current = 0;
        if (visible) {
          seen = true;
          wake.current();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [draw, paused]);

  const press = (n: number) => {
    // Toucher l'arche en cours la met en pause ; toucher une autre lance son action.
    if (n === scene && !paused) return setPaused(true);
    if (n !== scene) clock.current = STARTS[n] + (n ? 0.01 : 0);
    setScene(n);
    setPaused(false);
    wake.current();
  };

  const hairs = (arch: number, fill: string) =>
    XS.map((_, i) => <path key={i} data-hair={i} data-arch={arch} fill={fill} d={hairPath(i, 1, arch === 2 ? THICK : THIN, 0)} />);

  return (
    <div ref={root} className="mt-9 grid grid-cols-3 gap-2.5 lg:gap-5">
      {items.map((label, n) => (
        <button
          key={label}
          type="button"
          onClick={() => press(n)}
          aria-label={`${label}. ${n === scene && !paused ? dict.benefits.pause : dict.benefits.play}`}
          className="hair-arch flex flex-col items-center"
          data-active={n === scene}
        >
          <span className="hair-frame block w-full overflow-hidden rounded-t-[50vw] bg-white aspect-[100/146]">
            <svg viewBox="0 -34 100 146" className="block h-full w-full" aria-hidden="true">
              {n === 2 && (
                <defs>
                  <mask id="hair-shine" maskUnits="userSpaceOnUse" x="0" y="-34" width="100" height="146">{hairs(n, '#fff')}</mask>
                </defs>
              )}
              <g data-stage>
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
          <span className="mt-3 block h-1.5 w-full overflow-hidden rounded-full bg-[#d9ccb6]">
            <span data-bar className="block h-full w-full origin-left rtl:origin-right rounded-full bg-blue-bright" />
          </span>
          <span className="mt-2.5 block text-center text-[1rem] lg:text-xl leading-tight font-semibold text-balance text-blue-bright">{label}</span>
        </button>
      ))}
    </div>
  );
}
