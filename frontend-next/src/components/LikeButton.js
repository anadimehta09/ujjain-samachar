"use client";

import { AnimatePresence, motion } from "framer-motion";
import { request } from "@/lib/api";
import { setLiked, setSent, shownLikes, useLikeState } from "@/lib/useLiked";
import { HeartIcon } from "./icons";

// Like / Unlike toggle.
// - Pehli baar like: server ko PUT, count +1
// - Dobara dabao: unlike (is browser mein), dobara dabao: phir like
export default function LikeButton({ news, onPatch, className = "" }) {
  const { liked, sent } = useLikeState(news.id);
  const count = shownLikes(news.likes, liked, sent);

  async function toggle() {
    // UNLIKE
    if (liked) {
      setSent(news.id, true); // purana (legacy) like bhi "sent" maana jayega
      setLiked(news.id, false);
      return;
    }
    // LIKE: server ko pehle hi bhej chuke hain to dobara mat bhejo
    setLiked(news.id, true);
    if (sent) return;

    setSent(news.id, true);
    onPatch(news.id, (n) => ({ ...n, likes: (n.likes || 0) + 1 }));
    try {
      await request(`/like-news/${news.id}`, { method: "PUT" });
    } catch {
      // Server tak nahi pahuncha: sab wapas
      onPatch(news.id, (n) => ({ ...n, likes: Math.max(0, (n.likes || 1) - 1) }));
      setSent(news.id, false);
      setLiked(news.id, false);
    }
  }

  return (
    <motion.button
      type="button"
      onClick={toggle}
      whileTap={{ scale: 0.88 }}
      aria-pressed={liked}
      aria-label={liked ? "Unlike" : "Like"}
      title={liked ? "Unlike karne ke liye dobara dabao" : "Like"}
      className={`group/like inline-flex cursor-pointer items-center gap-2 rounded-md border px-3 py-1.5 text-sm font-semibold transition-colors ${
        liked
          ? "border-brand bg-brand text-white"
          : "border-line bg-surface text-fg hover:border-brand hover:text-brand"
      } ${className}`}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={liked ? "on" : "off"}
          initial={{ scale: 0.4, rotate: -25 }}
          animate={{ scale: 1, rotate: 0 }}
          exit={{ scale: 0.4, opacity: 0 }}
          transition={{ type: "spring", stiffness: 520, damping: 14 }}
          className="flex"
        >
          <HeartIcon size={16} fill={liked ? "currentColor" : "none"} />
        </motion.span>
      </AnimatePresence>
      <span className="tabular-nums">{count}</span>
    </motion.button>
  );
}
