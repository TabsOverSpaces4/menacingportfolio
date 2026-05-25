"use client";

import { useState } from "react";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const socials = [
  { label: "Li", name: "LinkedIn", href: "https://linkedin.com/in/mansimaini" },
  { label: "\u2709", name: "Email", href: "mailto:mansimaini20@gmail.com" },
  { label: "\u260E", name: "Phone", href: "tel:+918580454749" },
];

export default function ContactSection() {
  const [focused, setFocused] = useState<string | null>(null);

  const labelStyle = (field: string) => ({
    position: "absolute" as const,
    top: focused === field ? -14 : 12,
    left: 0,
    fontSize: focused === field ? 11 : 16,
    color:
      focused === field
        ? "var(--terracotta)"
        : "rgba(245,230,211,0.4)",
    fontWeight: focused === field ? 600 : 400,
    letterSpacing: focused === field ? "0.06em" : "0",
    textTransform: (focused === field ? "uppercase" : "none") as
      | "uppercase"
      | "none",
    transition: "all .3s",
    pointerEvents: "none" as const,
  });

  const fieldBorder = (field: string) => ({
    borderColor:
      focused === field
        ? "var(--terracotta)"
        : "rgba(245,230,211,0.2)",
    color: "var(--cream)",
  });

  return (
    <Section
      id="contact"
      bg="var(--espresso)"
      style={{ padding: "120px 0 80px" }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 72,
          alignItems: "start",
        }}
      >
        {/* Left - headline */}
        <div>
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
              Get in Touch
            </p>
          </Reveal>
          <Reveal delay={1}>
            <h2
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(36px, 4.5vw, 60px)",
                color: "var(--cream)",
                fontWeight: 400,
                lineHeight: 1.1,
                marginBottom: 24,
              }}
            >
              Let&apos;s create something together
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p
              style={{
                fontSize: 17,
                lineHeight: 1.7,
                color: "var(--sand)",
                maxWidth: 400,
                marginBottom: 36,
              }}
            >
              I&apos;m always open to discussing new opportunities in network
              engineering, trading infrastructure, or latency optimization.
            </p>
          </Reveal>
          <Reveal delay={3}>
            <div style={{ display: "flex", gap: 12 }}>
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  className="social-circle"
                  title={s.name}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  style={{
                    borderColor: "var(--sand)",
                    color: "var(--sand)",
                  }}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Right - form */}
        <Reveal delay={2} direction="right">
          <form
            onSubmit={(e) => e.preventDefault()}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 28,
            }}
          >
            {[
              {
                name: "name",
                placeholder: "Your name",
                type: "text",
              },
              {
                name: "email",
                placeholder: "Your email",
                type: "email",
              },
            ].map((f) => (
              <div key={f.name} style={{ position: "relative" }}>
                <label style={labelStyle(f.name)}>
                  {f.placeholder}
                </label>
                <input
                  type={f.type}
                  className="form-field"
                  style={fieldBorder(f.name)}
                  onFocus={() => setFocused(f.name)}
                  onBlur={(e) => {
                    if (!e.target.value) setFocused(null);
                  }}
                />
              </div>
            ))}

            <div style={{ position: "relative" }}>
              <label style={labelStyle("message")}>
                Your message
              </label>
              <textarea
                rows={4}
                className="form-field"
                style={fieldBorder("message")}
                onFocus={() => setFocused("message")}
                onBlur={(e) => {
                  if (!e.target.value) setFocused(null);
                }}
              />
            </div>

            <button
              type="submit"
              className="btn-primary"
              style={{
                alignSelf: "flex-start",
                background: "var(--terracotta)",
                borderColor: "var(--terracotta)",
              }}
            >
              <span>Send Message</span>
              <span style={{ position: "relative", zIndex: 1 }}>
                &rarr;
              </span>
            </button>
          </form>
        </Reveal>
      </div>

      {/* Footer */}
      <div
        style={{
          marginTop: 80,
          paddingTop: 32,
          borderTop: "1px solid rgba(245,230,211,0.12)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <p style={{ fontSize: 13, color: "rgba(245,230,211,0.35)" }}>
          &copy; 2026 Mansi Maini. Crafted with care.
        </p>
        <a
          href="#hero"
          data-hover=""
          style={{
            fontFamily: "var(--serif)",
            fontSize: 16,
            color: "var(--sand)",
            textDecoration: "none",
            opacity: 0.5,
            transition: "opacity .3s",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.opacity = "1")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.opacity = "0.5")
          }
        >
          Back to top &uarr;
        </a>
      </div>
    </Section>
  );
}
