"use client";

import { useState } from "react";
import { Reveal } from "./Reveal";
import { Section, SectionLabel } from "./Section";

const projectsData = [
  {
    id: 1,
    title: "Solaris",
    desc: "A solar energy dashboard that makes complex data feel effortless",
    tags: ["UI Design", "Data Viz"],
    size: "large",
  },
  {
    id: 2,
    title: "Meridian",
    desc: "E-commerce reimagined for the conscious consumer",
    tags: ["Product Design", "Strategy"],
    size: "medium",
  },
  {
    id: 3,
    title: "Atelier",
    desc: "Creative tools built for creative people",
    tags: ["UX", "Development"],
    size: "medium",
  },
  {
    id: 4,
    title: "Lumina",
    desc: "A brand identity system that scales with ambition",
    tags: ["Branding", "Visual Design"],
    size: "small",
  },
  {
    id: 5,
    title: "Nomad",
    desc: "Travel planning that feels like the trip itself",
    tags: ["Mobile", "UX Research"],
    size: "small",
  },
  {
    id: 6,
    title: "Cipher",
    desc: "Making fintech onboarding human",
    tags: ["Product Design", "Strategy"],
    size: "small",
  },
];

const filters = ["All", "Design", "Development", "Strategy", "Branding"];

const gradients = [
  "linear-gradient(135deg, #5C3D2E 0%, #C4704A 100%)",
  "linear-gradient(135deg, #2C1810 0%, #5C3D2E 100%)",
  "linear-gradient(135deg, #C9A96E 0%, #C4704A 100%)",
  "linear-gradient(135deg, #C4704A 0%, #2C1810 100%)",
  "linear-gradient(135deg, #5C3D2E 0%, #C9A96E 100%)",
  "linear-gradient(135deg, #2C1810 0%, #C4704A 80%)",
];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projectsData)[0];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);

  const gridStyle =
    project.size === "large"
      ? { gridColumn: "span 2", gridRow: "span 2" }
      : project.size === "medium"
        ? { gridColumn: "span 1", gridRow: "span 2" }
        : {};

  return (
    <Reveal
      delay={Math.min(index + 1, 6)}
      direction="scale"
      style={gridStyle}
    >
      <div
        className="project-card"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          position: "relative",
          borderRadius: 16,
          overflow: "hidden",
          height: "100%",
          minHeight:
            project.size === "large"
              ? 420
              : project.size === "medium"
                ? 360
                : 200,
          transition:
            "transform .45s cubic-bezier(.2,0,0,1), box-shadow .45s",
          transform: hovered ? "translateY(-6px)" : "none",
          boxShadow: hovered
            ? "0 20px 50px rgba(44,24,16,0.15)"
            : "0 4px 20px rgba(44,24,16,0.06)",
        }}
      >
        {/* Image area */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: gradients[index % gradients.length],
            transition: "transform .6s cubic-bezier(.2,0,0,1)",
            transform: hovered ? "scale(1.05)" : "scale(1)",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "20%",
              left: "15%",
              width: "35%",
              aspectRatio: "1",
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,0.15)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "15%",
              right: "10%",
              width: "25%",
              aspectRatio: "1",
              borderRadius: "50%",
              background: "rgba(255,255,255,0.06)",
            }}
          />
        </div>

        {/* Hover overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(44,24,16,0.65)",
            opacity: hovered ? 1 : 0,
            transition: "opacity .4s",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            padding: project.size === "large" ? 32 : 20,
          }}
        >
          <h3
            style={{
              fontFamily: "var(--serif)",
              color: "#fff",
              fontSize:
                project.size === "large"
                  ? 32
                  : project.size === "medium"
                    ? 24
                    : 20,
              fontWeight: 400,
              marginBottom: 6,
              transform: hovered ? "none" : "translateY(12px)",
              transition:
                "transform .4s cubic-bezier(.2,0,0,1) .05s",
            }}
          >
            {project.title}
          </h3>
          <p
            style={{
              color: "rgba(255,255,255,0.8)",
              fontSize: 14,
              lineHeight: 1.5,
              marginBottom: 12,
              transform: hovered ? "none" : "translateY(12px)",
              transition:
                "transform .4s cubic-bezier(.2,0,0,1) .1s",
            }}
          >
            {project.desc}
          </p>
          <div
            style={{
              display: "flex",
              gap: 8,
              flexWrap: "wrap",
              transform: hovered ? "none" : "translateY(12px)",
              transition:
                "transform .4s cubic-bezier(.2,0,0,1) .15s",
            }}
          >
            {project.tags.map((t) => (
              <span
                key={t}
                style={{
                  padding: "3px 12px",
                  borderRadius: 16,
                  border: "1px solid rgba(255,255,255,0.35)",
                  fontSize: 11,
                  color: "rgba(255,255,255,0.85)",
                  fontWeight: 500,
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Always-visible title */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding:
              project.size === "large" ? "24px 32px" : "16px 20px",
            background:
              "linear-gradient(transparent, rgba(44,24,16,0.7))",
            opacity: hovered ? 0 : 1,
            transition: "opacity .3s",
          }}
        >
          <h3
            style={{
              fontFamily: "var(--serif)",
              color: "#fff",
              fontSize: project.size === "large" ? 28 : 18,
              fontWeight: 400,
            }}
          >
            {project.title}
          </h3>
        </div>
      </div>
    </Reveal>
  );
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("All");

  return (
    <Section id="projects">
      <SectionLabel>Selected Work</SectionLabel>
      <Reveal>
        <h2
          style={{
            fontFamily: "var(--serif)",
            fontSize: "clamp(32px, 4vw, 52px)",
            color: "var(--espresso)",
            fontWeight: 400,
            marginBottom: 12,
            lineHeight: 1.1,
          }}
        >
          What I&apos;ve built
        </h2>
        <p
          style={{
            fontSize: 17,
            color: "var(--cocoa)",
            maxWidth: 480,
            marginBottom: 36,
          }}
        >
          A selection of projects where strategy, design, and code came
          together.
        </p>
      </Reveal>

      {/* Filter bar */}
      <Reveal delay={1}>
        <div
          style={{
            display: "flex",
            gap: 10,
            marginBottom: 40,
            flexWrap: "wrap",
          }}
        >
          {filters.map((f) => (
            <button
              key={f}
              className={`filter-pill ${activeFilter === f ? "active" : ""}`}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </Reveal>

      {/* Bento grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gridAutoRows: "minmax(180px, auto)",
          gap: 16,
        }}
      >
        {projectsData.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}
      </div>

      {/* View all link */}
      <Reveal delay={2} style={{ marginTop: 40, textAlign: "center" }}>
        <a
          href="#"
          data-hover=""
          style={{
            fontFamily: "var(--sans)",
            fontSize: 15,
            fontWeight: 600,
            color: "var(--terracotta)",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            letterSpacing: "0.02em",
          }}
        >
          View All Projects
          <span style={{ fontSize: 18, transition: "transform .3s" }}>
            &rarr;
          </span>
        </a>
      </Reveal>
    </Section>
  );
}
