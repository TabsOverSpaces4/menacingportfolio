"use client";

import { type CSSProperties } from "react";
import { Reveal } from "./Reveal";
import { Section, SectionLabel } from "./Section";

function Marquee({ items }: { items: string[] }) {
  const doubled = [...items, ...items];
  return (
    <div style={{ overflow: "hidden", padding: "16px 0", position: "relative" }}>
      <div
        style={{
          display: "flex",
          gap: 32,
          whiteSpace: "nowrap",
          animation: "marquee 25s linear infinite",
          width: "max-content",
        }}
      >
        {doubled.map((t, i) => (
          <span
            key={i}
            style={{
              fontSize: 14,
              color: "var(--cocoa)",
              fontWeight: 500,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span style={{ color: "var(--terracotta)" }}>&middot;</span> {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function SkillIcon({ label }: { label: string }) {
  return (
    <div
      style={{
        width: 56,
        height: 56,
        borderRadius: 12,
        background: "rgba(245,230,211,0.6)",
        border: "1px solid var(--sand)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 10,
        fontWeight: 600,
        color: "var(--cocoa)",
        textAlign: "center",
        lineHeight: 1.2,
        padding: 4,
        transition: "transform .3s, box-shadow .3s",
        cursor: "none",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.1)";
        e.currentTarget.style.boxShadow = "0 6px 20px rgba(92,61,46,0.1)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "";
        e.currentTarget.style.boxShadow = "";
      }}
    >
      {label}
    </div>
  );
}

function ImgPlaceholder({
  style,
  label,
}: {
  style?: CSSProperties;
  label?: string;
}) {
  return (
    <div
      style={{
        background: "var(--sand)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        position: "relative",
        ...style,
      }}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="var(--cocoa)"
        strokeWidth="1"
        style={{ width: "28%", opacity: 0.25 }}
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="M21 15l-5-5L5 21" />
      </svg>
      {label && (
        <span
          style={{
            position: "absolute",
            bottom: 8,
            fontSize: 11,
            color: "var(--cocoa)",
            opacity: 0.4,
            fontWeight: 500,
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
}

const skills = [
  "Python",
  "Linux",
  "ZTP",
  "CVP",
  "BGP",
  "OSPF",
  "IS-IS",
  "VXLAN",
  "EVPN",
  "Multicast",
  "STP",
  "DHCP",
  "TCP/UDP",
  "DNS",
  "HTTPS",
  "Wireshark",
];

const funFacts = [
  "VP of Marketing at AIESEC in Chennai",
  "HPAIR Asia Conference participant",
  "MIT Innovation Leadership Bootcamp",
  "SRM Institute, B.Tech ECE, CGPA 9.42/10",
  "Customer Engagement & Presentation",
  "Team Collaboration & Mentoring",
];

export default function AboutSection() {
  return (
    <Section id="about" bg="var(--cream)">
      <SectionLabel>About</SectionLabel>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.3fr",
          gap: 60,
          alignItems: "start",
        }}
      >
        {/* Portrait */}
        <Reveal direction="left">
          <div
            style={{
              aspectRatio: "3/4",
              width: "100%",
              animation: "morphBlob 12s ease-in-out infinite",
              overflow: "hidden",
              boxShadow: "0 24px 60px rgba(44,24,16,0.12)",
            }}
          >
            <img
              src="/portrait.png"
              alt="Mansi Maini"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        </Reveal>

        {/* Bio */}
        <div>
          <Reveal delay={1}>
            <p
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(22px, 2.2vw, 30px)",
                lineHeight: 1.35,
                color: "var(--espresso)",
                marginBottom: 24,
                position: "relative",
                paddingLeft: 20,
                borderLeft: "2.5px solid var(--terracotta)",
              }}
            >
              Network reliability is invisible when it works, and
              everything when it doesn&apos;t.
            </p>
          </Reveal>

          <Reveal delay={2}>
            <p
              style={{
                fontSize: 17,
                lineHeight: 1.75,
                color: "var(--charcoal)",
                marginBottom: 16,
              }}
            >
              Network Engineer with 3+ years at Arista Networks specializing in
              data center switching, routing, and low-latency network
              troubleshooting. Deep hands-on expertise with Arista platforms,
              BGP/OSPF/VXLAN/EVPN, and packet-level analysis.
            </p>
            <p
              style={{
                fontSize: 17,
                lineHeight: 1.75,
                color: "var(--charcoal)",
                marginBottom: 24,
              }}
            >
              Experienced in network monitoring, incident management, and root
              cause analysis for high-performance, multi-site environments.
              Seeking to apply this foundation in a trading infrastructure role
              focused on latency optimization and network reliability.
            </p>
          </Reveal>

          <Reveal delay={3}>
            <p
              style={{
                fontSize: 14,
                color: "var(--cocoa)",
                fontWeight: 500,
                letterSpacing: "0.01em",
                opacity: 0.7,
              }}
            >
              Based in Bangalore, India &middot; B.Tech ECE, SRM Institute
              (CGPA 9.42/10) &middot; Open to opportunities
            </p>
          </Reveal>

          {/* Skills */}
          <Reveal delay={4}>
            <div style={{ marginTop: 32 }}>
              <p
                style={{
                  fontSize: 12,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--terracotta)",
                  fontWeight: 600,
                  marginBottom: 14,
                }}
              >
                Technologies &amp; Protocols
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                {skills.map((s) => (
                  <SkillIcon key={s} label={s} />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Marquee ticker */}
      <Reveal delay={2} style={{ marginTop: 48 }}>
        <div
          style={{
            borderTop: "1px solid var(--sand)",
            borderBottom: "1px solid var(--sand)",
          }}
        >
          <Marquee items={funFacts} />
        </div>
      </Reveal>
    </Section>
  );
}
