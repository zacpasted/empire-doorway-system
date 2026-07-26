import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";

import heroOperatory from "@/assets/pasted/hero-operatory.jpg";
import worldStudio from "@/assets/pasted/world-studio.jpg";
import worldPartnership from "@/assets/pasted/world-partnership.jpg";
import worldLibrary from "@/assets/pasted/world-library.jpg";
import studioCase01 from "@/assets/pasted/studio-case-01.jpg";
import studioCase02 from "@/assets/pasted/studio-case-02.jpg";
import studioCase03 from "@/assets/pasted/studio-case-03.jpg";
import pastedWordmark from "@/assets/pasted-logo-wordmark.png";
import pastedEmblem from "@/assets/pasted-logo-emblem.png";

/**
 * PASTED — Apply
 * A selective partnership application page. Modeled on pasted.studio messaging:
 * "Where dentistry becomes iconic." Warm-luxury editorial system —
 * brass, bone, and night. One CTA: request consideration.
 */

const CALENDLY_URL =
  "https://calendly.com/getpasted/pasted-partner-discovery?hide_event_type_details=1&hide_gdpr_banner=1&background_color=0a0906&text_color=f5edd8&primary_color=b8924f";

/* ---- palette (mirrors index.css design tokens) ---- */
const BG = "#0A0906";
const SURFACE = "#0F0D0A";
const SURFACE_2 = "#141210";
const BONE = "#F5EDD8";
const GOLD = "#B8924F";
const GOLD_BRIGHT = "#D4AA6A";
const TEXT_MUTED = "rgba(245, 237, 216, 0.52)";
const TEXT_SUBTLE = "rgba(245, 237, 216, 0.28)";
const HAIR = "rgba(245, 237, 216, 0.09)";
const HAIR_GOLD = "rgba(185, 146, 79, 0.22)";

const DISPLAY = "'Playfair Display', 'Cormorant Garamond', Georgia, serif";
const EDITORIAL = "'Cormorant Garamond', Georgia, serif";
const SANS = "'DM Sans', system-ui, -apple-system, sans-serif";
const MONO = "'JetBrains Mono', ui-monospace, monospace";
const EASE = [0.16, 1, 0.3, 1] as const;

/* ---- shared type tokens ---- */
const label: React.CSSProperties = {
  fontFamily: MONO,
  fontWeight: 500,
  fontSize: 10,
  letterSpacing: "0.32em",
  textTransform: "uppercase",
  color: GOLD,
};

/* ================= small building blocks ================= */

const Reveal = ({
  children,
  delay = 0,
  y = 24,
  className,
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  style?: React.CSSProperties;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      initial={reduce ? false : { opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
};

const Eyebrow = ({ children, center }: { children: React.ReactNode; center?: boolean }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 14,
      justifyContent: center ? "center" : "flex-start",
      marginBottom: 22,
    }}
  >
    <span style={{ width: 28, height: 1, background: GOLD, opacity: 0.6 }} />
    <span style={label}>{children}</span>
    {center && <span style={{ width: 28, height: 1, background: GOLD, opacity: 0.6 }} />}
  </div>
);

const GoldButton = ({
  children,
  onClick,
  full,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  full?: boolean;
}) => (
  <button
    onClick={onClick}
    style={{
      width: full ? "100%" : undefined,
      height: 58,
      padding: "0 40px",
      background: GOLD,
      color: BG,
      border: "none",
      cursor: "pointer",
      fontFamily: SANS,
      fontWeight: 600,
      fontSize: 12,
      letterSpacing: "0.22em",
      textTransform: "uppercase",
      transition: "background 260ms ease, transform 160ms ease, box-shadow 260ms ease",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.background = GOLD_BRIGHT;
      e.currentTarget.style.boxShadow = "0 14px 40px rgba(185,146,79,0.28)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.background = GOLD;
      e.currentTarget.style.boxShadow = "none";
    }}
    onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.985)")}
    onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
  >
    {children}
  </button>
);

/* ================= page ================= */

const ApplyLanding = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroImgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const heroFade = useTransform(scrollYProgress, [0, 0.9], [1, 0]);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.title = "Apply — PASTED · Where Dentistry Becomes Iconic";
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const book = () => window.open(CALENDLY_URL, "_blank", "noopener,noreferrer");
  const toForm = () =>
    document.getElementById("request")?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div style={{ background: BG, color: BONE, fontFamily: SANS, overflowX: "hidden" }}>
      {/* ---------- fixed nav ---------- */}
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          transition: "background 400ms ease, border-color 400ms ease, backdrop-filter 400ms ease",
          background: scrolled ? "rgba(10,9,6,0.82)" : "transparent",
          backdropFilter: scrolled ? "blur(14px)" : "none",
          borderBottom: `1px solid ${scrolled ? HAIR : "transparent"}`,
        }}
      >
        <div
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            padding: "18px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <img src={pastedWordmark} alt="PASTED" style={{ height: 20, opacity: 0.95 }} />
            <span className="pst-nav-tag" style={{ width: 1, height: 16, background: HAIR_GOLD }} />
            <span
              className="pst-nav-tag"
              style={{ ...label, fontSize: 9, color: TEXT_MUTED, letterSpacing: "0.3em" }}
            >
              Where Dentistry Becomes Iconic
            </span>
          </div>
          <button
            onClick={toForm}
            style={{
              ...label,
              background: "transparent",
              border: `1px solid ${HAIR_GOLD}`,
              color: BONE,
              padding: "11px 20px",
              cursor: "pointer",
              transition: "border-color 240ms ease, color 240ms ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = GOLD)}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = HAIR_GOLD)}
          >
            Request Consideration
          </button>
        </div>
      </header>

      {/* ---------- hero ---------- */}
      <section
        ref={heroRef}
        style={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
        }}
      >
        <motion.div style={{ position: "absolute", inset: 0, y: heroImgY }}>
          <img
            src={heroOperatory}
            alt=""
            style={{ width: "100%", height: "118%", objectFit: "cover", opacity: 0.34 }}
          />
        </motion.div>
        {/* gradient scrims */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(10,9,6,0.72) 0%, rgba(10,9,6,0.5) 40%, rgba(10,9,6,0.88) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(ellipse 70% 60% at 50% 42%, rgba(185,146,79,0.12), transparent 70%)",
          }}
        />

        <motion.div
          style={{
            position: "relative",
            zIndex: 2,
            maxWidth: 1000,
            margin: "0 auto",
            padding: "140px 28px 90px",
            textAlign: "center",
            opacity: heroFade,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE }}
          >
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 30 }}>
              <img src={pastedEmblem} alt="PASTED emblem" style={{ height: 44, opacity: 0.9 }} />
            </div>
            <Eyebrow center>By Application · 30 Practices a Year</Eyebrow>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.05, ease: EASE, delay: 0.12 }}
            style={{
              fontFamily: DISPLAY,
              fontWeight: 500,
              fontSize: "clamp(40px, 7.2vw, 84px)",
              lineHeight: 1.02,
              letterSpacing: "-0.02em",
              margin: "0 auto",
              maxWidth: 15 + "ch",
            }}
          >
            The practice you want.
            <br />
            <span style={{ fontFamily: EDITORIAL, fontStyle: "italic", fontWeight: 400, color: GOLD_BRIGHT }}>
              Built by the team behind
            </span>
            <br />
            the best dentists in the world.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.28 }}
            style={{
              fontFamily: EDITORIAL,
              fontStyle: "italic",
              fontSize: "clamp(18px, 2.4vw, 23px)",
              lineHeight: 1.5,
              color: TEXT_MUTED,
              maxWidth: 560,
              margin: "30px auto 0",
            }}
          >
            Brand. Content. Ads. Systems. One team that builds your authority and
            engineers the demand — while you stay in the chair.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.42 }}
            style={{
              display: "flex",
              gap: 16,
              justifyContent: "center",
              flexWrap: "wrap",
              marginTop: 44,
            }}
          >
            <GoldButton onClick={book}>Book Discovery Call</GoldButton>
            <button
              onClick={toForm}
              style={{
                height: 58,
                padding: "0 34px",
                background: "transparent",
                border: `1px solid ${HAIR_GOLD}`,
                color: BONE,
                cursor: "pointer",
                fontFamily: SANS,
                fontWeight: 500,
                fontSize: 12,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                transition: "border-color 240ms ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = GOLD)}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = HAIR_GOLD)}
            >
              See the Partnership
            </button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: EASE, delay: 0.6 }}
            style={{ ...label, color: TEXT_SUBTLE, marginTop: 22, letterSpacing: "0.28em" }}
          >
            $100M+ generated · 41+ clinics at 8 figures · 30 open annually
          </motion.p>
        </motion.div>

        {/* scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 1 }}
          style={{ position: "absolute", bottom: 30, left: "50%", transform: "translateX(-50%)", zIndex: 2 }}
        >
          <motion.div
            animate={{ y: [0, 7, 0], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            style={{ width: 1, height: 44, background: `linear-gradient(${GOLD}, transparent)` }}
          />
        </motion.div>
      </section>

      {/* ---------- proof strip ---------- */}
      <section style={{ borderTop: `1px solid ${HAIR}`, borderBottom: `1px solid ${HAIR}`, background: SURFACE }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "26px 28px" }}>
          <p style={{ ...label, color: TEXT_SUBTLE, textAlign: "center", marginBottom: 18, letterSpacing: "0.3em" }}>
            Trusted by aesthetic dentistry's top practices
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              alignItems: "center",
              gap: "clamp(24px, 5vw, 64px)",
            }}
          >
            {["Marshall Hanson Method", "Smile Virtual", "Cocofloss", "FIGS", "Solventum"].map((n) => (
              <span
                key={n}
                style={{
                  fontFamily: EDITORIAL,
                  fontSize: 19,
                  letterSpacing: "0.04em",
                  color: "rgba(245,237,216,0.42)",
                  whiteSpace: "nowrap",
                }}
              >
                {n}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- the gap ---------- */}
      <Section>
        <div style={{ maxWidth: 820, margin: "0 auto", textAlign: "center" }}>
          <Reveal>
            <Eyebrow center>The Gap</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 style={h2Style}>
              You mastered the clinical.
              <br />
              <span style={italicGold}>Everything outside the chair was left to chance.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p style={{ ...bodyStyle, maxWidth: 640, margin: "26px auto 0" }}>
              You have a system for every procedure — veneers, composites, implants — refined over
              years. But the brand, the content, the ads, the patient journey? Fragmented vendors,
              random posting, and wasted spend. You're the best in the room, and the market can't
              tell. PASTED is that same discipline, engineered for growth. One team. One system.
              Running while you operate.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* ---------- the engines ---------- */}
      <Section dark>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <Reveal>
            <Eyebrow>The System · Three Engines</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 style={{ ...h2Style, maxWidth: 780 }}>
              Everything outside the chair.{" "}
              <span style={italicGold}>Handled — in-house, end to end.</span>
            </h2>
          </Reveal>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 1,
              marginTop: 56,
              background: HAIR,
              border: `1px solid ${HAIR}`,
            }}
          >
            {ENGINES.map((e, i) => (
              <Reveal key={e.title} delay={i * 0.08} y={30}>
                <EngineCard {...e} />
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* ---------- stats band ---------- */}
      <section style={{ position: "relative", overflow: "hidden", borderTop: `1px solid ${HAIR}` }}>
        <img
          src={worldPartnership}
          alt=""
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.16 }}
        />
        <div style={{ position: "absolute", inset: 0, background: "rgba(10,9,6,0.7)" }} />
        <div
          style={{
            position: "relative",
            maxWidth: 1180,
            margin: "0 auto",
            padding: "clamp(64px, 9vw, 104px) 28px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: 40,
          }}
        >
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontFamily: DISPLAY,
                    fontWeight: 500,
                    fontSize: "clamp(44px, 6vw, 68px)",
                    color: GOLD_BRIGHT,
                    lineHeight: 1,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {s.value}
                </div>
                <div style={{ ...label, color: TEXT_MUTED, marginTop: 16, letterSpacing: "0.24em" }}>
                  {s.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- the path (4 steps) ---------- */}
      <Section>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <Reveal>
            <Eyebrow center>The Path</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 style={{ ...h2Style, textAlign: "center" }}>
              From first call to <span style={italicGold}>category leader.</span>
            </h2>
          </Reveal>

          <div style={{ maxWidth: 860, margin: "56px auto 0" }}>
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "auto 1fr",
                    gap: "clamp(20px, 4vw, 40px)",
                    alignItems: "start",
                    padding: "34px 0",
                    borderTop: `1px solid ${HAIR}`,
                    ...(i === STEPS.length - 1 ? { borderBottom: `1px solid ${HAIR}` } : {}),
                  }}
                >
                  <div
                    style={{
                      fontFamily: MONO,
                      fontSize: 12,
                      letterSpacing: "0.2em",
                      color: GOLD,
                      paddingTop: 6,
                    }}
                  >
                    0{i + 1}
                  </div>
                  <div>
                    <h3
                      style={{
                        fontFamily: DISPLAY,
                        fontStyle: "italic",
                        fontWeight: 400,
                        fontSize: "clamp(22px, 3vw, 30px)",
                        color: BONE,
                        marginBottom: 12,
                      }}
                    >
                      {s.title}
                    </h3>
                    <p style={{ ...bodyStyle, maxWidth: 560 }}>{s.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* ---------- the filter (who it's for / not for) ---------- */}
      <Section dark>
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <Reveal>
            <Eyebrow center>The Filter</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 style={h2Style}>
              PASTED is not for everyone.
              <br />
              <span style={italicGold}>By design.</span>
            </h2>
          </Reveal>
          <div style={{ marginTop: 44, display: "flex", flexDirection: "column", gap: 14 }}>
            {NOT_FOR.map((line, i) => (
              <Reveal key={line} delay={i * 0.05}>
                <p
                  style={{
                    fontFamily: EDITORIAL,
                    fontSize: "clamp(19px, 2.6vw, 26px)",
                    color: "rgba(245,237,216,0.72)",
                    lineHeight: 1.35,
                  }}
                >
                  {line}
                </p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <div style={{ width: 40, height: 1, background: GOLD, opacity: 0.6, margin: "40px auto" }} />
            <p style={{ ...bodyStyle, maxWidth: 620, margin: "0 auto", color: BONE }}>
              It's for the clinician who is already excellent — and wants the market to finally
              see it. If that's you, the next step is a conversation, not a contract.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* ---------- testimonial ---------- */}
      <section style={{ position: "relative", overflow: "hidden" }}>
        <img
          src={worldStudio}
          alt=""
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.2 }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(10,9,6,0.9), rgba(10,9,6,0.78))",
          }}
        />
        <div style={{ position: "relative", maxWidth: 860, margin: "0 auto", padding: "clamp(80px, 11vw, 132px) 28px", textAlign: "center" }}>
          <Reveal>
            <div style={{ fontFamily: DISPLAY, fontSize: 60, color: GOLD, lineHeight: 0.5, marginBottom: 10 }}>
              &ldquo;
            </div>
            <blockquote
              style={{
                fontFamily: EDITORIAL,
                fontStyle: "italic",
                fontSize: "clamp(24px, 3.6vw, 38px)",
                lineHeight: 1.32,
                letterSpacing: "-0.01em",
                color: BONE,
                margin: 0,
              }}
            >
              If a doctor asks who they should trust with their brand, growth, systems,
              demand — all of the questions every provider has — PASTED is the only answer.
            </blockquote>
            <div style={{ marginTop: 32 }}>
              <div style={{ ...label, color: GOLD_BRIGHT }}>Dr. Marshall Hanson</div>
              <div style={{ ...label, color: TEXT_SUBTLE, marginTop: 6, letterSpacing: "0.24em" }}>
                Marshall Hanson Method
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- the promise ---------- */}
      <Section>
        <div style={{ maxWidth: 780, margin: "0 auto", textAlign: "center" }}>
          <Reveal>
            <Eyebrow center>The Promise</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <p style={promiseLine}>We don't promise fame.</p>
              <p style={promiseLine}>We don't promise shortcuts.</p>
              <p style={promiseLine}>We don't promise overnight success.</p>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <p
              style={{
                fontFamily: DISPLAY,
                fontStyle: "italic",
                fontWeight: 400,
                fontSize: "clamp(24px, 3.4vw, 36px)",
                lineHeight: 1.3,
                color: BONE,
                marginTop: 34,
              }}
            >
              We promise the recognition that comes{" "}
              <span style={{ color: GOLD_BRIGHT }}>after doing everything right</span> — engineered,
              not left to chance.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* ---------- founder ---------- */}
      <Section dark>
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "minmax(0,1fr)",
            gap: "clamp(32px, 6vw, 72px)",
            alignItems: "center",
          }}
          className="pst-founder-grid"
        >
          <Reveal>
            <div style={{ position: "relative", aspectRatio: "4 / 5", overflow: "hidden", border: `1px solid ${HAIR_GOLD}` }}>
              <img src={worldLibrary} alt="Inside the PASTED studio" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 55%, rgba(10,9,6,0.6))" }} />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <Eyebrow>The Studio</Eyebrow>
            <h2 style={{ ...h2Style, fontSize: "clamp(30px, 4.6vw, 46px)" }}>
              A boutique studio at the intersection of{" "}
              <span style={italicGold}>medical trust and creative vision.</span>
            </h2>
            <p style={{ ...bodyStyle, marginTop: 22 }}>
              PASTED was founded by Zac Orender, who previously built the Cosmetic Social Club —
              generating millions in high-value cosmetic cases alongside leading clinicians. PASTED
              brings that creative instinct and commercial sharpness to a select group of ambitious
              dentists each year: press-worthy brand, a calendar of content, and undeniable patient
              demand, from the same team behind the most recognized names in aesthetic dentistry.
            </p>
            <div style={{ marginTop: 26, ...label, color: TEXT_MUTED, letterSpacing: "0.24em" }}>
              Zac Orender · Founder
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ---------- case imagery strip ---------- */}
      <section style={{ borderTop: `1px solid ${HAIR}` }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1, background: HAIR }}>
          {[studioCase01, studioCase02, studioCase03].map((src, i) => (
            <div key={i} style={{ position: "relative", aspectRatio: "1 / 1", overflow: "hidden", background: SURFACE }}>
              <img
                src={src}
                alt=""
                style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.82, transition: "transform 700ms ease, opacity 400ms ease" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.05)";
                  e.currentTarget.style.opacity = "1";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.opacity = "0.82";
                }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* ---------- final CTA / request consideration ---------- */}
      <section id="request" style={{ position: "relative", background: SURFACE_2, borderTop: `1px solid ${HAIR_GOLD}` }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(ellipse 60% 80% at 50% 0%, rgba(185,146,79,0.14), transparent 70%)",
          }}
        />
        <div style={{ position: "relative", maxWidth: 780, margin: "0 auto", padding: "clamp(88px, 12vw, 148px) 28px", textAlign: "center" }}>
          <Reveal>
            <Eyebrow center>Apply · 30 Practices a Year</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 style={{ ...h2Style, fontSize: "clamp(36px, 6vw, 62px)" }}>
              This isn't a purchase.
              <br />
              <span style={italicGold}>It's a request for consideration.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p style={{ ...bodyStyle, maxWidth: 560, margin: "26px auto 40px" }}>
              We partner with thirty practices a year — no more. If you believe your work deserves
              to be seen the way you see it, book a discovery call. We'll tell you honestly whether
              we're the right team to build it.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <GoldButton onClick={book}>Book Discovery Call</GoldButton>
            </div>
            <p style={{ ...label, color: TEXT_SUBTLE, marginTop: 22, letterSpacing: "0.26em" }}>
              A conversation, not a commitment · 30 minutes
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------- footer ---------- */}
      <footer style={{ borderTop: `1px solid ${HAIR}`, background: BG }}>
        <div
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            padding: "40px 28px",
            display: "flex",
            flexWrap: "wrap",
            gap: 20,
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <img src={pastedWordmark} alt="PASTED" style={{ height: 18, opacity: 0.85 }} />
            <span style={{ ...label, fontSize: 9, color: TEXT_SUBTLE }}>
              Where Dentistry Becomes Iconic
            </span>
          </div>
          <div style={{ ...label, fontSize: 9, color: TEXT_SUBTLE, letterSpacing: "0.26em" }}>
            © {2026} PASTED. All rights reserved.
          </div>
        </div>
      </footer>

      {/* responsive helpers */}
      <style>{`
        @media (min-width: 860px) {
          .pst-founder-grid { grid-template-columns: 0.85fr 1.15fr !important; }
        }
        @media (max-width: 560px) {
          .pst-nav-tag { display: none !important; }
        }
      `}</style>
    </div>
  );
};

/* ================= section shell ================= */

const Section = ({ children, dark }: { children: React.ReactNode; dark?: boolean }) => (
  <section style={{ background: dark ? SURFACE : BG, borderTop: `1px solid ${HAIR}` }}>
    <div style={{ padding: "clamp(72px, 10vw, 132px) 28px" }}>{children}</div>
  </section>
);

/* ================= engine card ================= */

const EngineCard = ({
  index,
  title,
  tagline,
  body,
  points,
  image,
}: (typeof ENGINES)[number]) => (
  <div style={{ background: BG, padding: "40px 32px", height: "100%", display: "flex", flexDirection: "column" }}>
    <div style={{ position: "relative", aspectRatio: "16 / 10", overflow: "hidden", marginBottom: 28, border: `1px solid ${HAIR}` }}>
      <img src={image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.6 }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 40%, rgba(10,9,6,0.85))" }} />
      <span style={{ position: "absolute", top: 14, left: 14, ...label, color: GOLD_BRIGHT }}>{index}</span>
    </div>
    <h3
      style={{
        fontFamily: DISPLAY,
        fontWeight: 500,
        fontSize: 25,
        letterSpacing: "-0.01em",
        color: BONE,
        marginBottom: 6,
      }}
    >
      {title}
    </h3>
    <p style={{ fontFamily: EDITORIAL, fontStyle: "italic", fontSize: 17, color: GOLD, marginBottom: 16 }}>
      {tagline}
    </p>
    <p style={{ ...bodyStyle, fontSize: 15.5, marginBottom: 22 }}>{body}</p>
    <ul style={{ listStyle: "none", padding: 0, margin: "auto 0 0", display: "flex", flexDirection: "column", gap: 11 }}>
      {points.map((p) => (
        <li key={p} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
          <span style={{ color: GOLD, marginTop: 8, flexShrink: 0, width: 5, height: 5, background: GOLD, borderRadius: 0, transform: "rotate(45deg)" }} />
          <span style={{ fontFamily: SANS, fontSize: 14, lineHeight: 1.5, color: "rgba(245,237,216,0.7)" }}>{p}</span>
        </li>
      ))}
    </ul>
  </div>
);

/* ================= shared style objects ================= */

const h2Style: React.CSSProperties = {
  fontFamily: DISPLAY,
  fontWeight: 500,
  fontSize: "clamp(30px, 5vw, 52px)",
  lineHeight: 1.08,
  letterSpacing: "-0.02em",
  color: BONE,
  margin: 0,
};

const italicGold: React.CSSProperties = {
  fontFamily: EDITORIAL,
  fontStyle: "italic",
  fontWeight: 400,
  color: GOLD_BRIGHT,
};

const bodyStyle: React.CSSProperties = {
  fontFamily: SANS,
  fontWeight: 400,
  fontSize: 16.5,
  lineHeight: 1.72,
  color: TEXT_MUTED,
};

const promiseLine: React.CSSProperties = {
  fontFamily: EDITORIAL,
  fontStyle: "italic",
  fontSize: "clamp(20px, 2.8vw, 27px)",
  color: "rgba(245,237,216,0.66)",
  lineHeight: 1.3,
  margin: 0,
};

/* ================= content ================= */

const STATS = [
  { value: "$100M+", label: "Aesthetic Revenue Generated" },
  { value: "41+", label: "Clinics at 8 Figures" },
  { value: "97%", label: "Partner Retention" },
  { value: "30", label: "Practices Per Year" },
];

const ENGINES = [
  {
    index: "01",
    title: "Authority Engine",
    tagline: "Be seen as the cosmetic expert.",
    body: "We position the practice so patients clearly see you as the authority in your market — through strategic storytelling, brand narrative, and identity work that shapes how the market perceives you and why patients choose you over anyone else.",
    points: [
      "Strategic positioning & competitive differentiation",
      "Brand narrative & storytelling architecture",
      "Visual identity aligned to cosmetic authority",
      "On-location brand shoots — we come to you",
    ],
    image: worldStudio,
  },
  {
    index: "02",
    title: "Visibility Engine",
    tagline: "30+ pieces of creative per month.",
    body: "Full creative from the best teams in aesthetic dentistry — informed by the highest insider knowledge in the world, in real time. From cinematic on-location shoots to done-for-you scripting, editing, and publishing.",
    points: [
      "30+ creative assets per month — video, story, ad content",
      "On-location production — we fly to your practice",
      "Done-for-you scripting, editing & strategic publishing",
      "Full paid media management & ad creative",
    ],
    image: worldPartnership,
  },
  {
    index: "03",
    title: "Conversion Engine",
    tagline: "Turn demand into production.",
    body: "We rebuild the patient journey so every inquiry converts at the level your brand deserves — pre-selling patients before they ever sit in the chair, so consultations get easier, not harder.",
    points: [
      "Consultation optimization & scripting",
      "Patient communication frameworks",
      "CRM & workflow design",
      "Revenue attribution & tracking",
    ],
    image: worldLibrary,
  },
];

const STEPS = [
  {
    title: "Discovery",
    body: "We map your market position, ideal patient, and exactly what's been holding you back — an honest read before anyone commits to anything.",
  },
  {
    title: "Brand & Identity",
    body: "We build your positioning, narrative, and visual identity — the foundation everything else runs on.",
  },
  {
    title: "Content & Ads",
    body: "We script, shoot on-location, edit, and deploy 30+ pieces monthly across organic and paid — built on insider knowledge from dentistry's top 1%.",
  },
  {
    title: "Conversion & Growth",
    body: "We rebuild your patient journey so every inquiry converts at the level your brand deserves — compounding into patients, referrals, and production.",
  },
];

const NOT_FOR = [
  "Not for chasers.",
  "Not for loud marketers.",
  "Not for certificate collectors.",
  "Not for volume-first clinicians.",
  "Not for those who confuse attention with respect.",
];

export default ApplyLanding;
