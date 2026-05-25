"use client";

import { useState } from "react";
import { Reveal, useReveal } from "./Reveal";
import { Section, SectionLabel } from "./Section";

const experienceData = [
  {
    role: "Technical Solutions Engineer",
    company: "Arista Networks Private Limited, Bangalore",
    period: "Aug 2022 – Present",
    desc: "Provided advanced L2/L3 troubleshooting and resolution for enterprise and data center networks, resolving 320+ cases across BGP, OSPF, VXLAN, EVPN, Multicast, STP, and DHCP with a 93% customer satisfaction rate. Worked extensively with Arista switching platforms (7050X, 7060X, 7280X, 7500X series). Performed packet-level analysis using Wireshark and tcpdump to diagnose latency issues and packet drops. Collaborated with dedicated support teams for hyperscale customers (Microsoft, Google, Meta). Led training sessions on advanced troubleshooting and mentored junior engineers.",
  },
  {
    role: "Technical Solutions Intern",
    company: "Arista Networks Private Limited, Bangalore",
    period: "Aug 2022 – Jul 2023",
    desc: "Demonstrated strong grasp of network concepts, including IPv4/6, the TCP/IP stack, and common Internet protocols. Supported the team with network diagnostics and gained foundational exposure to Arista EOS and data center networking.",
  },
  {
    role: "Front End Developer Intern",
    company: "Techfabs, Chennai",
    period: "Jun 2023 – Mar 2024",
    desc: "Collaborated with the team as a front-end developer to design and create a landing page for the company. Utilized HTML, CSS, and JavaScript to develop and deploy the landing page for real-time use.",
  },
];

const skillBars = [
  { label: "Network Troubleshooting", pct: 95 },
  { label: "BGP / OSPF / VXLAN", pct: 90 },
  { label: "Packet Analysis", pct: 85 },
  { label: "Python / Automation", pct: 75 },
];

function TimelineNode({
  item,
  index,
  isLast,
}: {
  item: (typeof experienceData)[0];
  index: number;
  isLast: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  return (
    <Reveal
      delay={index + 1}
      style={{
        position: "relative",
        paddingLeft: 48,
        paddingBottom: isLast ? 0 : 40,
      }}
    >
      {/* Vertical line */}
      {!isLast && (
        <div
          style={{
            position: "absolute",
            left: 11,
            top: 28,
            bottom: 0,
            width: 1.5,
            background: "var(--sand)",
          }}
        />
      )}
      {/* Node dot */}
      <div
        className="timeline-node"
        onClick={() => setExpanded(!expanded)}
        style={{
          position: "absolute",
          left: 0,
          top: 6,
          width: 24,
          height: 24,
          borderRadius: "50%",
          border: "2px solid var(--terracotta)",
          background: expanded ? "var(--terracotta)" : "var(--cream)",
          transition: "background .3s, transform .3s",
          cursor: "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: expanded ? "var(--cream)" : "var(--terracotta)",
            transition: "background .3s",
          }}
        />
      </div>
      {/* Content */}
      <div>
        <p
          style={{
            fontSize: 12,
            letterSpacing: "0.06em",
            color: "var(--terracotta)",
            fontWeight: 600,
            marginBottom: 4,
          }}
        >
          {item.period}
        </p>
        <h3
          style={{
            fontFamily: "var(--serif)",
            fontSize: 22,
            color: "var(--espresso)",
            fontWeight: 400,
            marginBottom: 2,
          }}
        >
          {item.role}
        </h3>
        <p
          style={{
            fontSize: 15,
            color: "var(--cocoa)",
            fontWeight: 500,
            marginBottom: 8,
          }}
        >
          {item.company}
        </p>
        <div
          style={{
            maxHeight: expanded ? 200 : 0,
            overflow: "hidden",
            transition:
              "max-height .5s cubic-bezier(.2,0,0,1), opacity .4s",
            opacity: expanded ? 1 : 0,
          }}
        >
          <p
            style={{
              fontSize: 15,
              lineHeight: 1.65,
              color: "var(--charcoal)",
              paddingTop: 4,
            }}
          >
            {item.desc}
          </p>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setExpanded(!expanded);
          }}
          data-hover=""
          style={{
            background: "none",
            border: "none",
            padding: 0,
            fontSize: 13,
            color: "var(--terracotta)",
            fontWeight: 600,
            fontFamily: "var(--sans)",
            letterSpacing: "0.02em",
            display: "flex",
            alignItems: "center",
            gap: 4,
            marginTop: 4,
          }}
        >
          {expanded ? "Less" : "Read more"}
          <span
            style={{
              display: "inline-block",
              transform: expanded ? "rotate(180deg)" : "none",
              transition: "transform .3s",
              fontSize: 10,
            }}
          >
            &#9660;
          </span>
        </button>
      </div>
    </Reveal>
  );
}

function SkillBar({
  label,
  pct,
  delay,
}: {
  label: string;
  pct: number;
  delay: number;
}) {
  const [ref, vis] = useReveal(0.3);
  return (
    <div ref={ref} style={{ marginBottom: 18 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 6,
        }}
      >
        <span
          style={{
            fontSize: 14,
            fontWeight: 500,
            color: "var(--charcoal)",
          }}
        >
          {label}
        </span>
        <span
          style={{ fontSize: 13, color: "var(--cocoa)", fontWeight: 600 }}
        >
          {pct}%
        </span>
      </div>
      <div
        style={{
          height: 6,
          background: "var(--sand)",
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            borderRadius: 3,
            background:
              "linear-gradient(90deg, var(--terracotta), var(--gold))",
            width: vis ? `${pct}%` : "0%",
            transition: "width 1.2s cubic-bezier(.2,0,0,1)",
            transitionDelay: `${delay * 0.12}s`,
          }}
        />
      </div>
    </div>
  );
}

export default function ExperienceSection() {
  return (
    <Section id="experience" bg="rgba(245,230,211,0.25)">
      <SectionLabel>Experience</SectionLabel>
      <Reveal>
        <h2
          style={{
            fontFamily: "var(--serif)",
            fontSize: "clamp(32px, 4vw, 52px)",
            color: "var(--espresso)",
            fontWeight: 400,
            marginBottom: 48,
            lineHeight: 1.1,
          }}
        >
          Where I&apos;ve been
        </h2>
      </Reveal>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.4fr 1fr",
          gap: 72,
          alignItems: "start",
        }}
      >
        {/* Timeline */}
        <div>
          {experienceData.map((item, i) => (
            <TimelineNode
              key={i}
              item={item}
              index={i}
              isLast={i === experienceData.length - 1}
            />
          ))}
        </div>

        {/* Skill bars */}
        <div>
          <Reveal>
            <p
              style={{
                fontSize: 12,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--terracotta)",
                fontWeight: 600,
                marginBottom: 24,
              }}
            >
              Proficiency
            </p>
          </Reveal>
          {skillBars.map((s, i) => (
            <SkillBar key={s.label} label={s.label} pct={s.pct} delay={i} />
          ))}

          {/* Stat callouts */}
          <Reveal
            delay={3}
            style={{
              marginTop: 36,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 16,
            }}
          >
            {[
              { num: "3+", label: "Years of\nExperience" },
              { num: "320+", label: "Cases\nResolved" },
              { num: "93%", label: "Customer\nSatisfaction" },
              { num: "6+", label: "Arista\nPlatforms" },
            ].map((s) => (
              <div
                key={s.num}
                style={{
                  padding: 20,
                  background: "var(--cream)",
                  borderRadius: 12,
                  border: "1px solid var(--sand)",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: 28,
                    color: "var(--terracotta)",
                    lineHeight: 1,
                  }}
                >
                  {s.num}
                </p>
                <p
                  style={{
                    fontSize: 12,
                    color: "var(--cocoa)",
                    marginTop: 4,
                    whiteSpace: "pre-line",
                    lineHeight: 1.4,
                  }}
                >
                  {s.label}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
