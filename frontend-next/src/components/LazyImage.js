"use client";

import { useCallback, useState } from "react";
import { blurUrl, imgSrcSet, imgUrl } from "@/lib/media";

// Lazy image:
// - screen ke paas aane par hi download hoti hai (native lazy loading)
// - Cloudinary se chhoti WebP/AVIF size mangwati hai (srcset)
// - load hone tak blur + shimmer placeholder dikhata hai
// - load hone par smooth fade-in
export default function LazyImage({
  src,
  alt = "",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  widths = [400, 800, 1200],
  fallbackWidth = 800,
  priority = false,
  quiet = false,
  contain = false, // true: poori photo dikhao (crop nahi), peeche blur background
  className = "",
  wrapperClassName = "",
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  // Optimized URL fail ho jaye to asli (original) URL try karo
  const [useOriginal, setUseOriginal] = useState(false);
  const [prevSrc, setPrevSrc] = useState(src);
  if (prevSrc !== src) {
    setPrevSrc(src);
    setUseOriginal(false);
    setFailed(false);
    setLoaded(false);
  }

  // Cache se aayi image ka onLoad kabhi kabhi miss ho jata hai, to yahan check karo
  const imgRef = useCallback((img) => {
    if (img && img.complete && img.naturalWidth > 0) setLoaded(true);
  }, []);

  const blur = useOriginal ? null : blurUrl(src);

  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-surface-2 ${wrapperClassName}`}
      style={
        blur
          ? { backgroundImage: `url(${blur})`, backgroundSize: "cover", backgroundPosition: "center" }
          : undefined
      }
    >
      {!loaded && !failed && <span className="shimmer absolute inset-0" aria-hidden />}

      {contain && !failed && (
        // Peeche usi photo ka blur background (khali jagah bharne ke liye)
        // eslint-disable-next-line @next/next/no-img-element
        <img
          aria-hidden
          alt=""
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          src={useOriginal ? src : imgUrl(src, 200)}
          className="absolute inset-0 h-full w-full scale-125 object-cover opacity-70 blur-2xl"
        />
      )}

      {failed ? (
        <div className="grid h-full w-full place-items-center px-4 text-center text-xs text-muted">
          {quiet ? "" : "Image load nahi ho payi"}
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={imgRef}
          src={useOriginal ? src : imgUrl(src, fallbackWidth)}
          srcSet={useOriginal ? undefined : imgSrcSet(src, widths)}
          sizes={sizes}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => {
            if (!useOriginal && imgUrl(src, fallbackWidth) !== src) setUseOriginal(true);
            else setFailed(true);
          }}
          className={`relative h-full w-full ${
            contain ? "object-contain" : "object-cover"
          } transition-opacity duration-500 ${
            loaded ? "opacity-100" : "opacity-0"
          } ${className}`}
        />
      )}
    </div>
  );
}
