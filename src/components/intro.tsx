"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import { useRef, useState } from "react";
import { FRAMES } from "@/lib/frames";
import { useFrames } from "@/lib/use-frames";
import { Logo } from "./logo";
import { T } from "./t";

gsap.registerPlugin(useGSAP);

const COUNT_TIME = 3; // seconds from 01 to the last frame
const pad = (n: number) => String(n).padStart(2, "0");
// When frame i appears: fast at the start, slowing down until it settles on the last frame (0.03 s gaps, then 0.3 s).
const startAt = (i: number, n: number) => {
  const x = i / (n - 1);
  return COUNT_TIME * (0.25 * x + 0.75 * x ** 2.6);
};
// The centred frame as a clip-path, always 4 explicit values (computed insets get shortened, which confuses GSAP).
// It grows a little while counting ("breathing in"), then opens to full screen.
const insets = () =>
  matchMedia("(min-width: 640px)").matches
    ? { small: "inset(27% 41% 27% 41%)", large: "inset(21% 37% 21% 37%)" }
    : { small: "inset(29% 20% 29% 20%)", large: "inset(23% 14% 23% 14%)" };

// Plays on every full load; skipped only when coming back to the home page inside the site.
type IntroWindow = Window & { __introDone?: boolean };
const skipIntro = () => Boolean((window as IntroWindow).__introDone);

// Other components wait for this before animating in. Returns a cleanup.
export function onIntroDone(cb: () => void) {
  if (skipIntro()) {
    cb();
    return () => {};
  }
  window.addEventListener("intro:done", cb, { once: true });
  return () => window.removeEventListener("intro:done", cb);
}

// Intro: the frames of life sweep past while the counter climbs from 01, fast then slower, settles,
// and the last frame opens onto the site.
export function Intro() {
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline>(null);
  const [gone, setGone] = useState(false);
  const frames = useFrames();

  useGSAP(
    () => {
      const release = () => {
        document.documentElement.style.overflow = "";
        document.documentElement.dataset.intro = "off";
        (window as IntroWindow).__introDone = true;
      };
      // The page can start its entrance as soon as the panel begins to slide away.
      const reveal = () => {
        if ((window as IntroWindow).__introDone) return;
        release();
        window.dispatchEvent(new Event("intro:done"));
      };
      const finish = () => {
        reveal();
        setGone(true);
      };
      if (skipIntro()) return finish();
      document.documentElement.style.overflow = "hidden";

      const calm = matchMedia("(prefers-reduced-motion: reduce)").matches; // fades only, no movement
      const q = gsap.utils.selector(root);
      const count = q(".count")[0];
      const shots = q(".shot");
      const n = shots.length;
      const { small, large } = insets();
      const t = gsap.timeline({ delay: 0.25, onComplete: finish });
      tl.current = t;

      // 1. Counting: each frame sweeps in from the right, the number rolls up, the progress line follows.
      shots.forEach((shot, i) => {
        const at = startAt(i, n);
        const gap = i ? at - startAt(i - 1, n) : 0.15;
        t.call(() => void (count.textContent = pad(i + 1)), [], at); // a string: GSAP would turn "05" into 5
        t.to(q(".progress"), { scaleX: (i + 1) / n, duration: Math.max(gap, 0.1), ease: "power2.out" }, at);
        if (calm) {
          t.set(shot, { autoAlpha: 1 }, at);
          return;
        }
        t.fromTo(count, { yPercent: 35, opacity: 0.35 }, { yPercent: 0, opacity: 1, duration: Math.min(0.3, gap + 0.08), ease: "power3.out" }, at);
        t.fromTo(
          shot,
          { autoAlpha: 1, clipPath: "inset(0% 0% 0% 100%)", xPercent: 8, scale: 1.15 },
          { clipPath: "inset(0% 0% 0% 0%)", xPercent: 0, scale: 1.04, duration: Math.max(gap * 1.8, 0.22), ease: "power3.out" },
          at,
        );
      });

      if (calm) {
        t.call(reveal, [], "+=0.5").to(root.current, { autoAlpha: 0, duration: 0.6 }, "<");
      } else {
        // The frame breathes in while counting.
        t.fromTo(q(".window"), { clipPath: small }, { clipPath: large, duration: COUNT_TIME, ease: "power2.inOut" }, 0);
        // 2. Settle on the last frame (timed from the moment it shows, not from the end of its sweep): a beat, a small pulse.
        t.addLabel("settled", startAt(n - 1, n))
          .to(q(".digits"), { scale: 1.06, duration: 0.15, ease: "power2.out" }, "settled+=0.3")
          .to(q(".digits"), { scale: 1, duration: 0.3, ease: "power3.out" }, "settled+=0.45")
          // 3. Open: the frame fills the screen, the number grows away, the labels leave.
          .addLabel("open", "settled+=0.55")
          .fromTo(q(".window"), { clipPath: large }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "expo.inOut" }, "open")
          .to(q(".shot")[n - 1], { scale: 1, duration: 1, ease: "expo.inOut" }, "open")
          .to(q(".digits"), { scale: 1.6, autoAlpha: 0, duration: 0.7, ease: "power3.in" }, "open")
          .to(q(".chrome"), { autoAlpha: 0, duration: 0.4 }, "open")
          // 4. Reveal: the whole panel slides up; the page starts its entrance as it goes.
          .addLabel("slide", "open+=0.8")
          .call(reveal, [], "slide+=0.2")
          .to(root.current, { yPercent: -100, duration: 1, ease: "expo.inOut" }, "slide");
      }
      // Unmounted mid-intro (e.g. browser Back): never leave the page unscrollable.
      return () => {
        document.documentElement.style.overflow = "";
      };
    },
    { scope: root },
  );

  if (gone) return null;

  const last = frames.length - 1;
  return (
    <div ref={root} className="intro theme-dark fixed inset-0 z-[100] overflow-hidden">
      <div aria-hidden className="window absolute inset-0 [clip-path:inset(27%_41%_27%_41%)] max-sm:[clip-path:inset(29%_20%_29%_20%)]">
        {/* Keyed by position: the shuffle only swaps sources, so the animation keeps its targets. */}
        {frames.map((src, i) => (
          <Image
            key={i}
            src={src}
            alt=""
            fill
            loading="eager"
            sizes={i === last ? "100vw" : "(min-width: 640px) 30vw, 70vw"}
            className="shot invisible object-cover"
          />
        ))}
      </div>

      <div aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
        <div className="digits flex flex-col items-center gap-4 text-white [text-shadow:0_2px_30px_rgb(0_0_0/0.35)]">
          <span className="block overflow-hidden">
            <span className="count display block text-[clamp(6rem,15vw,14rem)] tabular-nums">00</span>
          </span>
          <span className="label text-white/80">/ {pad(FRAMES.length)}</span>
        </div>
      </div>
      <div aria-hidden className="chrome pointer-events-none absolute bottom-20 left-1/2 h-px w-40 -translate-x-1/2 bg-white/15 sm:bottom-10">
        <div className="progress h-full origin-left scale-x-0 bg-lime" />
      </div>

      <div className="chrome label absolute inset-0 grid grid-rows-[auto_1fr_auto] p-5 text-fg sm:p-8">
        <div className="flex justify-between">
          <span className="flex items-center gap-2.5"><Logo className="h-3.5" /> Sacha Mairesse</span>
          <span>Portfolio / 2026</span>
        </div>
        <div />
        <div className="flex items-end justify-between">
          <span className="text-muted"><T en={`${FRAMES.length} frames of everyday life`} fr={`${FRAMES.length} images de la vie`} zh={`${FRAMES.length} 帧日常生活`} /></span>
          <button type="button" onClick={() => tl.current?.progress(1)} className="text-muted transition-colors hover:text-fg">
            <T en="Skip intro" fr="Passer l'intro" zh="跳过开场" />
          </button>
        </div>
      </div>
    </div>
  );
}
