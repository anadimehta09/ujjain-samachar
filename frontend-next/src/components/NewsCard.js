"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { request, shareNews } from "@/lib/api";
import LazyImage from "./LazyImage";
import LazyVideo from "./LazyVideo";
import LikeButton from "./LikeButton";
import { ArrowRightIcon, CommentIcon, ShareIcon } from "./icons";

export default function NewsCard({ news, onPatch }) {
  const [text, setText] = useState("");
  const [showComments, setShowComments] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [shareLabel, setShareLabel] = useState("Share");

  const comments = Array.isArray(news.comments) ? news.comments : [];
  const isVideo = news.type === "video";

  async function submitComment(e) {
    e.preventDefault();
    const comment = text.trim();
    if (!comment || sending) return;
    setSending(true);
    setError("");
    try {
      await request(`/comment-news/${news.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ comment }),
      });
      onPatch(news.id, (n) => ({
        ...n,
        comments: [...(Array.isArray(n.comments) ? n.comments : []), comment],
      }));
      setText("");
    } catch {
      setError("Comment nahi ho paya, dobara try karo.");
    } finally {
      setSending(false);
    }
  }

  async function share() {
    const r = await shareNews(news.id, news.title);
    if (r === "copied") setShareLabel("Link copied!");
    else if (r === "failed") setShareLabel("Copy failed");
    else return;
    setTimeout(() => setShareLabel("Share"), 2000);
  }

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="fade-up group card relative flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-hover"
    >
      {/* Media: poori photo (crop nahi), peeche blur background */}
      <div className="relative aspect-[16/10] overflow-hidden bg-black">
        {isVideo ? (
          <LazyVideo src={news.media} title={news.title} />
        ) : (
          <Link href={`/news/${news.id}`} className="block h-full w-full" aria-label={news.title}>
            <LazyImage src={news.media} alt={news.title} contain />
          </Link>
        )}
        <span className="chip pointer-events-none absolute top-3 left-3 z-10 shadow-lg">
          {isVideo ? "VIDEO" : "NEWS"}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold tracking-wide text-brand uppercase">
          {news.time || "Just Now"}
        </p>
        <h3 className="mt-2 font-display text-[1.3rem] leading-snug font-semibold">
          <Link href={`/news/${news.id}`} className="line-clamp-3 transition-colors hover:text-brand">
            {news.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed whitespace-pre-line text-muted">
          {news.description}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-line pt-4">
          <LikeButton news={news} onPatch={onPatch} className="mt-4" />

          <button
            type="button"
            onClick={() => setShowComments((s) => !s)}
            aria-expanded={showComments}
            className={`mt-4 inline-flex cursor-pointer items-center gap-2 rounded-md border px-3 py-1.5 text-sm font-semibold transition-colors ${
              showComments
                ? "border-brand text-brand"
                : "border-line hover:border-brand hover:text-brand"
            }`}
          >
            <CommentIcon size={16} />
            {comments.length}
          </button>

          <button
            type="button"
            onClick={share}
            title="Share"
            className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-md border border-line px-3 py-1.5 text-sm font-semibold transition-colors hover:border-brand hover:text-brand"
          >
            <ShareIcon size={16} />
            <span className="hidden sm:inline">{shareLabel}</span>
          </button>

          <Link
            href={`/news/${news.id}`}
            className="mt-4 ml-auto inline-flex items-center gap-1.5 text-sm font-bold text-brand"
          >
            Read More <ArrowRightIcon size={15} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <AnimatePresence initial={false}>
          {showComments && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="mt-4 max-h-44 space-y-2 overflow-y-auto pr-1">
                {comments.length === 0 && (
                  <p className="text-sm text-muted">Abhi koi comment nahi hai. Pehle aap likho!</p>
                )}
                {comments.map((c, i) => (
                  <p key={i} className="rounded-lg bg-surface-2 px-3 py-2 text-sm break-words">
                    💬 {c}
                  </p>
                ))}
              </div>

              <form onSubmit={submitComment} className="mt-3 flex gap-2">
                <input
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Write comment..."
                  className="input !py-2.5"
                />
                <button
                  type="submit"
                  disabled={sending || !text.trim()}
                  className="btn btn-primary !px-4"
                >
                  {sending ? "..." : "Send"}
                </button>
              </form>
              {error && <p className="mt-2 text-xs text-red-500">{error}</p>}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}
