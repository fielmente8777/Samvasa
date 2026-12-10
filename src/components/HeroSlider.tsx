"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface HeroSliderProps {
  slides: { src: string; alt: string }[];
  interval?: number;
}

// cross-fading banner photos, each one slowly zooming in (see `.hero-slide` in style.scss)
const HeroSlider: React.FC<HeroSliderProps> = ({ slides, interval = 6000 }) => {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);

  const goTo = (i: number) => {
    if (i === active) return;
    setPrev(active);
    setActive(i);
  };

  useEffect(() => {
    if (slides.length < 2) return;
    const t = setTimeout(() => {
      setPrev(active);
      setActive((active + 1) % slides.length);
    }, interval);
    return () => clearTimeout(t);
  }, [active, interval, slides.length]);

  return (
    <>
      {/* own layer at z-0: the gradient, top bar and copy (later siblings) always paint above */}
      <div className="absolute inset-0 z-0 overflow-hidden">
      {slides.map((s, i) => (
        <div
          key={s.src}
          aria-hidden={i !== active}
          className={`hero-slide absolute inset-0 ${i === active ? "is-active" : ""} ${i === prev ? "is-prev" : ""}`}
        >
          <Image src={s.src} alt={s.alt} fill priority={i === 0} sizes="100vw" className="object-cover" />
        </div>
      ))}
      </div>
      {slides.length > 1 && (
        <div className="absolute z-10 right-4 md:right-8 top-1/2 -translate-y-1/2 max-md:hidden flex flex-col gap-2.5">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show photo ${i + 1}`}
              aria-current={i === active}
              className={`w-2.5 rounded-full transition-all duration-500 ${i === active ? "h-8 bg-gold" : "h-2.5 bg-white/55 hover:bg-white"}`}
            />
          ))}
        </div>
      )}
    </>
  );
};

export default HeroSlider;
