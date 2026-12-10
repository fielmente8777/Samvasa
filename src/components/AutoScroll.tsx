"use client";

import { useEffect, useRef } from "react";

// vertical auto-scroll that the visitor can also scroll by hand (wheel / touch / drag).
// Children are rendered twice so the loop wraps seamlessly; auto-scroll pauses on hover
// and for a moment after any manual scroll.
const AutoScroll: React.FC<{ className?: string; speed?: number; children: React.ReactNode }> = ({
  className = "",
  speed = 30, // px per second
  children,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let hovering = false;
    let resumeAt = 0;
    let pos = el.scrollTop;
    let last = performance.now();
    let frame = 0;

    const half = () => el.scrollHeight / 2;
    const wrap = () => {
      const h = half();
      if (el.scrollTop >= h) el.scrollTop -= h;
      else if (el.scrollTop <= 0) el.scrollTop += h;
    };

    const tick = (now: number) => {
      const dt = Math.min(now - last, 100) / 1000;
      last = now;
      if (!hovering && now >= resumeAt) {
        pos += speed * dt;
        if (pos >= half()) pos -= half();
        el.scrollTop = pos;
      }
      frame = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      // a manual scroll: keep its position, wrap at the ends, and resume from there
      if (Math.abs(el.scrollTop - pos) > 1) {
        wrap();
        resumeAt = performance.now() + 1500;
      }
      pos = el.scrollTop;
    };
    const enter = () => (hovering = true);
    const leave = () => {
      hovering = false;
      pos = el.scrollTop;
    };
    const touch = () => (resumeAt = performance.now() + 2500);

    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("mouseenter", enter);
    el.addEventListener("mouseleave", leave);
    el.addEventListener("touchstart", touch, { passive: true });
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("mouseenter", enter);
      el.removeEventListener("mouseleave", leave);
      el.removeEventListener("touchstart", touch);
    };
  }, [speed]);

  return (
    <div ref={ref} className={`overflow-y-auto overscroll-contain hide-scroll ${className}`}>
      {[0, 1].map((copy) => (
        <div key={copy} aria-hidden={copy === 1}>
          {children}
        </div>
      ))}
    </div>
  );
};

export default AutoScroll;
