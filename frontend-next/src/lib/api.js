// Backend ka base URL.
// Default: owner ka live backend. Local backend chalana ho to
// frontend-next/.env.local mein ye likho:
// NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
export const API = (
  process.env.NEXT_PUBLIC_API_URL || "https://ujjain-samachar.onrender.com"
).replace(/\/$/, "");

// JSON wapas deta hai. Network ya non-JSON error pe throw karta hai.
// Dhyan: backend galat login pe bhi status 200 deta hai, isliye
// callers ko data.token / data.message khud check karna hai.
export async function request(path, options) {
  const res = await fetch(`${API}${path}`, options);
  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }
  if (data === null) {
    throw new Error(`Bad response from server (${res.status})`);
  }
  return data;
}

export async function shareNews(id, title) {
  const url = `${window.location.origin}/news/${id}`;
  if (navigator.share) {
    try {
      await navigator.share({ title, text: "Ujjain Samachar", url });
      return "shared";
    } catch {
      return "cancelled";
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    return "copied";
  } catch {
    return "failed";
  }
}
