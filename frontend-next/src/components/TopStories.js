"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { thumbOf } from "@/lib/media";
import LazyImage from "./LazyImage";
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon, PlayIcon } from "./icons";

const SLIDE_MS = 6000;

function Media({ news, priority }) {
  const src = thumbOf(news);
  if (!src) {
    return (
      <div className="grid h-full w-full place-items-center bg-gradient-to-br from-zinc-800 to-black text-white/60">
        <PlayIcon size={48} />
      </div>
    );
  }
  return <LazyImage src={src} alt={news.title} contain priority={priority} widths={[600, 1000, 1400]} fallbackWidth={1000} sizes="(min-width: 1024px) 66vw, 100vw" quiet />;
}

// Bada Top Story slider (auto chalta hai, hover par ruk jata hai)
function Slider({ items }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = items.length;
  const idx = i % n;
  const cur = items[idx];
  const go = (d) => setI((x) => (x + d + n) % n);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="group relative h-[300px] overflow-hidden rounded-xl bg-black shadow-card sm:h-[420px] lg:h-[500px]"
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={cur._key}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Media news={cur} priority={idx === 0} />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
          <Link
            href={`/news/${cur.id}`}
            className="absolute inset-0 flex flex-col justify-end p-5 pb-12 text-white sm:p-8 sm:pb-14"
          >
            <span className="chip mb-3 w-fit">
              {cur.type === "video" ? "VIDEO" : "TOP STORY"}
            </span>
            <h3 className="line-clamp-3 max-w-3xl font-display text-2xl leading-tight font-bold text-balance sm:text-4xl lg:text-[2.7rem]">
              {cur.title}
            </h3>
            <p className="mt-3 line-clamp-2 hidden max-w-2xl text-base text-white/80 sm:block">
              {cur.description}
            </p>
            <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-white/80">
              {cur.time || "Just Now"} • Poori khabar padho <ArrowRightIcon size={14} />
            </span>
          </Link>
        </motion.div>
      </AnimatePresence>

      {n > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Pichli story"
            className="absolute top-1/2 left-3 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur transition group-hover:opacity-100 hover:bg-brand focus-visible:opacity-100"
          >
            <ChevronLeftIcon size={20} />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Agli story"
            className="absolute top-1/2 right-3 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur transition group-hover:opacity-100 hover:bg-brand focus-visible:opacity-100"
          >
            <ChevronRightIcon size={20} />
          </button>

          {/* Progress bars: bar poori bhare to agli story */}
          <div className="absolute inset-x-5 bottom-4 flex gap-2 sm:inset-x-8">
            {items.map((it, k) => (
              <button
                key={it._key}
                type="button"
                onClick={() => setI(k)}
                aria-label={`Story ${k + 1}`}
                className="h-1.5 flex-1 cursor-pointer overflow-hidden rounded-full bg-white/30"
              >
                {k < idx && <span className="block h-full w-full bg-white" />}
                {k === idx && (
                  <span
                    key={`${idx}-${i}`}
                    onAnimationEnd={() => go(1)}
                    className="story-bar block h-full w-full origin-left bg-brand"
                    style={{
                      animationDuration: `${SLIDE_MS}ms`,
                      animationPlayState: paused ? "paused" : "running",
                    }}
                  />
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// Side mein "Trending" list (sabse zyada like wali, barabar hon to nayi pehle)
function Trending({ items }) {
  return (
    <aside className="card overflow-hidden">
      <div className="flex items-center gap-2 bg-brand px-5 py-3 font-display text-lg font-bold tracking-widest text-white uppercase">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
        </span>
        Trending
      </div>
      <ol className="divide-y divide-line">
        {items.map((n, k) => (
          <li key={n._key}>
            <Link
              href={`/news/${n.id}`}
              className="group flex items-center gap-3 px-4 py-3 transition-colors hover:bg-surface-2"
            >
              <span className="w-8 shrink-0 text-center font-display text-3xl font-bold text-brand/80">
                {k + 1}
              </span>
              <div className="h-14 w-20 shrink-0 overflow-hidden rounded-md">
                {thumbOf(n) ? (
                  <LazyImage src={thumbOf(n)} alt="" contain quiet widths={[200, 400]} fallbackWidth={300} sizes="80px" />
                ) : (
                  <div className="h-full w-full bg-surface-2" />
                )}
              </div>
              <div className="min-w-0">
                <p className="line-clamp-2 text-[15px] leading-snug font-bold group-hover:text-brand">
                  {n.title}
                </p>
                <p className="mt-0.5 text-xs text-muted">{n.time || "Just Now"}</p>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </aside>
  );
}

export default function TopStories({ all }) {
  if (!all.length) return null;
  const slides = all.slice(0, 5);
  const trending = [...all]
    .map((n, k) => ({ n, k }))
    .sort((a, b) => (b.n.likes || 0) - (a.n.likes || 0) || a.k - b.k)
    .slice(0, 5)
    .map((x) => x.n);

  return (
    <div className="mx-auto mb-16 grid w-[92%] max-w-7xl gap-6 lg:grid-cols-[minmax(0,1fr)_370px]">
      <Slider items={slides} />
      <Trending items={trending} />
    </div>
  );
}
