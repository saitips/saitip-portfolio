"use client";

import { useEffect } from "react";

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function scrollToY(end, duration = 1000) {
  const start = window.scrollY;
  const dist = end - start;
  let t0 = null;
  const step = (now) => {
    if (!t0) t0 = now;
    const p = Math.min((now - t0) / duration, 1);
    window.scrollTo(0, start + dist * ease(p));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export default function SmoothAnchors({ offset = 80 }) {
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;

      const id = a.getAttribute("href").slice(1);
      e.preventDefault();

      if (!id) return scrollToY(0); // href="#" → ขึ้นบนสุด

      const el = document.getElementById(id);
      if (!el) return;
      scrollToY(el.getBoundingClientRect().top + window.scrollY - offset);
      //history.pushState(null, "", `#${id}`);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [offset]);

  return null;
}