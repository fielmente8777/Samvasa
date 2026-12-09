"use client";

import { useState } from "react";
import { LuLayoutGrid } from "react-icons/lu";
import ZoomImage from "./ZoomImage";

type Photo = { src: string; alt: string };

interface GalleryProps {
  title: string;
  titleMobile?: string;
  categories: Record<string, Photo[]>;
}

// filterable photos: desktop = grid with a big 2x2 first tile, mobile = swipe row
const Gallery: React.FC<GalleryProps> = ({ title, titleMobile, categories }) => {
  const keys = Object.keys(categories);
  const [active, setActive] = useState(keys[0]);
  const photos = categories[active] ?? categories[keys[0]];

  return (
    <div className="flex flex-col pt-6 md:pt-10 border-t border-line">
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
        <div role="group" aria-label="Filter photos" className="flex gap-2 md:gap-2.5 overflow-x-auto hide-scroll -mx-4 px-4 lg:mx-0 lg:px-0">
          {keys.map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={k === active}
              onClick={() => setActive(k)}
              className={`pill shrink-0 h-11 rounded-full border px-[18px] md:px-5 text-sm md:text-[15px] ${
                k === active ? "bg-dark text-white border-dark" : "bg-background2 text-text border-dark/16"
              }`}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      <div
        key={active}
        className="flex md:grid md:grid-cols-4 md:auto-rows-[180px] lg:auto-rows-[230px] gap-2.5 md:gap-3.5 overflow-x-auto md:overflow-visible hide-scroll snap-x snap-mandatory scroll-px-4 -mx-4 px-4 md:mx-0 md:px-0"
      >
        {photos.map((p, i) => (
          <ZoomImage
            key={p.src + i}
            src={p.src}
            alt={p.alt}
            sizes={i === 0 ? "(max-width: 768px) 80vw, 50vw" : "(max-width: 768px) 80vw, 25vw"}
            className={`shrink-0 basis-[290px] max-w-[80vw] h-[220px] md:h-auto md:basis-auto md:max-w-none snap-start rounded-[18px] md:rounded-[20px] bg-[#E4E1D9] animate-[fx-fade-up_0.6s_ease-out_backwards] ${
              i === 0 ? "md:col-span-2 md:row-span-2" : ""
            }`}
          />
        ))}
      </div>
      <p className="md:hidden mt-3 flex items-center gap-2 text-[13px]">
        <LuLayoutGrid className="text-gold" />
        Swipe for more photos
      </p>
    </div>
  );
};

export default Gallery;
