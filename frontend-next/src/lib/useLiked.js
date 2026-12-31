"use client";

import { useCallback, useSyncExternalStore } from "react";

// Like ka poora hisaab browser (localStorage) mein:
//   liked_<id> = abhi like laga hua hai
//   sent_<id>  = server ko ye browser ka like pehle hi ja chuka hai
// Backend mein sirf "like" hai, "unlike" API nahi hai. Isliye unlike karne par
// server ko kuch nahi bhejte (count sirf is browser mein ek kam dikhta hai),
// aur dobara like karne par server ko dobara +1 nahi bhejte.
const EVENT = "liked-change";

const read = (k) => {
  try {
    return !!localStorage.getItem(k);
  } catch {
    return false;
  }
};
const write = (k, on) => {
  try {
    if (on) localStorage.setItem(k, "true");
    else localStorage.removeItem(k);
  } catch {}
};
const emit = () => window.dispatchEvent(new Event(EVENT));

export function setLiked(id, on) {
  write("liked_" + id, on);
  emit();
}
export function setSent(id, on) {
  write("sent_" + id, on);
  emit();
}

// "liked|sent" ko ek string mein rakhte hain taaki useSyncExternalStore stable rahe
export function useLikeState(id) {
  const subscribe = useCallback((cb) => {
    window.addEventListener("storage", cb);
    window.addEventListener(EVENT, cb);
    return () => {
      window.removeEventListener("storage", cb);
      window.removeEventListener(EVENT, cb);
    };
  }, []);

  const snap = useSyncExternalStore(
    subscribe,
    () => `${read("liked_" + id) ? 1 : 0}${read("sent_" + id) ? 1 : 0}`,
    () => "00"
  );
  return { liked: snap[0] === "1", sent: snap[1] === "1" };
}

// Screen par dikhne wala count
export function shownLikes(serverLikes, liked, sent) {
  const n = serverLikes || 0;
  return sent && !liked ? Math.max(0, n - 1) : n;
}
