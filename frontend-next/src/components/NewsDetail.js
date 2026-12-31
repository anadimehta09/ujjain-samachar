"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { request, shareNews } from "@/lib/api";
import { imgUrl } from "@/lib/media";
import LikeButton from "./LikeButton";
import { CommentIcon, ShareIcon } from "./icons";
import { ErrorBox, SlowHint } from "./StateViews";

export default function NewsDetail({ id }) {
  const [news, setNews] = useState(null);
  const [state, setState] = useState("loading"); // loading | ok | error | missing
  const [tick, setTick] = useState(0);
  const [shareLabel, setShareLabel] = useState("Share");

  useEffect(() => {
    let alive = true;
    request(`/news/${id}`)
      .then((d) => {
        if (!alive) return;
        // Backend "News not found" ka message 200 ke saath deta hai
        if (!d || d.message) setState("missing");
        else {
          setNews(d);
          setState("ok");
        }
      })
      .catch(() => alive && setState("error"));
    return () => {
      alive = false;
    };
  }, [id, tick]);

  const patch = (_id, fn) => setNews((n) => (n ? fn(n) : n));

  async function share() {
    const r = await shareNews(news.id, news.title);
    if (r === "copied") setShareLabel("Link copied!");
    else if (r === "failed") setShareLabel("Copy failed");
    else return;
    setTimeout(() => setShareLabel("Share"), 2000);
  }

  return (
    <main className="mx-auto w-[92%] max-w-4xl py-10">
      {state === "loading" && (
        <>
          <div className="card animate-pulse overflow-hidden">
            <div className="h-80 bg-surface-2" />
            <div className="space-y-4 p-8">
              <div className="h-8 w-2/3 rounded bg-surface-2" />
              <div className="h-4 w-full rounded bg-surface-2" />
              <div className="h-4 w-5/6 rounded bg-surface-2" />
            </div>
          </div>
          <SlowHint show />
        </>
      )}

      {state === "error" && (
        <ErrorBox
          text="News load nahi ho paayi."
          onRetry={() => {
            setState("loading");
            setTick((t) => t + 1);
          }}
        />
      )}

      {state === "missing" && (
        <div className="card p-12 text-center">
          <h1 className="font-display text-3xl font-bold">News nahi mili</h1>
          <p className="mt-3 text-muted">Ye news delete ho chuki hai ya link galat hai.</p>
        </div>
      )}

      {state === "ok" && news && (
        <motion.article
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="card overflow-hidden"
        >
          {news.type === "video" ? (
            <video
              controls
              autoPlay
              muted
              playsInline
              src={news.media}
              className="max-h-[70vh] w-full bg-black object-contain"
            />
          ) : (
            // Poori photo (crop nahi) + peeche usi ka blur background
            <div className="relative flex justify-center overflow-hidden bg-black">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                aria-hidden
                alt=""
                src={imgUrl(news.media, 300)}
                className="absolute inset-0 h-full w-full scale-125 object-cover opacity-70 blur-2xl"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imgUrl(news.media, 1600)}
                alt={news.title}
                decoding="async"
                className="relative max-h-[75vh] w-auto max-w-full object-contain"
              />
            </div>
          )}

          <div className="p-6 sm:p-10">
            <div className="flex items-center gap-3">
              <span className="chip">{news.type === "video" ? "VIDEO" : "NEWS"}</span>
              <p className="text-sm font-semibold text-muted">{news.time || "Just Now"}</p>
            </div>
            <h1 className="mt-4 font-display text-3xl leading-tight font-bold tracking-tight text-balance sm:text-5xl">
              {news.title}
            </h1>
            <div className="my-6 h-1 w-24 bg-brand" />
            <p className="text-lg leading-9 whitespace-pre-line text-fg/90">
              {news.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <LikeButton news={news} onPatch={patch} className="!px-4 !py-2.5" />
              <span className="btn btn-ghost pointer-events-none">
                <CommentIcon size={16} />
                {(news.comments || []).length}
              </span>
              <button type="button" onClick={share} className="btn btn-ghost">
                <ShareIcon size={16} />
                {shareLabel}
              </button>
            </div>

            {(news.comments || []).length > 0 && (
              <div className="mt-10 border-t border-line pt-8">
                <h2 className="font-display text-2xl font-bold uppercase">Comments</h2>
                <div className="mt-4 space-y-3">
                  {news.comments.map((c, i) => (
                    <p key={i} className="rounded-2xl bg-surface-2 px-4 py-3 break-words">
                      💬 {c}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.article>
      )}
    </main>
  );
}
