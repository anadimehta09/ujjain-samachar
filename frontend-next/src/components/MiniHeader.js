"use client";

import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { ArrowLeftIcon } from "./icons";

// News detail aur Reels page ke liye chhota header
export default function MiniHeader({ backLabel = "Back To Home" }) {
  return (
    <header className="sticky top-0 z-40 -mt-[38px] border-b border-line bg-surface/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.jpeg"
            alt="Ujjain Samachar logo"
            className="h-11 w-11 rounded-xl border-2 border-brand object-cover"
          />
          <span className="font-display text-xl font-black tracking-tight text-brand">
            Ujjain Samachar
          </span>
        </Link>
        <div className="flex items-center gap-3">
          <Link href="/" className="btn btn-ghost !px-4 !py-2">
            <ArrowLeftIcon size={16} />
            <span className="hidden sm:inline">{backLabel}</span>
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
