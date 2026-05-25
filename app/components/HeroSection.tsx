"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

function HeroOrb() {
  const posRef = useRef({ x: 0.5, y: 0.5 });
  const curRef = useRef({ x: 0.5, y: 0.5 });
  const elRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      posRef.current = {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      };
    };
    window.addEventListener("mousemove", onMove);

    let rafId: number;
    const tick = () => {
      curRef.current.x += (posRef.current.x - curRef.current.x) * 0.03;
      curRef.current.y += (posRef.current.y - curRef.current.y) * 0.03;
      if (elRef.current) {
        const ox = (curRef.current.x - 0.5) * 180;
        const oy = (curRef.current.y - 0.5) * 120;
        elRef.current.style.transform = `translate(${ox}px, ${oy}px)`;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={elRef}
      style={{
        position: "absolute",
        top: "10%",
        right: "8%",
        width: "clamp(280px, 35vw, 480px)",
        aspectRatio: "1",
        borderRadius: "50%",
        background:
          "radial-gradient(circle, rgba(196,112,74,0.18) 0%, rgba(201,169,110,0.08) 50%, transparent 75%)",
        filter: "blur(50px)",
        pointerEvents: "none",
        willChange: "transform",
      }}
    />
  );
}

export default function HeroSection() {
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    requestAnimationFrame(() => setEntered(true));
  }, []);

  const entrance = (delay: number): CSSProperties => ({
    opacity: entered ? 1 : 0,
    transform: entered ? "none" : "translateY(36px)",
    transition: `opacity .9s cubic-bezier(.2,0,0,1) ${delay}s, transform .9s cubic-bezier(.2,0,0,1) ${delay}s`,
  });

  return (
    <section
      id="hero"
      className="hero-section"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <HeroOrb />

      {/* Decorative accent line */}
      <div
        style={{
          position: "absolute",
          left: 20,
          top: "18%",
          width: 1,
          height: 80,
          background: "var(--terracotta)",
          opacity: 0.3,
          ...entrance(0.2),
        }}
      />

      <div
        style={{
          maxWidth: "var(--max-w)",
          margin: "0 auto",
          width: "100%",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Name lockup */}
        <div style={entrance(0.3)}>
          <h1
            style={{
              fontFamily: "var(--serif)",
              fontWeight: 400,
              fontSize: "clamp(56px, 9vw, 120px)",
              lineHeight: 0.95,
              color: "var(--espresso)",
              letterSpacing: "-0.02em",
            }}
          >
            Mansi
          </h1>
          <h1
            style={{
              fontFamily: "var(--serif)",
              fontWeight: 400,
              fontSize: "clamp(56px, 9vw, 120px)",
              lineHeight: 0.95,
              color: "var(--espresso)",
              letterSpacing: "-0.02em",
              marginLeft: "clamp(40px, 8vw, 120px)",
              marginTop: "-0.08em",
            }}
          >
            Maini
          </h1>
        </div>

        {/* Tagline */}
        <div
          style={{
            marginTop: 32,
            display: "flex",
            alignItems: "center",
            gap: 20,
            ...entrance(0.55),
          }}
        >
          <div
            style={{ width: 48, height: 1.5, background: "var(--terracotta)" }}
          />
          <p
            style={{
              fontFamily: "var(--sans)",
              fontSize: "clamp(16px, 1.8vw, 21px)",
              color: "var(--cocoa)",
              fontWeight: 400,
              maxWidth: 420,
              lineHeight: 1.5,
            }}
          >
            Network Engineer specializing in data center infrastructure &amp; low-latency optimization
          </p>
        </div>

        {/* Role tags */}
        <div
          style={{
            marginTop: 28,
            display: "flex",
            flexWrap: "wrap",
            gap: 10,
            ...entrance(0.7),
          }}
        >
          {["Network Engineering", "Data Center Switching", "BGP / VXLAN / EVPN"].map((t: string) => (
            <span
              key={t}
              className="tag"
              style={{ background: "rgba(245,230,211,0.5)" }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          ...entrance(1.0),
        }}
      >
        <span
          style={{
            fontSize: 11,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "var(--cocoa)",
            fontWeight: 500,
            opacity: 0.5,
          }}
        >
          Scroll
        </span>
        <div style={{ animation: "bounceDown 2s ease infinite" }}>
          <svg
            width="16"
            height="24"
            viewBox="0 0 16 24"
            fill="none"
            stroke="var(--cocoa)"
            strokeWidth="1.5"
            style={{ opacity: 0.4 }}
          >
            <path d="M8 0v20M2 16l6 6 6-6" />
          </svg>
        </div>
      </div>

      {/* Bottom accent */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 1,
          background:
            "linear-gradient(90deg, transparent 0%, var(--sand) 20%, var(--sand) 80%, transparent 100%)",
        }}
      />
    </section>
  );
}
