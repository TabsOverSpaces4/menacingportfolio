"use client";

import { type CSSProperties, type ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Section({
  id,
  children,
  style,
  className = "",
  bg,
}: {
  id: string;
  children: ReactNode;
  style?: CSSProperties;
  className?: string;
  bg?: string;
}) {
  return (
    <section
      id={id}
      className={className}
      style={{ padding: "120px 0", background: bg || "transparent", ...style }}
    >
      <div style={{ maxWidth: "var(--max-w)", margin: "0 auto", padding: "0 48px" }}>
        {children}
      </div>
    </section>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <Reveal>
      <p
        style={{
          fontSize: 13,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "var(--terracotta)",
          fontWeight: 600,
          marginBottom: 16,
        }}
      >
        {children}
      </p>
    </Reveal>
  );
}
