"use client";

import { useState } from "react";
import { request } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { Field, Panel, Spinner } from "./ui";
import { useToast } from "./Toast";

export default function BreakingPanel() {
  const toast = useToast();
  const { data, loading, reload } = useApi("/breaking-news", { text: "" });
  const [draft, setDraft] = useState(null);
  const [busy, setBusy] = useState(false);

  // draft null hai to server wala text dikhao
  const value = draft ?? data?.text ?? "";

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      await request("/breaking-news", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: value }),
      });
      toast("Breaking News Updated");
      setDraft(null);
      reload();
    } catch {
      toast("Update nahi ho paya.", "error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Panel
        title="Breaking News"
        subtitle="Ye text website ke upar laal ticker mein chalta hai."
      >
        <div className="mb-5 flex h-10 items-center overflow-hidden rounded-xl bg-brand text-sm font-semibold text-white">
          <span className="flex h-full items-center bg-black/25 px-4 font-accent text-base tracking-[0.2em]">
            LIVE
          </span>
          <span className="truncate px-4">{loading ? "Loading..." : value || "—"}</span>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <Field label="Breaking text">
            <input
              className="input"
              placeholder="Enter Breaking News"
              value={value}
              onChange={(e) => setDraft(e.target.value)}
              required
            />
          </Field>
          <button type="submit" disabled={busy} className="btn btn-primary w-full !py-3">
            {busy && <Spinner />}
            Update Breaking News
          </button>
        </form>
      </Panel>
    </div>
  );
}
