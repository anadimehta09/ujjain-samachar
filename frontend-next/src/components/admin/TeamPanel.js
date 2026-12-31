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

const EMPTY = {
  name: "",
  position: "",
  contact: "",
  dob: "",
  address: "",
  description: "",
};

export default function TeamPanel() {
  const toast = useToast();
  const { data, loading, error, reload } = useApi("/team", []);
  const members = Array.isArray(data) ? data : [];

  const [f, setF] = useState(EMPTY);
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [target, setTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const set = (key) => (e) => setF((old) => ({ ...old, [key]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    if (!file) {
      toast("Photo chunna zaroori hai.", "error");
      return;
    }
    setBusy(true);
    try {
      const fd = new FormData();
      Object.entries(f).forEach(([k, v]) => fd.append(k, v));
      fd.append("image", file);
      const res = await request("/add-team", { method: "POST", body: fd });
      toast(res.message || "Team Member Added");
      setF(EMPTY);
      setFile(null);
      reload();
    } catch {
      toast("Member add nahi ho paya. Server ya Cloudinary keys check karo.", "error");
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    setDeleting(true);
    try {
      const res = await request(`/delete-team/${target.id}`, { method: "DELETE" });
      toast(res.message || "Member Deleted");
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
        <Panel title="Add Team Member" subtitle="Saari fields bharna zaroori hai.">
          <form onSubmit={submit} className="space-y-4">
            <Field label="Name">
              <input className="input" placeholder="Enter Name" value={f.name} onChange={set("name")} required />
            </Field>
            <Field label="Position">
              <input className="input" placeholder="Enter Position" value={f.position} onChange={set("position")} required />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <Field label="Contact">
                <input className="input" placeholder="Enter Contact" value={f.contact} onChange={set("contact")} required />
              </Field>
              <Field label="DOB">
                <input className="input" placeholder="Enter DOB" value={f.dob} onChange={set("dob")} required />
              </Field>
            </div>
            <Field label="Address">
              <input className="input" placeholder="Enter Address" value={f.address} onChange={set("address")} required />
            </Field>
            <Field label="Description">
              <textarea
                className="input min-h-28 resize-y"
                placeholder="Write Professional Description"
                value={f.description}
                onChange={set("description")}
                required
              />
            </Field>
            <FileInput accept="image/*" file={file} onChange={setFile} hint="Member ki photo" />
            <button type="submit" disabled={busy} className="btn btn-primary w-full !py-3">
              {busy && <Spinner />}
              {busy ? "Adding..." : "Add Team Member"}
            </button>
          </form>
        </Panel>
      </div>

      <div className="lg:col-span-3">
        <Panel title="Team Members" subtitle={`${members.length} members`}>
          {loading ? (
            <>
              <CardSkeleton />
              <SlowHint show />
            </>
          ) : error ? (
            <ErrorBox onRetry={reload} />
          ) : members.length === 0 ? (
            <EmptyBox text="Abhi koi team member nahi hai." />
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2">
              <AnimatePresence initial={false}>
                {members.map((m, i) => (
                  <motion.li
                    key={`${m.id}-${i}`}
                    layout
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="overflow-hidden rounded-2xl border border-line bg-surface-2/50"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img loading="lazy" decoding="async" src={m.image} alt={m.name} className="h-44 w-full object-cover" />
                    <div className="p-4">
                      <h3 className="font-bold">{m.name}</h3>
                      <p className="text-sm text-brand">{m.position}</p>
                      <button
                        onClick={() => setTarget(m)}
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
        title="Member delete karna hai?"
        text={target ? `${target.name} ko team se hata diya jayega.` : ""}
        busy={deleting}
        onConfirm={remove}
        onCancel={() => !deleting && setTarget(null)}
      />
    </div>
  );
}
