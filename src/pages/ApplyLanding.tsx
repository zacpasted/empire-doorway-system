import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

import Footer from "@/components/Footer";
import AvailabilityIndicator from "@/components/AvailabilityIndicator";
import { initCalendlyInlineWidget, PASTED_CALENDLY_URL } from "@/lib/calendly";
import { useWistiaLoader, getWistiaPlaceholderStyles } from "@/hooks/use-wistia";

import pastedWordmark from "@/assets/pasted-logo-wordmark.png";
import pastedEmblem from "@/assets/pasted-logo-emblem.png";
import logoFigs from "@/assets/logos/figs-white.png";
import logoCocofloss from "@/assets/logos/cocofloss-white.png";
import logoSolventum from "@/assets/logos/solventum-white.png";
import logoMHM from "@/assets/logos/marshall-hanson-method-white.png";
import logoSmileVirtual from "@/assets/logos/smile-virtual-white.png";

/**
 * PASTED — Apply (/apply)
 * An elevated rebuild of the /discover booking lander. Same messaging and proof,
 * with the Calendly booking widget as the centerpiece — cast in the warm-luxury
 * editorial system (brass, bone, night). One outcome: book the discovery call.
 */

/* ---- palette (mirrors index.css tokens) ---- */
const BG = "#0A0906";
const SURFACE = "#0F0D0A";
const BONE = "#F5EDD8";
const GOLD = "#B8924F";
const GOLD_BRIGHT = "#D4AA6A";
const TEXT_MUTED = "rgba(245, 237, 216, 0.52)";
const TEXT_SUBTLE = "rgba(245, 237, 216, 0.30)";
const HAIR = "rgba(245, 237, 216, 0.09)";
const HAIR_GOLD = "rgba(185, 146, 79, 0.24)";

const DISPLAY = "'Playfair Display', 'Cormorant Garamond', Georgia, serif";
const EDITORIAL = "'Cormorant Garamond', Georgia, serif";
const SANS = "'DM Sans', system-ui, -apple-system, sans-serif";
const MONO = "'JetBrains Mono', ui-monospace, monospace";
const EASE = [0.22, 1, 0.36, 1] as const;

const label: React.CSSProperties = {
  fontFamily: MONO,
  fontWeight: 500,
  fontSize: 10,
  letterSpacing: "0.3em",
  textTransform: "uppercase",
  color: GOLD,
};

/* ================= content (verbatim from /discover) ================= */

const STATS = [
  { value: "$100M+", label: "Revenue Generated" },
  { value: "41+", label: "8-Figure Clinics" },
  { value: "97%", label: "Retention Rate" },
  { value: "9.7×", label: "Avg ROI on Ad Spend" },
];

const PARTNERS = [
  "Dr. Jon Marashi", "Dr. Brian Harris", "Dr. Sam Saleh",
  "Dr. Drew Ballard", "Dr. James Heaton", "Dr. Marshall Hanson",
  "Dr. Rhona Eksander", "Dr. Michaela Tozzi", "Dr. Serena Wong",
];

const LOGOS = [
  { src: logoFigs, alt: "FIGS" },
  { src: logoCocofloss, alt: "Cocofloss" },
  { src: logoSolventum, alt: "Solventum" },
  { src: logoMHM, alt: "Marshall Hanson Method" },
  { src: logoSmileVirtual, alt: "Smile Virtual" },
];

const TESTIMONIALS = [
  {
    quote:
      "At this level, brand is not optional. It is fundamental. Zac and Alan understand this better than anyone I've worked with. Their taste, restraint, and execution are elite.",
    name: "Dr. Jon Marashi",
    role: "Celebrity Dentist, Los Angeles",
  },
  {
    quote:
      "Halo did not scale by accident. From a struggling general practice to my dream clinic — surpassing all revenue goals, working less than 9 months per year, 3 days per week. Zac has been my partner for 5 years making it happen.",
    name: "Dr. Drew Ballard",
    role: "Founder, Halo Veneers · Gilbert, AZ",
  },
  {
    quote:
      "This is world-class work in every sense. The strategy is genius-level, the execution is flawless, and there is zero fluff.",
    name: "Dr. Sam Saleh",
    role: "Celebrity Dentist, Los Angeles & London",
  },
];

const CREDIBILITY = [
  { value: "5+ Years", label: "Average Partnership" },
  { value: "0%", label: "Templated Work" },
  { value: "9.7×", label: "Avg. ROI on Ad Spend" },
  { value: "Since 2022", label: "Industry Track Record" },
];

const TESTIMONIAL_VIDEO_IDS = ["5ue7wlj8b6", "af7m87juf2", "wqd6gdwzc8"];

/* ================= small building blocks ================= */

const Reveal = ({
  children,
  delay = 0,
  y = 20,
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  style?: React.CSSProperties;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  return (
    <motion.div
      ref={ref}
      style={style}
      initial={reduce ? false : { opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
};

const RuleDiamond = () => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}>
    <span style={{ width: 40, height: 1, background: GOLD, opacity: 0.24 }} />
    <span style={{ width: 6, height: 6, border: `1px solid ${HAIR_GOLD}`, transform: "rotate(45deg)" }} />
    <span style={{ width: 40, height: 1, background: GOLD, opacity: 0.24 }} />
  </div>
);

/* ================= video proof ================= */

const VideoProofBlock = () => {
  const blockRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.1, rootMargin: "200px" },
    );
    if (blockRef.current) obs.observe(blockRef.current);
    return () => obs.disconnect();
  }, []);

  useWistiaLoader(TESTIMONIAL_VIDEO_IDS, { loadOnMount: visible });

  return (
    <div ref={blockRef}>
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <p style={{ ...label, marginBottom: 10 }}>Hear It Directly</p>
        <p style={{ fontFamily: EDITORIAL, fontStyle: "italic", fontSize: 18, color: TEXT_MUTED }}>
          Unscripted. From dentists who've been through it.
        </p>
      </div>
      {visible && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 14,
          }}
        >
          {TESTIMONIAL_VIDEO_IDS.map((id) => (
            <div key={id} style={{ overflow: "hidden", border: `1px solid ${HAIR}`, background: SURFACE }}>
              <style>{getWistiaPlaceholderStyles(id, "177.78%")}</style>
              {/* @ts-ignore custom element */}
              <wistia-player media-id={id} aspect="0.5625" autoplay="false" end-video-behavior="default"></wistia-player>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ================= page ================= */

const ApplyLanding = () => {
  const calendlyRef = useRef<HTMLDivElement>(null);
  const [widgetReady, setWidgetReady] = useState(false);
  const [exitPulse, setExitPulse] = useState(false);
  const exitFired = useRef(false);

  useEffect(() => {
    document.title = "Book a Discovery Call — PASTED";
  }, []);

  /* Calendly embed */
  useEffect(() => {
    let cancelled = false;
    const setup = async () => {
      const container = calendlyRef.current;
      if (!container) return;
      try {
        await initCalendlyInlineWidget({
          container,
          url: PASTED_CALENDLY_URL,
          onReady: () => !cancelled && setWidgetReady(true),
        });
      } catch {
        if (!cancelled) setWidgetReady(true);
      }
    };
    setup();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const handler = (e: MessageEvent) => {
      let data = e.data;
      if (typeof data === "string") {
        try {
          data = JSON.parse(data);
        } catch {
          return;
        }
      }
      if (data && typeof data === "object" && (data as { event?: string }).event === "calendly.event_type_viewed") {
        setWidgetReady(true);
      }
    };
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, []);

  /* Exit intent → pulse the sticky mobile CTA */
  const triggerExitPulse = useCallback(() => {
    if (exitFired.current) return;
    exitFired.current = true;
    setExitPulse(true);
    setTimeout(() => setExitPulse(false), 2400);
  }, []);

  useEffect(() => {
    const onMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) triggerExitPulse();
    };
    const onVisibility = () => {
      if (document.visibilityState === "hidden") triggerExitPulse();
    };
    let lastY = window.scrollY;
    let rapidUp = 0;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < lastY && lastY - y > 60) {
        rapidUp++;
        if (rapidUp >= 2 && y < 100) triggerExitPulse();
      } else {
        rapidUp = 0;
      }
      lastY = y;
    };
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("scroll", onScroll);
    };
  }, [triggerExitPulse]);

  const scrollToEmbed = () =>
    document.getElementById("calendly-embed")?.scrollIntoView({ behavior: "smooth", block: "center" });

  return (
    <div style={{ background: BG, color: BONE, fontFamily: SANS, overflowX: "hidden", position: "relative" }}>
      {/* ambient gold glow behind the fold */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 900,
          pointerEvents: "none",
          background: "radial-gradient(ellipse 70% 60% at 50% 8%, rgba(185,146,79,0.10), transparent 70%)",
        }}
      />

      <main style={{ position: "relative", padding: "clamp(24px, 5vw, 72px) 20px 96px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          {/* wordmark + eyebrow */}
          <motion.div
            style={{ textAlign: "center", marginBottom: 22 }}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <a href="/" style={{ display: "inline-block" }}>
              <img
                src={pastedWordmark}
                alt="PASTED"
                style={{ height: 20, opacity: 0.78, margin: "0 auto 12px", display: "block" }}
              />
            </a>
            <p style={{ ...label, color: GOLD_BRIGHT }}>The Global Standard in Dental Brand Growth</p>
          </motion.div>

          {/* H1 */}
          <motion.h1
            style={{
              fontFamily: DISPLAY,
              fontWeight: 500,
              fontSize: "clamp(34px, 6vw, 58px)",
              lineHeight: 1.04,
              letterSpacing: "-0.02em",
              textAlign: "center",
              margin: "0 0 18px",
            }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
          >
            Your practice deserves a partner.
            <br />
            <span style={{ fontFamily: EDITORIAL, fontStyle: "italic", fontWeight: 400, color: GOLD_BRIGHT }}>
              Not a vendor.
            </span>
          </motion.h1>

          {/* inline proof */}
          <motion.p
            style={{
              textAlign: "center",
              fontFamily: EDITORIAL,
              fontStyle: "italic",
              fontSize: 17,
              color: "rgba(245,237,216,0.66)",
              margin: "0 0 22px",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
          >
            &ldquo;The only answer.&rdquo; — Dr. Brian Harris, Smile Virtual
          </motion.p>

          {/* metrics bar */}
          <motion.div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px 20px",
              marginBottom: 22,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
          >
            {STATS.map((s, i) => (
              <span
                key={s.label}
                style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 11.5, color: TEXT_MUTED }}
              >
                <span style={{ fontFamily: DISPLAY, fontWeight: 600, color: GOLD_BRIGHT, fontSize: 14 }}>
                  {s.value}
                </span>
                <span style={{ textTransform: "uppercase", letterSpacing: "0.08em" }}>{s.label}</span>
                {i < STATS.length - 1 && (
                  <span style={{ color: HAIR_GOLD, marginLeft: 8 }} className="pst-dot">
                    ·
                  </span>
                )}
              </span>
            ))}
          </motion.div>

          {/* availability + expectations */}
          <motion.div
            style={{ marginBottom: 28 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.24, ease: EASE }}
          >
            <AvailabilityIndicator variant="inline" delay={0.24} className="mb-3" />
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "center",
                gap: "6px 18px",
                fontSize: 11,
                color: TEXT_SUBTLE,
                marginTop: 12,
              }}
            >
              {["45-min strategy call", "No obligation", "With Zac or Dr. Clarke"].map((t) => (
                <span key={t} style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
                  <span style={{ width: 4, height: 4, borderRadius: 999, background: GOLD, opacity: 0.6 }} />
                  {t}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Calendly embed — the centerpiece */}
          <motion.div
            id="calendly-embed"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                marginBottom: 14,
              }}
            >
              <span style={{ width: 24, height: 1, background: GOLD, opacity: 0.5 }} />
              <span style={label}>Select a Time</span>
              <span style={{ width: 24, height: 1, background: GOLD, opacity: 0.5 }} />
            </div>
            <div
              style={{
                position: "relative",
                minHeight: 550,
                background: "#0C0A08",
                border: `1px solid ${HAIR_GOLD}`,
                overflow: "hidden",
                boxShadow: "0 30px 80px rgba(0,0,0,0.5), 0 0 60px rgba(185,146,79,0.05)",
              }}
            >
              {!widgetReady && (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      border: `2px solid ${HAIR_GOLD}`,
                      borderTopColor: GOLD,
                      borderRadius: 999,
                      animation: "pst-spin 0.9s linear infinite",
                    }}
                  />
                </div>
              )}
              <div
                ref={calendlyRef}
                style={{
                  minWidth: 320,
                  height: 700,
                  opacity: widgetReady ? 1 : 0,
                  transform: widgetReady ? "translateY(0)" : "translateY(6px)",
                  transition: "opacity 700ms cubic-bezier(0.22,1,0.36,1), transform 700ms cubic-bezier(0.22,1,0.36,1)",
                }}
              />
            </div>
          </motion.div>

          {/* system statement */}
          <Reveal delay={0.05} style={{ marginTop: 44 }}>
            <p
              style={{
                textAlign: "center",
                fontFamily: SANS,
                fontSize: 16,
                lineHeight: 1.7,
                color: TEXT_MUTED,
                maxWidth: 560,
                margin: "0 auto",
              }}
            >
              PASTED is the in-house growth system behind 41+ eight-figure aesthetic practices. We
              don't outsource. We don't template. We build from the inside out — one practice at a
              time.
            </p>
          </Reveal>

          {/* Brian Harris quote */}
          <Reveal delay={0.05} style={{ marginTop: 40 }}>
            <blockquote
              style={{
                margin: 0,
                padding: "22px 24px",
                background: "rgba(255,255,255,0.03)",
                borderLeft: `3px solid ${GOLD}`,
              }}
            >
              <p style={{ fontFamily: EDITORIAL, fontStyle: "italic", fontSize: 20, lineHeight: 1.5, color: "rgba(245,237,216,0.82)", margin: 0 }}>
                &ldquo;If a doctor asks who they should trust with their brand, practice growth,
                systems, demand… all of the questions every provider has —{" "}
                <span style={{ color: GOLD_BRIGHT, fontStyle: "normal", fontFamily: SANS, fontWeight: 500 }}>
                  Pasted is the only answer.
                </span>
                &rdquo;
              </p>
              <cite style={{ ...label, display: "block", marginTop: 14, color: TEXT_MUTED, fontStyle: "normal" }}>
                — Dr. Brian Harris · Smile Virtual &amp; Smile Sculpt
              </cite>
            </blockquote>
          </Reveal>
        </div>

        {/* ---- authority proof ---- */}
        <div style={{ maxWidth: 900, margin: "clamp(64px, 10vw, 104px) auto 0", display: "flex", flexDirection: "column", gap: "clamp(56px, 8vw, 88px)" }}>
          {/* trusted by */}
          <Reveal>
            <p style={{ ...label, textAlign: "center", marginBottom: 22 }}>Trusted By</p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "10px 24px",
                maxWidth: 640,
                margin: "0 auto",
              }}
            >
              {PARTNERS.map((name) => (
                <span key={name} style={{ fontFamily: EDITORIAL, fontSize: 18, color: "rgba(245,237,216,0.72)", whiteSpace: "nowrap" }}>
                  {name}
                </span>
              ))}
            </div>
            <p style={{ textAlign: "center", ...label, fontSize: 9, color: TEXT_SUBTLE, marginTop: 18, letterSpacing: "0.22em" }}>
              &amp; 30+ elite aesthetic practices worldwide
            </p>
          </Reveal>

          {/* logo ticker */}
          <Reveal>
            <div style={{ overflow: "hidden", position: "relative", padding: "8px 0" }}>
              <style>{`
                @keyframes pst-logo-marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
                .pst-logo-track { animation: pst-logo-marquee 22s linear infinite; }
                .pst-logo-track:hover { animation-play-state: paused; }
              `}</style>
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 48, zIndex: 2, pointerEvents: "none", background: `linear-gradient(90deg, ${BG}, transparent)` }} />
              <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 48, zIndex: 2, pointerEvents: "none", background: `linear-gradient(270deg, ${BG}, transparent)` }} />
              <div className="pst-logo-track" style={{ display: "flex", alignItems: "center", width: "max-content" }}>
                {[0, 1].map((set) => (
                  <div key={set} style={{ display: "flex", alignItems: "center" }}>
                    {LOGOS.map((logo, i) => (
                      <div key={i} style={{ flexShrink: 0, margin: "0 36px", display: "flex", alignItems: "center" }}>
                        <img
                          src={logo.src}
                          alt={logo.alt}
                          style={{ height: 20, width: "auto", maxWidth: 100, objectFit: "contain", opacity: 0.45 }}
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <RuleDiamond />

          {/* testimonial stack */}
          <div style={{ display: "flex", flexDirection: "column", gap: 28, maxWidth: 680, margin: "0 auto", width: "100%" }}>
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.06}>
                <blockquote style={{ margin: 0, borderLeft: `2px solid ${HAIR_GOLD}`, paddingLeft: 22 }}>
                  <p style={{ fontFamily: EDITORIAL, fontStyle: "italic", fontSize: 19, lineHeight: 1.5, color: "rgba(245,237,216,0.82)", margin: "0 0 10px" }}>
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <cite style={{ ...label, color: TEXT_MUTED, fontStyle: "normal", letterSpacing: "0.16em" }}>
                    — {t.name} · {t.role}
                  </cite>
                </blockquote>
              </Reveal>
            ))}
          </div>

          <RuleDiamond />

          {/* credibility metrics */}
          <Reveal>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: 14,
                maxWidth: 520,
                margin: "0 auto",
              }}
            >
              {CREDIBILITY.map((s) => (
                <div key={s.label} style={{ textAlign: "center", padding: "22px 14px", border: `1px solid ${HAIR}`, background: "rgba(255,255,255,0.02)" }}>
                  <p style={{ fontFamily: DISPLAY, fontWeight: 500, fontSize: 24, color: GOLD_BRIGHT, margin: "0 0 6px" }}>{s.value}</p>
                  <p style={{ ...label, fontSize: 9, color: TEXT_MUTED, letterSpacing: "0.2em" }}>{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* reassurance */}
          <Reveal style={{ textAlign: "center" }}>
            <p style={{ fontFamily: DISPLAY, fontStyle: "italic", fontWeight: 400, fontSize: "clamp(22px, 3vw, 28px)", color: BONE, margin: "0 0 12px" }}>
              Retention this high doesn't happen without real results.
            </p>
            <p style={{ fontFamily: SANS, fontSize: 14, lineHeight: 1.65, color: TEXT_MUTED, maxWidth: 440, margin: "0 auto" }}>
              97% partner retention since 2022 — in an industry where most agencies churn 62%+ of
              clients monthly.
            </p>
          </Reveal>

          {/* video proof */}
          <Reveal>
            <VideoProofBlock />
          </Reveal>

          {/* more proof */}
          <Reveal style={{ textAlign: "center" }}>
            <a
              href="https://pasted.studio"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block",
                ...label,
                color: GOLD,
                padding: "15px 34px",
                border: `1px solid ${HAIR_GOLD}`,
                transition: "border-color 260ms ease, box-shadow 260ms ease, transform 200ms ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = GOLD;
                e.currentTarget.style.boxShadow = "0 0 24px rgba(185,146,79,0.15)";
                e.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = HAIR_GOLD;
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.transform = "none";
              }}
            >
              More Proof →
            </a>
            <p style={{ ...label, fontSize: 9, color: TEXT_SUBTLE, marginTop: 14, letterSpacing: "0.16em" }}>
              Full case studies, creative work &amp; partner results at pasted.studio
            </p>
          </Reveal>

          {/* final CTA */}
          <Reveal style={{ textAlign: "center" }}>
            <div style={{ marginBottom: 24 }}>
              <RuleDiamond />
            </div>
            <p style={{ fontFamily: DISPLAY, fontStyle: "italic", fontWeight: 400, fontSize: "clamp(24px, 3.4vw, 32px)", color: BONE, margin: "0 0 12px" }}>
              Ready to build something exceptional?
            </p>
            <p style={{ fontFamily: SANS, fontSize: 14, color: TEXT_MUTED, maxWidth: 380, margin: "0 auto 28px" }}>
              One call. No pressure. Just clarity on what's possible.
            </p>
            <button
              onClick={scrollToEmbed}
              style={{
                fontFamily: SANS,
                fontWeight: 600,
                fontSize: 12,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                background: GOLD,
                color: BG,
                padding: "18px 42px",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 0 40px rgba(185,146,79,0.2)",
                transition: "background 260ms ease, box-shadow 260ms ease, transform 200ms ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = GOLD_BRIGHT;
                e.currentTarget.style.boxShadow = "0 0 56px rgba(185,146,79,0.35)";
                e.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = GOLD;
                e.currentTarget.style.boxShadow = "0 0 40px rgba(185,146,79,0.2)";
                e.currentTarget.style.transform = "none";
              }}
            >
              Book Discovery Call →
            </button>
            <p style={{ ...label, fontSize: 9, color: TEXT_SUBTLE, marginTop: 16, letterSpacing: "0.18em" }}>
              30 clinics per year · Reviewed within 48 hours
            </p>
          </Reveal>
        </div>
      </main>

      <Footer />

      {/* sticky mobile CTA with exit-intent pulse */}
      <div
        className="pst-mobile-cta"
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 60,
          background: "rgba(10,9,6,0.95)",
          backdropFilter: "blur(12px)",
          borderTop: `1px solid ${HAIR_GOLD}`,
          padding: "12px 16px calc(12px + env(safe-area-inset-bottom))",
        }}
      >
        <button
          onClick={scrollToEmbed}
          style={{
            width: "100%",
            fontFamily: SANS,
            fontWeight: 600,
            fontSize: 12,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            padding: "15px 0",
            border: "none",
            cursor: "pointer",
            color: BG,
            background: exitPulse ? GOLD_BRIGHT : GOLD,
            transform: exitPulse ? "scale(1.02)" : "scale(1)",
            boxShadow: exitPulse
              ? "0 0 32px rgba(185,146,79,0.5), 0 -4px 24px rgba(185,146,79,0.35)"
              : "0 -4px 24px rgba(185,146,79,0.25)",
            transition: "all 300ms ease",
          }}
        >
          {exitPulse ? "Wait — Your Slot Is Still Open →" : "Book Your Discovery Call →"}
        </button>
        <p style={{ textAlign: "center", fontSize: 9, color: TEXT_SUBTLE, marginTop: 6, letterSpacing: "0.04em" }}>
          45 min · No obligation · Reviewed within 48 hrs
        </p>
      </div>

      <style>{`
        @keyframes pst-spin { to { transform: rotate(360deg); } }
        .pst-mobile-cta { display: block; }
        @media (min-width: 768px) { .pst-mobile-cta { display: none; } }
        @media (max-width: 520px) { .pst-dot { display: none; } }
      `}</style>
    </div>
  );
};

export default ApplyLanding;
