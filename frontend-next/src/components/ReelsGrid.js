"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useApi } from "@/lib/useApi";
import VirtualGrid from "./VirtualGrid";
import ReelCard from "./ReelCard";
import ReelModal from "./ReelModal";
import { EmptyBox, ErrorBox, SlowHint } from "./StateViews";

export default function ReelsGrid() {
  const { data, loading, error, reload } = useApi("/reels");
  const [index, setIndex] = useState(null);

  const reels = useMemo(
    () => (Array.isArray(data) ? [...data].reverse() : []),
    [data]
  );

  return (
    <main className="mx-auto w-[92%] max-w-7xl py-12">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <span className="chip">TRENDING</span>
        <h1 className="mt-4 bg-gradient-to-r from-brand to-orange-500 bg-clip-text font-display text-5xl font-black tracking-tight text-transparent sm:text-6xl">
          Trending Reels
        </h1>
        <p className="mt-4 max-w-xl text-lg text-muted">
          Watch breaking news, viral updates and live coverage from Ujjain
          Samachar.
        </p>
      </motion.div>

      {loading && (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-[460px] animate-pulse rounded-[2rem] bg-surface-2" />
            ))}
          </div>
          <SlowHint show />
        </>
      )}
      {!loading && error && <ErrorBox onRetry={reload} text="Reels load nahi ho paayi." />}
      {!loading && !error && reels.length === 0 && <EmptyBox text="Abhi koi reel nahi hai." />}

      {!loading && !error && reels.length > 0 && (
        <VirtualGrid
          items={reels}
          getKey={(r, i) => `${r.id ?? "x"}-${i}`}
          gap={24}
          estimateRowHeight={460}
          breakpoints={[
            [1024, 4],
            [640, 2],
          ]}
          renderItem={(r, i) => (
            <ReelCard reel={r} index={i} onOpen={() => setIndex(i)} />
          )}
        />
      )}

      <ReelModal
        reels={reels}
        index={index}
        onClose={() => setIndex(null)}
        onChange={setIndex}
      />
    </main>
  );
}
