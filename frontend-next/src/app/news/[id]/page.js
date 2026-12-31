
import MiniHeader from "@/components/MiniHeader";
import NewsDetail from "@/components/NewsDetail";
import { videoPoster } from "@/lib/media";
import { Suspense } from "react";

export const instant = false;

const API = (
  process.env.NEXT_PUBLIC_API_URL ||
  "https://ujjain-samachar.onrender.com"
).replace(/\/$/, "");

async function getNews(id) {
  try {
    const res = await fetch(`${API}/news/${id}`, {
      cache: "no-store",
    });

    if (!res.ok) return null;

    const data = await res.json();

    if (!data || data.message) return null;

    return data;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const news = await getNews(id);

  const title = news?.title || "Ujjain Samachar";
  const description =
    news?.description?.slice(0, 200) ||
    "Latest news from Ujjain, Madhya Pradesh.";

  // Video URL ko OG image ke roop mein use nahi karna.
  const image =
    news?.type === "video" ? null : news?.media;

  return {
    title: `${title} | Ujjain Samachar`,
    description,

    openGraph: {
      title,
      description,
      type: "article",
      url: `https://ujjainsamachar.in/news/${id}`,
      siteName: "Ujjain Samachar",
      images: image
        ? [
            {
              url: image,
              width: 1200,
              height: 630,
              alt: title,
            },
          ]
        : [],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : [],
    },
  };
}

export default async function NewsPage({ params }) {
  const { id } = await params;

  return (
    <>
      <MiniHeader />
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <NewsDetail id={id} />
      </Suspense>
    </>
  );
}
