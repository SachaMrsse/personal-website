"use client";

import { profile } from "@content/profile";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FRAMES } from "@/lib/frames";
import { useFrames } from "@/lib/use-frames";
import { onIntroDone } from "./intro";
import { T, t } from "./t";

gsap.registerPlugin(useGSAP);

const PANEL = 6; // frames shown in the hero panel
const EVERY = 3500; // ms per frame

// Hero: who I am, what I'm looking for, the key facts, and a slow reel of the intro's frames.
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [frame, setFrame] = useState(0);
  // Starts on the frame the intro ended on, then walks back through the reel (last, last - 1...)
  const panel = useFrames().slice(-PANEL).reverse();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setFrame((f) => (f + 1) % PANEL), EVERY);
    return () => clearInterval(id);
  }, []);

  useGSAP(
    () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const q = gsap.utils.selector(root);
      gsap.set(q(".reveal"), { autoAlpha: 0 });
      return onIntroDone(() => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .fromTo(q(".rise"), { yPercent: 100, autoAlpha: 1 }, { yPercent: 0, duration: 1.2, stagger: 0.07 })
          .fromTo(q(".reveal"), { y: 14 }, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.06 }, 0.3);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label="Introduction" className="frame grid border-b border-line lg:min-h-[calc(100svh-3.5rem)] lg:grid-cols-[1fr_26rem]">
      {/* Left: name and pitch, then the facts pinned to the bottom of the first screen */}
      <div className="gutter flex flex-col justify-between gap-12 py-12 lg:border-r lg:border-line lg:py-16">
        <div>
          <h1 className="display text-display-xl">
            <span className="block overflow-hidden"><span className="rise block">Sacha</span></span>
            <span className="block overflow-hidden"><span className="rise block">Mairesse</span></span>
          </h1>
          <p className="reveal mt-8 max-w-2xl text-lead tracking-tight text-pretty text-fg-2">
            <T
              en="Final-year Master's student and former co-founder. Three years between customers, product and data in French startups. Now looking for the team where I'll learn the most."
              fr="Étudiant en dernière année de Master et ancien co-fondateur. Trois ans entre clients, produit et data dans des startups françaises. Je cherche maintenant l'équipe où j'apprendrai le plus."
              zh="硕士最后一年在读，曾经联合创业。在法国初创公司的客户、产品和数据之间工作了三年。现在，我在寻找能让我学到最多的团队。"
            />
          </p>
          <div className="reveal mt-8 flex flex-wrap gap-2">
            {profile.cv && (
              <a href={profile.cv} download className="btn btn-primary btn-down">
                <T en="Download CV" fr="Télécharger le CV" zh="下载简历" /> <ArrowDown />
              </a>
            )}
            <a href={`mailto:${profile.email}`} className={`btn ${profile.cv ? "btn-ghost" : "btn-primary"}`}>
              <T en="Get in touch" fr="Me contacter" zh="联系我" /> <ArrowUpRight />
            </a>
          </div>
        </div>

        <dl className="reveal grid grid-cols-2 border-t border-line sm:grid-cols-4">
          {profile.keyFacts.map((f, i) => (
            <div key={f.label.en} className={`pt-4 pb-1 ${i % 2 ? "pl-4" : "pr-4"} sm:px-4 sm:first:pl-0 ${i ? "sm:border-l sm:border-line" : ""}`}>
              <dt className="label text-muted">{t(f.label)}</dt>
              <dd className="mt-1.5 text-body leading-snug">
                {f.href ? (
                  <a href={f.href} target="_blank" rel="noreferrer" className="group inline-flex items-start gap-1 hover:text-accent">
                    <span>{t(f.value)}</span>
                    <ArrowUpRight className="mt-0.5 size-3.5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                  </a>
                ) : (
                  t(f.value)
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Right: a slow reel of the intro's frames, so the opening and the page tell one story */}
      <figure className="reveal relative aspect-[4/3] overflow-hidden border-t border-line bg-ink lg:aspect-auto lg:border-t-0">
        {panel.map((src, i) => (
          <Image
            key={i}
            src={src}
            alt=""
            fill
            loading={i === 0 ? "eager" : "lazy"}
            sizes="(min-width: 1024px) 26rem, 100vw"
            className={`object-cover transition-[opacity,scale] duration-[1600ms] ease-(--ease-out-soft) ${i === frame ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}
          />
        ))}
        <figcaption className="theme-dark label absolute inset-x-0 bottom-0 flex justify-between bg-ink/60 px-5 py-3 backdrop-blur-sm sm:px-8">
          <span><T en="Life, in motion" fr="La vie, en mouvement" zh="流动的生活" /></span>
          <span className="tabular-nums text-muted">{String(FRAMES.length - frame).padStart(2, "0")} / {FRAMES.length}</span>
        </figcaption>
      </figure>
    </section>
  );
}
