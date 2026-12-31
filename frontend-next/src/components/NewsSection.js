"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useApi } from "@/lib/useApi";
import NewsCard from "./NewsCard";
import { buildIndex, matchesQuery } from "@/lib/search";
import TopStories from "./TopStories";
import VirtualGrid from "./VirtualGrid";
import SectionTitle from "./SectionTitle";
import { SearchIcon } from "./icons";
import { CardSkeleton, EmptyBox, ErrorBox, SlowHint } from "./StateViews";

export default function NewsSection() {
  const { data, loading, error, reload, setData } = useApi("/news");
  const [q, setQ] = useState("");
  const inputRef = useRef(null);

  // Ctrl/Cmd + K se search focus
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const patch = useCallback(
    (id, fn) =>
      setData((prev) =>
        Array.isArray(prev) ? prev.map((n) => (n.id === id ? fn(n) : n)) : prev
      ),
    [setData]
  );

  // Latest news pehle
  const all = useMemo(() => {
    // Backend kabhi kabhi same id do baar deta hai -> React key ke liye unique _key
    const seen = new Map();
    const keyed = Array.isArray(data)
      ? data.map((n) => {
          const c = seen.get(n.id) || 0;
          seen.set(n.id, c + 1);
          return {
            ...n,
            _key: c === 0 ? String(n.id) : `${n.id}-dup${c}`,
            _idx: buildIndex(n),
          };
        })
      : [];
    return keyed.reverse();
  }, [data]);

  const list = useMemo(() => {
    const s = q.trim();
    if (!s) return all;
    return all.filter((n) => matchesQuery(n._idx, s));
  }, [all, q]);

  const ready = !loading && !error;

  return (
    <>
      {/* ---------- TOP STORIES: bada slider + trending ---------- */}
      <section id="top-stories" className="relative z-10 scroll-mt-32 pt-14 pb-6">
        <SectionTitle
          label="TOP STORIES"
          title="Top Stories"
          subtitle="Aaj ki sabse badi khabrein, ek nazar mein"
        />
        {loading && (
          <div className="mx-auto grid w-[92%] max-w-7xl gap-6 lg:grid-cols-[minmax(0,1fr)_370px]">
            <div className="h-[300px] animate-pulse rounded-xl bg-surface-2 sm:h-[420px] lg:h-[500px]" />
            <div className="hidden h-[500px] animate-pulse rounded-xl bg-surface-2 lg:block" />
          </div>
        )}
        {ready && <TopStories all={all} />}
      </section>

      {/* ---------- LATEST NEWS: virtualized grid ---------- */}
      <section id="news" className="relative z-10 scroll-mt-32 pt-10 pb-20">
        <SectionTitle
          label="LATEST"
          title="Latest News"
          subtitle="Ujjain aur aas-paas ke ilaakon ki taaza khabrein"
        />

        <div className="mx-auto mb-10 w-[92%] max-w-7xl">
          <div className="flex items-center rounded-lg border border-line bg-surface p-1 pl-4 shadow-card transition focus-within:border-brand focus-within:ring-4 focus-within:ring-brand/10 sm:max-w-xl">
            <SearchIcon size={18} className="shrink-0 text-muted" />
            <input
              ref={inputRef}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Khabar search karo (Hindi / English / Hinglish)"
              className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-base outline-none placeholder:text-muted"
            />
            <kbd className="mr-1 hidden rounded-md border border-line bg-surface-2 px-2.5 py-1 text-xs font-semibold text-muted sm:block">
              Ctrl K
            </kbd>
          </div>
        </div>

        <div className="mx-auto w-[92%] max-w-7xl">
          {loading && (
            <>
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {[0, 1, 2].map((i) => (
                  <CardSkeleton key={i} />
                ))}
              </div>
              <SlowHint show={loading} />
            </>
          )}

          {!loading && error && <ErrorBox onRetry={reload} text="News load nahi ho paayi." />}

          {ready && list.length === 0 && (
            <EmptyBox text={q ? "Is search se koi news nahi mili." : "Abhi koi news nahi hai."} />
          )}

          {ready && list.length > 0 && (
            <VirtualGrid
              items={list}
              getKey={(n) => n._key}
              estimateRowHeight={520}
              renderItem={(n) => <NewsCard news={n} onPatch={patch} />}
            />
          )}
        </div>
      </section>
    </>
  );
}