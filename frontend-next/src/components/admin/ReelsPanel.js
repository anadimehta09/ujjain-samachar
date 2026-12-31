"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { request } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { CardSkeleton, EmptyBox, ErrorBox, SlowHint } from "../StateViews";
import { TrashIcon } from "../icons";
import { Field, FileInput, Panel, Spinner } from "./ui";
import ConfirmDialog from "./ConfirmDialog";
import { useToast } from "./Toast";

export default function ReelsPanel() {
  const toast = useToast();
  const { data, loading, error, reload } = useApi("/reels", []);
  const reels = Array.isArray(data) ? data : [];

  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [target, setTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  async function submit(e) {
    e.preventDefault();
    if (!file) {
      toast("Video chunna zaroori hai.", "error");
      return;
    }
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append("title", title);
      fd.append("video", file);
      const res = await request("/upload-reel", { method: "POST", body: fd });
      toast(res.message || "Reel Uploaded");
      setTitle("");
      setFile(null);
      reload();
    } catch {
      toast("Reel upload nahi ho payi.", "error");
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    setDeleting(true);
    try {
      const res = await request(`/delete-reel/${target.id}`, { method: "DELETE" });
      toast(res.message || "Reel Deleted");
      setTarget(null);
      reload();
    } catch {
      toast("Delete nahi ho paya.", "error");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="self-start lg:sticky lg:top-24 lg:col-span-2">
        <Panel title="Upload Reel" subtitle="Chhota vertical video best rehta hai.">
          <form onSubmit={submit} className="space-y-4">
            <Field label="Reel title">
              <input
                className="input"
                placeholder="Enter Reel Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </Field>
            <FileInput accept="video/*" file={file} onChange={setFile} hint="Sirf video" />
            <button type="submit" disabled={busy} className="btn btn-primary w-full !py-3">
              {busy && <Spinner />}
              {busy ? "Uploading..." : "Upload Reel"}
            </button>
          </form>
        </Panel>
      </div>

      <div className="lg:col-span-3">
        <Panel title="Uploaded Reels" subtitle={`${reels.length} reels`}>
          {loading ? (
            <>
              <CardSkeleton />
              <SlowHint show />
            </>
          ) : error ? (
            <ErrorBox onRetry={reload} />
          ) : reels.length === 0 ? (
            <EmptyBox text="Abhi koi reel nahi hai." />
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2">
              <AnimatePresence initial={false}>
                {reels.map((r, i) => (
                  <motion.li
                    key={`${r.id}-${i}`}
                    layout
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="overflow-hidden rounded-2xl border border-line bg-surface-2/50"
                  >
                    <video
                      src={r.video}
                      controls
                      preload="metadata"
                      className="aspect-video w-full bg-black object-cover"
                    />
                    <div className="p-4">
                      <h3 className="line-clamp-1 font-bold">{r.title}</h3>
                      <button
                        onClick={() => setTarget(r)}
                        className="btn btn-danger mt-3 !px-3 !py-1.5 !text-xs"
                      >
                        <TrashIcon size={14} /> Delete
                      </button>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          )}
        </Panel>
      </div>

      <ConfirmDialog
        open={!!target}
        title="Reel delete karni hai?"
        text={target ? `"${target.title}" hat jayegi.` : ""}
        busy={deleting}
        onConfirm={remove}
        onCancel={() => !deleting && setTarget(null)}
      />
    </div>
  );
}
