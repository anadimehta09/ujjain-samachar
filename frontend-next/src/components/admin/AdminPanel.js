"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { clearToken, useToken } from "@/lib/auth";
import ThemeToggle from "../ThemeToggle";
import { LogoutIcon } from "../icons";
import { ToastProvider } from "./Toast";
import { Spinner } from "./ui";
import NewsPanel from "./NewsPanel";
import BreakingPanel from "./BreakingPanel";
import TeamPanel from "./TeamPanel";
import ReelsPanel from "./ReelsPanel";

const TABS = [
  { id: "news", label: "News", Comp: NewsPanel },
  { id: "breaking", label: "Breaking", Comp: BreakingPanel },
  { id: "team", label: "Team", Comp: TeamPanel },
  { id: "reels", label: "Reels", Comp: ReelsPanel },
];

export default function AdminPanel() {
  const router = useRouter();
  const token = useToken();
  const [tab, setTab] = useState("news");

  // Token nahi hai to login page pe bhej do (purane admin.html jaisa)
  useEffect(() => {
    if (token === "") router.replace("/login");
  }, [token, router]);

  if (!token) {
    return (
      <div className="grid min-h-[60vh] place-items-center text-brand">
        <Spinner size={32} />
      </div>
    );
  }

  const Active = TABS.find((t) => t.id === tab).Comp;

  function logout() {
    clearToken();
    router.push("/login");
  }

  return (
    <ToastProvider>
      <header className="sticky top-0 z-40 -mt-[38px] border-b border-line bg-surface/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.jpeg"
              alt="Logo"
              className="h-11 w-11 rounded-xl border-2 border-brand object-cover"
            />
            <div className="leading-tight">
              <p className="font-display text-lg font-black text-brand">
                Admin Panel
              </p>
              <p className="hidden text-xs text-muted sm:block">
                Ujjain Samachar
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link href="/" className="btn btn-ghost !px-4 !py-2">
              <span className="hidden sm:inline">View Website</span>
              <span className="sm:hidden">Site</span>
            </Link>
            <ThemeToggle />
            <button onClick={logout} className="btn btn-dark !px-4 !py-2">
              <LogoutIcon size={16} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="mb-8 flex gap-2 overflow-x-auto rounded-2xl border border-line bg-surface p-1.5 shadow-card sm:w-fit">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`relative cursor-pointer rounded-xl px-5 py-2.5 text-sm font-bold whitespace-nowrap transition-colors ${
                tab === t.id ? "text-white" : "text-muted hover:text-fg"
              }`}
            >
              {tab === t.id && (
                <motion.span
                  layoutId="admin-tab"
                  className="absolute inset-0 rounded-xl bg-brand shadow-lg shadow-brand/30"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                />
              )}
              <span className="relative z-10">{t.label}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
          >
            <Active />
          </motion.div>
        </AnimatePresence>
      </main>
    </ToastProvider>
  );
}
