"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { LuChevronLeft, LuChevronRight, LuLayoutGrid, LuX } from "react-icons/lu";
import AutoSlideRow from "./AutoSlideRow";
import ZoomImage from "./ZoomImage";

type Photo = { src: string; alt: string };

interface GalleryProps {
  id?: string;
  title: string;
  titleMobile?: string;
  categories: Record<string, Photo[]>;
}

// full-screen viewer: big photo, prev/next, counter, thumbnail strip underneath
const Lightbox = ({ photos, index, onIndex, onClose }: { photos: Photo[]; index: number; onIndex: (i: number) => void; onClose: () => void }) => {
  const thumbs = useRef<HTMLDivElement>(null);
  const count = photos.length;
  const go = useCallback((step: number) => onIndex((index + step + count) % count), [index, count, onIndex]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [go, onClose]);

  // keep the active thumbnail in view
  useEffect(() => {
    const el = thumbs.current?.children[index] as HTMLElement | undefined;
    el?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [index]);

  const navBtn =
    "absolute top-1/2 -translate-y-1/2 z-10 w-11 h-11 md:w-14 md:h-14 rounded-full bg-[rgba(17,17,17,.7)] text-white flex items-center justify-center transition-colors hover:bg-gold hover:text-dark";

  return (
    <div role="dialog" aria-modal="true" aria-label="Photo viewer" className="modal-fade fixed inset-0 z-[70] bg-[rgba(17,17,17,.94)] flex flex-col" onClick={onClose}>
      <div className="flex items-center justify-between px-4 md:px-6 pt-4 md:pt-6">
        <span className="rounded-full bg-white/10 px-3.5 py-1.5 text-sm text-white">
          {index + 1} / {count}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="w-11 h-11 md:w-14 md:h-14 rounded-full bg-[rgba(17,17,17,.7)] border border-white/15 text-white flex items-center justify-center transition-transform hover:rotate-90"
        >
          <LuX size={24} />
        </button>
      </div>

      <div className="relative flex-1 min-h-0 mx-2 md:mx-24 my-3 md:my-4" onClick={(e) => e.stopPropagation()}>
        <div key={index} className="lightbox-img absolute inset-0">
          <Image src={photos[index].src} alt={photos[index].alt} fill sizes="90vw" className="object-contain" priority />
        </div>
        {count > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={`${navBtn} left-1 md:-left-20`}>
              <LuChevronLeft size={26} />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next photo" className={`${navBtn} right-1 md:-right-20`}>
              <LuChevronRight size={26} />
            </button>
          </>
        )}
      </div>

      <div
        ref={thumbs}
        className="flex justify-start md:justify-center gap-2 md:gap-3 overflow-x-auto hide-scroll px-4 pt-2 pb-5 md:pb-7"
        onClick={(e) => e.stopPropagation()}
      >
        {photos.map((p, i) => (
          <button
            key={p.src + i}
            type="button"
            onClick={() => onIndex(i)}
            aria-label={`Show photo ${i + 1}`}
            aria-current={i === index}
            className={`relative shrink-0 w-20 h-16 md:w-24 md:h-20 rounded-lg overflow-hidden border-2 transition-all ${
              i === index ? "border-white opacity-100" : "border-transparent opacity-55 hover:opacity-100"
            }`}
          >
            <Image src={p.src} alt="" fill sizes="96px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
};

// filterable photos: desktop = grid with a big 2x2 first tile, mobile = swipe row
const Gallery: React.FC<GalleryProps> = ({ id, title, titleMobile, categories }) => {
  const keys = Object.keys(categories);
  const [active, setActive] = useState(keys[0]);
  const [viewing, setViewing] = useState<number | null>(null);
  const photos = categories[active] ?? categories[keys[0]];
  const close = useCallback(() => setViewing(null), []);
  // desktop grid: first tile is 2x2, the rest fill 4 columns; widen the last tile so the final row has no gap
  // (2 or 3 photos: share the 2x2 space beside the first tile instead)
  const gap = (4 - ((photos.length - 1) % 4)) % 4;
  const tileSpan = (i: number) => {
    if (i === 0) return "md:col-span-2 md:row-span-2";
    if (photos.length === 2) return "md:col-span-2 md:row-span-2";
    if (photos.length === 3) return "md:col-span-2";
    return i === photos.length - 1 ? ["", "md:col-span-2", "md:col-span-3", "md:col-span-4"][gap] : "";
  };

  return (
    <div id={id} className="flex flex-col pt-6 md:pt-10 border-t border-line scroll-mt-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 md:gap-4 mb-3.5 md:mb-5">
        <p className="font-primary text-[23px] md:text-[30px] text-dark">
          {titleMobile ? (
            <>
              <span className="md:hidden">{titleMobile}</span>
              <span className="max-md:hidden">{title}</span>
            </>
          ) : (
            title
          )}
        </p>
        {/* no box-shadow here: the scroll row clips it into a square */}
        <div role="group" aria-label="Filter photos" className="flex gap-2 md:gap-2.5 overflow-x-auto hide-scroll -mx-4 px-4 lg:mx-0 lg:px-0">
          {keys.map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={k === active}
              onClick={() => setActive(k)}
              className={`shrink-0 h-11 rounded-full border px-[18px] md:px-5 text-sm md:text-[15px] transition-colors duration-300 ${
                k === active ? "bg-dark text-white border-dark" : "bg-background2 text-text border-dark/16 hover:border-dark hover:text-dark"
              }`}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      <AutoSlideRow
        key={active}
        cloneClassName="md:hidden"
        className="flex md:grid md:grid-cols-4 md:auto-rows-[180px] lg:auto-rows-[230px] gap-2.5 md:gap-3.5 overflow-x-auto md:overflow-visible hide-scroll snap-x snap-mandatory scroll-px-4 -mx-4 px-4 md:mx-0 md:px-0"
      >
        {photos.map((p, i) => (
          <button
            key={p.src + i}
            type="button"
            onClick={() => setViewing(i)}
            aria-label={`Open photo: ${p.alt}`}
            className={`relative shrink-0 basis-[290px] max-w-[80vw] h-[220px] md:h-auto md:basis-auto md:max-w-none snap-start rounded-[18px] md:rounded-[20px] overflow-hidden bg-[#E4E1D9] cursor-zoom-in animate-[fx-fade-up_0.6s_ease-out_backwards] ${
              tileSpan(i)
            }`}
          >
            <ZoomImage
              src={p.src}
              alt={p.alt}
              sizes={i === 0 ? "(max-width: 768px) 80vw, 50vw" : "(max-width: 768px) 80vw, 25vw"}
              className="absolute! inset-0"
            />
          </button>
        ))}
      </AutoSlideRow>
      <p className="md:hidden mt-3 flex items-center gap-2 text-[13px]">
        <LuLayoutGrid className="text-gold" />
        Swipe for more photos · tap to enlarge
      </p>

      {viewing !== null && <Lightbox photos={photos} index={viewing} onIndex={setViewing} onClose={close} />}
    </div>
  );
};

export default Gallery;
