"use client";

import { useRef, useState, useEffect, type CSSProperties, type ReactNode } from "react";

export function useReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVis(true);
          obs.unobserve(el);
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, vis] as const;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "",
  style,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: string;
  style?: CSSProperties;
}) {
  const [ref, vis] = useReveal(0.12);
  const dirClass =
    direction === "left"
      ? "from-left"
      : direction === "right"
        ? "from-right"
        : direction === "scale"
          ? "from-scale"
          : "";
  const delayClass = delay > 0 ? `rd${Math.min(delay, 6)}` : "";
  return (
    <div
      ref={ref}
      className={`reveal ${dirClass} ${delayClass} ${vis ? "visible" : ""} ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}
