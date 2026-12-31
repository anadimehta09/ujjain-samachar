import MiniHeader from "@/components/MiniHeader";
import NewsDetail from "@/components/NewsDetail";
import { Suspense } from "react";

export const metadata = { title: "News | Ujjain Samachar" };

export default function NewsPage({ params }) {
  return (
    <>
      <BreakingSpacer />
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

// body ke padding-top (38px) ko MiniHeader ka -mt cancel karta hai
function BreakingSpacer() {
  return null;
}
