"use client";

import { Children, cloneElement, isValidElement, useEffect, useRef } from "react";

type Props = React.HTMLAttributes<HTMLElement> & {
  as?: "div" | "ul";
  interval?: number; // ms between slides
  cloneClassName?: string; // hides the looping copies where the row isn't a slider (e.g. "lg:hidden")
};

// horizontal swipe row that advances one card at a time in an endless loop: the cards are
// rendered twice, and once the row reaches the copies it jumps back to the same card in the
// first set without any visible movement.
// Only runs while the row actually overflows (mobile/tablet), is on screen, and the visitor
// isn't touching it; a manual swipe pauses it for a few seconds.
const AutoSlideRow: React.FC<Props> = ({ as: Tag = "div", interval = 3000, cloneClassName = "", children, ...rest }) => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let visible = false;
    let holding = false;
    let resumeAt = 0;
    let frame = 0;

    // eased glide done by hand: browser "smooth" scroll fights scroll-snap and jumps at the end,
    // so snapping is switched off while the slide moves and restored once it lands
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      el.style.scrollSnapType = "";
    };
    const glide = (to: number, duration: number) => {
      stop();
      const from = el.scrollLeft;
      const start = performance.now();
      const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
      el.style.scrollSnapType = "none";
      const step = (now: number) => {
        const t = Math.min((now - start) / duration, 1);
        el.scrollLeft = from + (to - from) * ease(t);
        if (t < 1) frame = requestAnimationFrame(step);
        else stop();
      };
      frame = requestAnimationFrame(step);
    };

    const pause = (ms: number) => (resumeAt = Date.now() + ms);
    const next = () => {
      if (!visible || holding || document.hidden || Date.now() < resumeAt) return;
      if (el.scrollWidth <= el.clientWidth + 1) return; // desktop grid: nothing to slide

      // reached the copies: jump back by one set (same picture, so no visible change)
      const half = el.children.length / 2;
      const kids = el.children;
      const setWidth = half >= 1 ? kids[half].getBoundingClientRect().left - kids[0].getBoundingClientRect().left : 0;
      if (setWidth > 0 && el.scrollLeft >= setWidth - 4) {
        el.style.scrollSnapType = "none";
        el.scrollLeft -= setWidth;
      }

      const pad = parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0;
      const base = el.getBoundingClientRect().left - el.scrollLeft;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
      const target = Array.from(el.children)
        .map((c) => c.getBoundingClientRect().left - base - pad)
        .find((x) => x > el.scrollLeft + 4);

      if (atEnd || target === undefined) glide(0, 1200); // back to the first card, a bit slower
      else glide(Math.min(target, el.scrollWidth - el.clientWidth), 900);
    };

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    const timer = window.setInterval(next, interval);

    const down = () => {
      holding = true;
      stop(); // a finger takes over mid-glide
    };
    const up = () => {
      holding = false;
      pause(interval * 1.5);
    };
    el.addEventListener("touchstart", down, { passive: true });
    el.addEventListener("touchend", up);

    return () => {
      stop();
      io.disconnect();
      window.clearInterval(timer);
      el.removeEventListener("touchstart", down);
      el.removeEventListener("touchend", up);
    };
  }, [interval]);

  return (
    <Tag ref={ref as React.Ref<never>} {...rest}>
      {children}
      {Children.map(children, (child) =>
        isValidElement<{ className?: string }>(child)
          ? cloneElement(child as React.ReactElement<Record<string, unknown>>, {
              "aria-hidden": true,
              tabIndex: -1,
              className: `${child.props.className ?? ""} ${cloneClassName}`,
            })
          : child
      )}
    </Tag>
  );
};

export default AutoSlideRow;
