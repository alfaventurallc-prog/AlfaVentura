"use client";

// next/image loader. Product photos live on Cloudinary, which resizes and
// converts them for free (f_auto picks WebP/AVIF), so they no longer go
// through Vercel Image Optimization: its Hobby quota ran out and returned
// 402 for every new image size, which showed as broken product photos.
// Local /public images and other hosts are served as-is.

type LoaderArgs = { src: string; width: number; quality?: number };

const CLOUDINARY_UPLOAD = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(.*)$/;

export default function imageLoader({ src, width, quality }: LoaderArgs) {
  const m = src.match(CLOUDINARY_UPLOAD);
  if (m) {
    const q = quality ? `q_${quality}` : "q_auto";
    return `${m[1]}f_auto,${q},c_limit,w_${width}/${m[2]}`;
  }
  // width in the query keeps each srcset entry unique; static hosts ignore it
  return src.includes("?") ? src : `${src}?w=${width}`;
}
