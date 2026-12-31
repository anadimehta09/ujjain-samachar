
import MiniHeader from "@/components/MiniHeader";
import NewsDetail from "@/components/NewsDetail";
import { Suspense } from "react";
import { API } from "@/lib/api";
import { imgUrl, videoPoster } from "@/lib/media";

// Server-side news fetch
async function getNews(id) {
  try {
    const res = await fetch(`${API}/news/${id}`, {
      cache: "no-store",
    });

    if (!res.ok) return null;

    const data = await res.json();

    if (!data || data.message || !data.title) {
      return null;
    }

    return data;
  } catch (error) {
    console.error("Metadata fetch failed:", error);
    return null;
  }
}

// Dynamic WhatsApp / Facebook / Telegram metadata
export async function generateMetadata({ params }) {
  const { id } = await params;
  const news = await getNews(id);

  if (!news) {
    return {
      title: "News | Ujjain Samachar",
      description:
        "Latest news and updates from Ujjain, Madhya Pradesh.",
    };
  }

  const title = news.title;
  const description =
    news.description?.slice(0, 200) ||
    "Latest news from Ujjain Samachar.";

  // Actual news image
  let image = null;

  if (news.type === "video") {
    image = videoPoster(news.media, 1200);
  } else if (news.media) {
    image = imgUrl(news.media, 1200);
  }

  return {
    title: `${title} | Ujjain Samachar`,
    description,

    openGraph: {
      title,
      description,
      type: "article",
      siteName: "Ujjain Samachar",
      url: `https://ujjainsamachar.in/news/${id}`,
      ...(image && {
        images: [
          {
            url: image,
            width: 1200,
            alt: title,
          },
        ],
      }),
    },

    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      ...(image && { images: [image] }),
    },
  };
}

export default function NewsPage({ params }) {
  return (
    <>
      <MiniHeader />

      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <Detail params={params} />
      </Suspense>
    </>
  );
}

async function Detail({ params }) {
  const { id } = await params;
  return <NewsDetail id={id} />;
}
