"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useApi } from "@/lib/useApi";
import ReelCard from "./ReelCard";
import ReelModal from "./ReelModal";
import SectionTitle from "./SectionTitle";
import { PlayIcon } from "./icons";
import { EmptyBox, ErrorBox } from "./StateViews";

export default function ReelsSection() {
  const { data, loading, error, reload } = useApi("/reels");
  const [index, setIndex] = useState(null);

  // Latest 4 reels
  const reels = useMemo(
    () => (Array.isArray(data) ? [...data].reverse().slice(0, 4) : []),
    [data]
  );

  return (
    <section id="reels" className="relative z-10 scroll-mt-32 pb-24">
      <SectionTitle
        label="TRENDING"
        title="Trending Reels"
        subtitle="Watch quick updates and viral news highlights"
      />

      <div className="mx-auto w-[92%] max-w-7xl">
        {loading && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-[460px] animate-pulse rounded-[2rem] bg-surface-2"
              />
            ))}
          </div>
        )}

        {!loading && error && <ErrorBox onRetry={reload} text="Reels load nahi ho paayi." />}
        {!loading && !error && reels.length === 0 && <EmptyBox text="Abhi koi reel nahi hai." />}

        {!loading && !error && reels.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reels.map((r, i) => (
              <ReelCard key={r.id ?? i} reel={r} index={i} onOpen={() => setIndex(i)} />
            ))}
          </div>
        )}

        <div className="mt-12 flex justify-center">
          <motion.div whileHover={{ y: -5, scale: 1.03 }} whileTap={{ scale: 0.96 }}>
            <Link
              href="/reels"
              className="btn btn-primary !rounded-full !px-8 !py-4 !text-base"
            >
              Watch All Reels <PlayIcon size={16} />
            </Link>
          </motion.div>
        </div>
      </div>

      <ReelModal
        reels={reels}
        index={index}
        onClose={() => setIndex(null)}
        onChange={setIndex}
      />
    </section>
  );
}
