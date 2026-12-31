"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { request } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { CardSkeleton, EmptyBox, ErrorBox, SlowHint } from "../StateViews";
import { CommentIcon, EditIcon, HeartIcon, TrashIcon } from "../icons";
import { Field, FileInput, Panel, Spinner } from "./ui";
import ConfirmDialog from "./ConfirmDialog";
import { useToast } from "./Toast";

export default function NewsPanel() {
  const toast = useToast();
  const { data, loading, error, reload } = useApi("/news", []);
  const formRef = useRef(null);

  const [editId, setEditId] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);

  const [target, setTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Naya news upar
  const items = (Array.isArray(data) ? data : [])
    .slice()
    .sort((a, b) => (b.id || 0) - (a.id || 0));

  function reset() {
    setEditId(null);
    setTitle("");
    setDescription("");
    setFile(null);
  }

  function startEdit(n) {
    setEditId(n.id);
    setTitle(n.title || "");
    setDescription(n.description || "");
    setFile(null);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function submit(e) {
    e.preventDefault();
    // Backend upload aur edit dono mein media file maangta hai
    if (!file) {
      toast("Image ya video chunna zaroori hai.", "error");
      return;
    }
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append("title", title);
      fd.append("description", description);
      fd.append("media", file);
      const res = await request(
        editId ? `/update-news/${editId}` : "/upload-news",
        { method: editId ? "PUT" : "POST", body: fd }
      );
      // Naya backend galti par bhi HTTP 200 deta hai ({success:false, message}),
      // aur jo endpoint hata diya gaya ho uspe FastAPI {detail: "Not Found"} deta hai.
      if (res.success === false) {
        toast(res.message || "Upload nahi ho paya.", "error");
        return;
      }
      if (res.detail) {
        toast(
          editId
            ? "Edit abhi server par available nahi hai (update-news hata diya gaya hai)."
            : "Upload nahi ho paya. Server ne mana kar diya.",
          "error"
        );
        return;
      }
      toast(res.message || "Done");
      reset();
      reload();
    } catch {
      toast("Upload fail ho gaya. Server ya storage (S3) keys check karo.", "error");
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    setDeleting(true);
    try {
      const res = await request(`/delete-news/${target.id}`, { method: "DELETE" });
      toast(res.message || "Deleted");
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
      <div ref={formRef} className="scroll-mt-24 self-start lg:sticky lg:top-24 lg:col-span-2">
        <Panel
          title={editId ? "Edit News" : "Upload News"}
          subtitle={
            editId
              ? "Backend ke hisaab se edit mein media file dobara chunni padegi."
              : "Title, description aur image / video daalo."
          }
        >
          <form onSubmit={submit} className="space-y-4">
            <Field label="Title">
              <input
                className="input"
                placeholder="Enter News Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </Field>
            <Field label="Description">
              <textarea
                className="input min-h-32 resize-y"
                placeholder="Enter News Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </Field>
            <FileInput
              accept="image/*,video/*"
              file={file}
              onChange={setFile}
              hint="Image (naya server sirf image leta hai)"
            />
            <div className="flex gap-3">
              <button type="submit" disabled={busy} className="btn btn-primary flex-1 !py-3">
                {busy && <Spinner />}
                {busy ? "Uploading..." : editId ? "Update News" : "Upload News"}
              </button>
              {editId && (
                <button type="button" onClick={reset} className="btn btn-ghost">
                  Cancel
                </button>
              )}
            </div>
          </form>
        </Panel>
      </div>

      <div className="lg:col-span-3">
        <Panel title="Uploaded News" subtitle={`${items.length} news live hain`}>
          {loading ? (
            <>
              <CardSkeleton />
              <SlowHint show />
            </>
          ) : error ? (
            <ErrorBox onRetry={reload} />
          ) : items.length === 0 ? (
            <EmptyBox text="Abhi koi news nahi hai." />
          ) : (
            <ul className="space-y-4">
              <AnimatePresence initial={false}>
                {items.map((n, i) => (
                  <motion.li
                    key={`${n.id}-${i}`}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    className="flex gap-4 rounded-2xl border border-line bg-surface-2/50 p-3 sm:p-4"
                  >
                    <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-surface-2 sm:h-28 sm:w-32">
                      {n.type === "video" ? (
                        <video src={n.media} muted preload="metadata" className="h-full w-full object-cover" />
                      ) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img loading="lazy" decoding="async" src={n.media} alt="" className="h-full w-full object-cover" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="line-clamp-1 font-bold">{n.title}</h3>
                      <p className="mt-1 line-clamp-2 text-sm text-muted">{n.description}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                        <span>{n.time || "Just Now"}</span>
                        <span className="inline-flex items-center gap-1">
                          <HeartIcon size={13} /> {n.likes || 0}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <CommentIcon size={13} /> {n.comments?.length || 0}
                        </span>
                      </div>
                      <div className="mt-3 flex gap-2">
                        <button onClick={() => startEdit(n)} className="btn btn-ghost !px-3 !py-1.5 !text-xs">
                          <EditIcon size={14} /> Edit
                        </button>
                        <button onClick={() => setTarget(n)} className="btn btn-danger !px-3 !py-1.5 !text-xs">
                          <TrashIcon size={14} /> Delete
                        </button>
                      </div>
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
        title="News delete karni hai?"
        text={target ? `"${target.title}" hamesha ke liye hat jayegi.` : ""}
        busy={deleting}
        onConfirm={remove}
        onCancel={() => !deleting && setTarget(null)}
      />
    </div>
  );
}