"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

interface ImageSliderProps {
  images: { src: string; alt: string }[];
  sizes?: string;
  interval?: number;
  className?: string;
}

// cross-fading photos with arrows, dots and swipe; autoplays, pauses on hover
const ImageSlider: React.FC<ImageSliderProps> = ({
  images,
  sizes = "(max-width: 1024px) 100vw, 50vw",
  interval = 5000,
  className = "",
}) => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = images.length;
  const go = useCallback((step: number) => setActive((i) => (i + step + count) % count), [count]);

  useEffect(() => {
    if (count < 2 || paused) return;
    const t = setTimeout(() => go(1), interval);
    return () => clearTimeout(t);
  }, [active, paused, count, interval, go]);

  const navBtn =
    "absolute top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/85 text-dark flex items-center justify-center opacity-0 group-hover/slider:opacity-100 max-md:opacity-100 transition-opacity hover:bg-gold";

  return (
    <div
      className={`group/slider relative overflow-hidden ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      {images.map((img, i) => (
        <div
          key={img.src}
          aria-hidden={i !== active}
          className={`absolute inset-0 transition-opacity duration-700 ${i === active ? "opacity-100" : "opacity-0"}`}
        >
          <Image src={img.src} alt={img.alt} fill sizes={sizes} className="object-cover" />
        </div>
      ))}
      {count > 1 && (
        <>
          <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={`${navBtn} left-3`}>
            <LuChevronLeft size={20} />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next photo" className={`${navBtn} right-3`}>
            <LuChevronRight size={20} />
          </button>
          <div className="absolute z-10 bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
            {images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === active}
                className={`h-2 rounded-full transition-all duration-500 ${i === active ? "w-6 bg-gold" : "w-2 bg-white/70 hover:bg-white"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ImageSlider;
