"use client";

import { useSyncExternalStore } from "react";

// Purane code jaisi hi key: "token"
const KEY = "token";
const EVENT = "auth-change";

function subscribe(cb) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVENT, cb);
  };
}

// null  = abhi browser check nahi hua (SSR / hydration)
// ""    = login nahi hai
// "..." = token mil gaya
export function useToken() {
  return useSyncExternalStore(
    subscribe,
    () => {
      try {
        return localStorage.getItem(KEY) || "";
      } catch {
        return "";
      }
    },
    () => null
  );
}

export function saveToken(token) {
  localStorage.setItem(KEY, token);
  window.dispatchEvent(new Event(EVENT));
}

export function clearToken() {
  localStorage.removeItem(KEY);
  window.dispatchEvent(new Event(EVENT));
}
