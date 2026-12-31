// Cloudinary ki images ko chhota + compressed (WebP/AVIF) karke mangwane ke helpers.
// Cloudinary URL nahi hai to URL jaisa hai waisa hi wapas aata hai.

const isCloudinary = (u) =>
  typeof u === "string" &&
  u.includes("res.cloudinary.com") &&
  u.includes("/upload/");

const isCloudinaryVideo = (u) => isCloudinary(u) && u.includes("/video/upload/");

const withTransform = (url, t) => url.replace("/upload/", `/upload/${t}/`);

// Ek width ki optimized image
export function imgUrl(url, width = 800) {
  if (!isCloudinary(url) || isCloudinaryVideo(url)) return url;
  return withTransform(url, `f_auto,q_auto,c_limit,w_${width}`);
}

// Alag alag screen ke liye alag size (browser khud sahi chunta hai)
export function imgSrcSet(url, widths = [400, 800, 1200]) {
  if (!isCloudinary(url) || isCloudinaryVideo(url)) return undefined;
  return widths.map((w) => `${imgUrl(url, w)} ${w}w`).join(", ");
}

// Bahut chhoti blur image (placeholder ke liye, ~1KB)
export function blurUrl(url) {
  if (!isCloudinary(url) || isCloudinaryVideo(url)) return null;
  return withTransform(url, "f_auto,q_10,w_24,e_blur:200");
}

// Video ka pehla frame (poster). Video load kiye bina thumbnail dikhane ke liye.
export function videoPoster(url, width = 800) {
  if (!isCloudinaryVideo(url)) return null;
  return withTransform(url, `so_0,f_jpg,q_auto,c_limit,w_${width}`).replace(
    /\.[a-z0-9]+(\?.*)?$/i,
    ".jpg"
  );
}

// Kisi bhi news ki thumbnail: image ho to image, video ho to uska poster (ya null)
export function thumbOf(news) {
  if (!news) return null;
  return news.type === "video" ? videoPoster(news.media) : news.media;
}
