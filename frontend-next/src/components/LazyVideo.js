"use client";

import { useState } from "react";
import { videoPoster } from "@/lib/media";
import LazyImage from "./LazyImage";
import { PlayIcon } from "./icons";

// Video ki jagah pehle sirf thumbnail + play button dikhta hai.
// Click karne par hi asli video download hona shuru hota hai,
// isliye 30 video cards bhi page ko slow nahi karte.
export default function LazyVideo({ src, title = "Video" }) {
  const [play, setPlay] = useState(false);

  if (play) {
    return (
      <video
        src={src}
        controls
        autoPlay
        playsInline
        preload="auto"
        className="h-full w-full bg-black object-contain"
      />
    );
  }

  const poster = videoPoster(src);

  return (
    <button
      type="button"
      onClick={() => setPlay(true)}
      aria-label={`Video chalao: ${title}`}
      className="group/play relative block h-full w-full cursor-pointer overflow-hidden bg-gradient-to-br from-zinc-800 to-black"
    >
      {poster && <LazyImage src={poster} alt={title} quiet contain />}
      <span className="absolute inset-0 bg-black/25 transition-colors group-hover/play:bg-black/10" />
      <span className="absolute top-1/2 left-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-brand/90 text-white shadow-xl shadow-black/40 backdrop-blur transition-transform duration-300 group-hover/play:scale-110">
        <PlayIcon size={24} className="ml-0.5" />
      </span>
    </button>
  );
}
