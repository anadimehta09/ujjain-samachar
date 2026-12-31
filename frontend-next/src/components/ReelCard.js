"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "@/lib/useInView";
import { PlayIcon } from "./icons";

export default function ReelCard({ reel, onOpen, index = 0 }) {
  const videoRef = useRef(null);
  // Video tabhi load hogi jab card screen ke paas aaye
  const [boxRef, near] = useInView({ rootMargin: "400px" });

  const preview = () => {
    videoRef.current?.play().catch(() => {});
  };
  const stop = () => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    v.currentTime = 0.1;
  };

  return (
    <motion.button
      ref={boxRef}
      type="button"
      onClick={onOpen}
      onMouseEnter={preview}
      onMouseLeave={stop}
      whileHover={{ y: -12, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      style={{ animationDelay: `${(index % 4) * 80}ms` }}
      className="fade-up group relative h-[460px] w-full cursor-pointer overflow-hidden rounded-[2rem] bg-black text-left shadow-[0_25px_50px_rgba(0,0,0,0.35)] ring-1 ring-white/10 transition-shadow hover:shadow-[0_30px_70px_rgba(214,0,0,0.35)] hover:ring-brand/70"
    >
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="metadata"
        src={near ? `${reel.video}#t=0.1` : undefined}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent" />

      <div className="absolute top-1/2 left-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-white/15 text-white backdrop-blur-md transition duration-500 group-hover:scale-110 group-hover:bg-brand/80">
        <PlayIcon size={30} className="ml-1" />
      </div>

      <div className="absolute inset-x-6 bottom-6 text-white">
        <span className="mb-3 inline-block rounded-full bg-white/15 px-4 py-1.5 text-[11px] tracking-widest backdrop-blur">
          TRENDING REEL
        </span>
        <h3 className="line-clamp-2 text-xl leading-snug font-bold">
          {reel.title || "Ujjain Update"}
        </h3>
        <p className="mt-2 text-sm text-white/70">
          Ujjain Samachar • Live Coverage
        </p>
      </div>
    </motion.button>
  );
}
