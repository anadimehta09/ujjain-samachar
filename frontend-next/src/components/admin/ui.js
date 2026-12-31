"use client";

import { useEffect, useMemo, useRef } from "react";

export function Panel({ title, subtitle, children, className = "" }) {
  return (
    <section className={`card p-5 sm:p-7 ${className}`}>
      {title && (
        <header className="mb-5">
          <h2 className="font-display text-2xl font-black tracking-tight">
            {title}
          </h2>
          {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
        </header>
      )}
      {children}
    </section>
  );
}

export function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-bold tracking-wider text-muted uppercase">
        {label}
      </span>
      {children}
    </label>
  );
}

export function Spinner({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className="animate-spin"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity="0.25" />
      <path d="M22 12a10 10 0 0 0-10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

// File chunne ka dabba, preview ke saath
export function FileInput({ accept, file, onChange, hint }) {
  const ref = useRef(null);
  const url = useMemo(() => (file ? URL.createObjectURL(file) : null), [file]);

  useEffect(() => {
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [url]);

  // Form reset hone par native input bhi khali ho jaye
  useEffect(() => {
    if (!file && ref.current) ref.current.value = "";
  }, [file]);

  const isVideo = !!file?.type?.startsWith("video");

  return (
    <div>
      <label className="group flex cursor-pointer flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border-2 border-dashed border-line bg-surface-2/50 px-4 py-6 text-center transition hover:border-brand hover:bg-brand/5">
        {url ? (
          isVideo ? (
            <video src={url} muted className="max-h-44 rounded-xl" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={url} alt="Preview" className="max-h-44 rounded-xl object-cover" />
          )
        ) : (
          <>
            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-muted transition group-hover:-translate-y-0.5 group-hover:text-brand"
            >
              <path d="M12 16V4M7 9l5-5 5 5" />
              <path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
            </svg>
            <span className="text-sm font-semibold">Click karke file chuno</span>
            {hint && <span className="text-xs text-muted">{hint}</span>}
          </>
        )}
        {file && (
          <span className="max-w-full truncate text-xs text-muted">{file.name}</span>
        )}
        <input
          ref={ref}
          type="file"
          accept={accept}
          className="sr-only"
          onChange={(e) => onChange(e.target.files?.[0] || null)}
        />
      </label>
      {file && (
        <button
          type="button"
          onClick={() => onChange(null)}
          className="mt-2 cursor-pointer text-xs font-semibold text-red-500 hover:underline"
        >
          File hatao
        </button>
      )}
    </div>
  );
}
