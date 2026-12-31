"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { gsap, prefersReducedMotion, ScrollTrigger } from "@/lib/gsap";
import Magnetic from "./Magnetic";
import { ArrowRightIcon, PlayIcon } from "./icons";

// three.js bhari library hai, isliye alag chunk mein, sirf browser mein load hota hai
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

const PILLS = ["📰 Daily Updates", "📍 Ujjain Region", "🔴 Live Coverage"];

export default function Hero() {
  const root = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Heading ke words neeche se upar aate hain
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(".h-chip", { y: -16, opacity: 0, duration: 0.6 })
        .from(
          ".h-word",
          { yPercent: 120, rotate: 4, opacity: 0, duration: 1, stagger: 0.1 },
          "-=0.3"
        )
        .from(".h-line", { scaleX: 0, transformOrigin: "left", duration: 0.8, ease: "power2.out" }, "-=0.4")
        .from(".h-sub", { y: 24, opacity: 0, duration: 0.7 }, "-=0.6")
        .from(".h-cta", { y: 24, opacity: 0, duration: 0.6, stagger: 0.12 }, "-=0.5")
        .from(".h-pill", { y: 20, opacity: 0, duration: 0.5, stagger: 0.1 }, "-=0.4");

      // Pills halke halke tairte hain
      gsap.to(".h-pill", {
        y: -7,
        duration: 2.4,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: { each: 0.35, from: "start" },
        delay: 1.8,
      });

      // Scroll karne par hero ka content upar jaata hai aur fade hota hai
      gsap.to(".h-content", {
        yPercent: -14,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  // Fonts/images load hone ke baad trigger positions dobara nikalo
  useEffect(() => {
    const r = () => ScrollTrigger.refresh();
    window.addEventListener("load", r);
    return () => window.removeEventListener("load", r);
  }, []);

  return (
    <section
      ref={root}
      id="top"
      className="relative isolate flex min-h-[68vh] flex-col items-center justify-center overflow-hidden px-6 py-20 text-center"
    >
      {/* three.js 3D background */}
      <HeroScene />

      {/* soft gradient + grid (bina image ke, fast) */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-b from-transparent via-transparent to-bg" />
      <div
        className="absolute inset-0 -z-20 opacity-70"
        style={{
          backgroundImage:
            "linear-gradient(rgba(214,0,0,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(214,0,0,0.05) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />
      <div
        aria-hidden
        className="absolute -z-20 h-[420px] w-[420px] animate-pulse rounded-full bg-brand/15 blur-[110px]"
      />

      <div className="h-content flex flex-col items-center">
        <div className="h-chip chip mb-7 gap-2">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
          </span>
          Live from Madhya Pradesh
        </div>

        <h2 className="max-w-5xl font-display text-[clamp(2.6rem,8vw,5.6rem)] leading-[1.05] font-bold tracking-tight uppercase">
          <span className="block">
            {["Breaking", "News"].map((w) => (
              <span key={w} className="mr-[0.25em] inline-block overflow-hidden pb-1 align-bottom">
                <span className="h-word inline-block">{w}</span>
              </span>
            ))}
          </span>
          <span className="relative inline-block">
            {["From", "Ujjain"].map((w) => (
              <span key={w} className="mr-[0.25em] inline-block overflow-hidden pb-1 align-bottom last:mr-0">
                <span className="h-word text-gradient inline-block">{w}</span>
              </span>
            ))}
            <span className="h-line absolute -bottom-1 left-0 h-1.5 w-full rounded bg-brand/30" />
          </span>
        </h2>

        <p className="h-sub mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
          Stay updated with the latest local news, events and trending stories
          from Ujjain.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <div className="h-cta">
            <Magnetic>
              <a href="#top-stories" className="btn btn-primary !px-8 !py-4 !text-base !tracking-wide uppercase">
                Top Stories <ArrowRightIcon size={18} />
              </a>
            </Magnetic>
          </div>
          <div className="h-cta">
            <Magnetic>
              <a href="#news" className="btn btn-ghost !px-8 !py-4 !text-base !tracking-wide uppercase">
                <PlayIcon size={16} /> Latest News
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap justify-center gap-3">
          {PILLS.map((p) => (
            <div
              key={p}
              className="h-pill glass rounded-full px-5 py-2.5 text-sm font-medium shadow-card"
            >
              {p}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
