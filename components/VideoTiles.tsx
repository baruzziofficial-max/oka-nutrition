'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale } from '@/context/LocaleContext';
import { useOrder } from '@/context/OrderContext';

/** Un court extrait muet en boucle par arche, et la vidéo entière avec le son au toucher. */
const VIDEOS = [
  { clip: 1, full: 'oka-dht-control' },
  { clip: 3, full: 'complete-3' },
  { clip: 2, full: 'complete-2' },
  { clip: 4, full: 'complete-4' },
  { clip: 5, full: 'complete-5' },
];
const COUNT = VIDEOS.length;
const TURN = 5000;

/** Une vidéo en grand au centre, les autres plus petites autour ; elles passent devant à tour de rôle. */
export default function VideoTiles() {
  const { dict } = useLocale();
  const { isOpen: ordering } = useOrder();
  const stage = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const swipe = useRef<{ x: number; moved: boolean } | null>(null);
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const running = visible && open === null && !ordering;

  /** Place autour du centre : 0 au milieu, 1 après, -1 avant. */
  const place = (n: number) => ((n - active + COUNT + Math.floor(COUNT / 2)) % COUNT) - Math.floor(COUNT / 2);
  const turn = (step: number) => setActive((a) => (a + step + COUNT) % COUNT);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Seules les vidéos qu'on voit tournent : le centre et ses voisines (toutes sur ordinateur).
  useEffect(() => {
    const el = stage.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const reach = window.matchMedia('(min-width: 1024px)').matches ? 2 : 1;
    el.querySelectorAll('video').forEach((video, n) => {
      const distance = Math.abs(((n - active + COUNT + Math.floor(COUNT / 2)) % COUNT) - Math.floor(COUNT / 2));
      if (running && distance <= reach) {
        video.muted = true;
        video.play().catch(() => {});
      } else video.pause();
    });
  }, [running, active]);

  // Chacune son tour, jusqu'à ce que le client prenne la main.
  useEffect(() => {
    if (!running || !auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setTimeout(() => setActive((a) => (a + 1) % COUNT), TURN);
    return () => clearTimeout(timer);
  }, [running, auto, active]);

  useEffect(() => {
    if (open !== null) dialog.current?.showModal();
  }, [open]);

  return (
    <>
      <div
        ref={stage}
        className="video-stage relative mx-auto h-[calc(var(--w)*16/9+1.25rem)] w-full max-w-6xl overflow-x-clip touch-pan-y select-none [--w:min(56vw,15.5rem)] lg:[--w:17rem]"
        onPointerDown={(e) => { swipe.current = { x: e.clientX, moved: false }; }}
        onPointerMove={(e) => {
          const s = swipe.current;
          if (!s || s.moved || Math.abs(e.clientX - s.x) < 32) return;
          s.moved = true;
          setAuto(false);
          turn((e.clientX < s.x) !== (document.documentElement.dir === 'rtl') ? 1 : -1);
        }}
      >
        {VIDEOS.map(({ clip }, n) => {
          const p = place(n);
          return (
            <button
              key={clip}
              type="button"
              data-place={Math.abs(p)}
              onClick={() => {
                const moved = swipe.current?.moved;
                swipe.current = null;
                if (moved) return;
                setAuto(false);
                if (p === 0) setOpen(n);
                else setActive(n);
              }}
              aria-label={p === 0 ? `${dict.benefits.watch} : ${dict.benefits.videos[n]}` : dict.benefits.videos[n]}
              style={{ '--p': p, zIndex: 5 - Math.abs(p) } as React.CSSProperties}
              className="video-card absolute top-5 left-1/2 block w-[var(--w)] aspect-[9/16] rounded-t-[50vw] rounded-b-[1.25rem] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-blue-bright"
            >
              <span className="video-arch absolute inset-0 -translate-y-3.5 translate-x-3.5 rounded-[inherit] bg-white" aria-hidden="true" />
              <span className="absolute inset-0 overflow-hidden rounded-[inherit] bg-[#d9ccb6]">
                <video src={`/videos/carreau-${clip}.mp4`} poster={`/videos/carreau-${clip}.jpg`} muted loop playsInline preload="none" tabIndex={-1} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full object-cover" />
              </span>
              <span className="video-sound absolute bottom-3 end-3 grid size-11 place-items-center rounded-full bg-white text-blue-bright" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4Z" fill="currentColor" /><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" /></svg>
              </span>
            </button>
          );
        })}
      </div>
      <p key={active} aria-hidden="true" className="video-title mt-5 px-5 text-center text-[1.35rem] lg:text-2xl font-semibold leading-tight text-blue-bright">{dict.benefits.videos[active]}</p>
      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}
        aria-label={open !== null ? dict.benefits.videos[open] : undefined}
        className="m-auto max-h-none max-w-none overflow-visible bg-transparent p-0 backdrop:bg-black/80"
      >
        {open !== null && (
          <div className="relative">
            <video src={`/videos/${VIDEOS[open].full}.mp4`} controls autoPlay playsInline className="block max-h-[86svh] w-auto max-w-[92vw] rounded-[1.25rem] bg-black" />
            <button type="button" onClick={() => dialog.current?.close()} aria-label={dict.benefits.close} className="absolute top-3 end-3 grid size-11 place-items-center rounded-full bg-white text-blue-bright">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
