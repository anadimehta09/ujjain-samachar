"use client";

import { useEffect, useState } from "react";

// Render ka free server kuch der baad so jata hai; pehli request 30-60 sec le sakti hai.
export function SlowHint({ show }) {
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    if (!show) return;
    const t = setTimeout(() => setSlow(true), 5000);
    return () => {
      clearTimeout(t);
      setSlow(false);
    };
  }, [show]);

  if (!slow) return null;
  return (
    <p className="mt-6 text-center text-sm text-muted">
      Server jaag raha hai, pehli baar 30-60 second lag sakte hain...
    </p>
  );
}

export function ErrorBox({ onRetry, text = "Data load nahi ho paya." }) {
  return (
    <div className="mx-auto max-w-md rounded-2xl border border-line bg-surface p-8 text-center shadow-card">
      <p className="text-muted">{text}</p>
      <button onClick={onRetry} className="btn btn-primary mt-5">
        Dobara try karo
      </button>
    </div>
  );
}

export function EmptyBox({ text }) {
  return (
    <div className="mx-auto max-w-md rounded-2xl border border-dashed border-line p-10 text-center text-muted">
      {text}
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="card animate-pulse overflow-hidden">
      <div className="aspect-[16/10] bg-surface-2" />
      <div className="space-y-3 p-6">
        <div className="h-5 w-3/4 rounded bg-surface-2" />
        <div className="h-3 w-full rounded bg-surface-2" />
        <div className="h-3 w-5/6 rounded bg-surface-2" />
        <div className="h-9 w-1/2 rounded-xl bg-surface-2" />
      </div>
    </div>
  );
}
