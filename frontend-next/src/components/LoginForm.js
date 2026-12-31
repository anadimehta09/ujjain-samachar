"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { request } from "@/lib/api";
import { saveToken } from "@/lib/auth";
import ThemeToggle from "./ThemeToggle";
import { ArrowLeftIcon, EyeIcon, EyeOffIcon } from "./icons";

export default function LoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const data = await request("/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      // Galat login pe bhi status 200 aata hai, isliye token check karte hain
      if (data.token) {
        saveToken(data.token);
        router.push("/admin");
      } else {
        setError("Invalid Credentials");
      }
    } catch {
      setError("Server se connect nahi ho paaya. Thodi der baad try karo.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="relative grid min-h-[calc(100vh-38px)] place-items-center overflow-hidden px-4 py-10">
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-brand/25 blur-[100px]" />
      <div className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-orange-500/20 blur-[100px]" />

      <div className="absolute top-5 right-5">
        <ThemeToggle />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="card relative w-full max-w-md p-8 sm:p-10"
      >
        <div className="mx-auto mb-6 w-fit rounded-2xl bg-gradient-to-br from-brand to-orange-500 p-[3px] shadow-lg shadow-brand/30">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.jpeg"
            alt="Logo"
            className="h-16 w-16 rounded-[14px] border-2 border-surface object-cover"
          />
        </div>
        <h1 className="text-center font-display text-3xl font-black tracking-tight text-brand">
          Admin Login
        </h1>
        <p className="mt-2 mb-8 text-center text-sm text-muted">
          Sirf Ujjain Samachar team ke liye
        </p>

        <form onSubmit={submit} className="space-y-4">
          <input
            className="input"
            placeholder="Enter Username"
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <div className="relative">
            <input
              className="input !pr-12"
              type={show ? "text" : "password"}
              placeholder="Enter Password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              aria-label={show ? "Hide password" : "Show password"}
              className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-muted hover:text-brand"
            >
              {show ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
            </button>
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: [0, -6, 6, -4, 4, 0] }}
              transition={{ duration: 0.4 }}
              className="rounded-xl bg-red-500/10 px-4 py-2.5 text-sm font-medium text-red-500"
            >
              {error}
            </motion.p>
          )}

          <motion.button
            type="submit"
            disabled={busy}
            whileTap={{ scale: 0.97 }}
            className="btn btn-primary w-full !py-3.5 !text-base"
          >
            {busy ? "Logging in..." : "Login"}
          </motion.button>
        </form>

        <Link
          href="/"
          className="mt-6 flex items-center justify-center gap-2 text-sm text-muted hover:text-brand"
        >
          <ArrowLeftIcon size={14} /> Back to website
        </Link>
      </motion.div>
    </main>
  );
}
