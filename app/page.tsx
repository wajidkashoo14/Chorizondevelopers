"use client";

import React, {
  useState,
  useEffect,
  CSSProperties,
  ReactNode,
  ReactElement,
  ChangeEvent,
} from "react";

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

type PageName = "Home" | "Services" | "Work" | "About" | "Contact";

interface ServiceData {
  no: string;
  icon: string;
  title: string;
  desc: string;
  deliverables: string[];
}

interface ProjectData {
  id: number;
  client: string;
  location: string;
  tag: string;
  result: string;
  year: string;
  color: string;
}

interface TeamMember {
  name: string;
  role: string;
  origin: string;
}

interface ContactInfo {
  label: string;
  val: string;
}

interface FooterColumn {
  title: string;
  links: string[];
}

interface FormState {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Global Styles
// ─────────────────────────────────────────────────────────────────────────────

const GlobalStyles = (): ReactElement => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Archivo:wght@300;400;500;600;700;900&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --navy: #040d1f;
      --navy-mid: #071630;
      --navy-light: #0d2148;
      --gold: #c9a84c;
      --gold-light: #e8c97a;
      --gold-pale: #f5e6b8;
      --white: #f8f4ee;
      --muted: #8a96a8;
      --border: rgba(201,168,76,0.18);
      --ff-display: 'Cormorant Garamond', serif;
      --ff-body: 'Archivo', sans-serif;
    }

    html { scroll-behavior: smooth; }

    body {
      background: var(--navy);
      color: var(--white);
      font-family: var(--ff-body);
      font-size: 16px;
      line-height: 1.6;
      overflow-x: hidden;
    }

    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: var(--navy); }
    ::-webkit-scrollbar-thumb { background: var(--gold); border-radius: 999px; }

    body::after {
      content: '';
      position: fixed; inset: 0;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E");
      pointer-events: none; z-index: 9999; opacity: 0.4;
    }

    @keyframes fadeUp   { from { opacity:0; transform:translateY(28px); } to { opacity:1; transform:translateY(0); } }
    @keyframes fadeIn   { from { opacity:0; } to { opacity:1; } }
    @keyframes floatOrb { 0%,100% { transform:translateY(0) translateX(0); } 33% { transform:translateY(-30px) translateX(20px); } 66% { transform:translateY(15px) translateX(-15px); } }
    @keyframes counterUp { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
    @keyframes marquee  { from { transform:translateX(0); } to { transform:translateX(-50%); } }

    /* ── Responsive utilities ───────────────────────────────── */
    .desktop-links { display: flex; gap: 36px; align-items: center; }
    .hamburger     { display: none; cursor: pointer; flex-direction: column; gap: 5px; }
    .mobile-menu   { display: none; }

    .hero-grid    { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center; }
    .about-grid   { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center; }
    .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: start; }
    .footer-grid  { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 40px; margin-bottom: 52px; }
    .footer-bottom { display: flex; justify-content: space-between; align-items: center; }
    .stat-grid    { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: var(--border); margin-top: 72px; }
    .service-teaser-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; background: var(--border); }
    .project-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: var(--border); }
    .values-grid  { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; background: var(--border); }
    .team-grid    { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: var(--border); }
    .reach-grid   { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; }
    .reach-inner  { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .form-name-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px; }
    .service-hero  { display: flex; justify-content: space-between; align-items: flex-end; }
    .hero-service-tags { display: flex; flex-direction: column; gap: 24px; align-items: flex-end; }
    .hero-right-accent { position: absolute; right: 6%; top: 50%; transform: translateY(-50%); }
    .work-header   { display: flex; justify-content: space-between; align-items: flex-end; }

    @media (max-width: 1024px) {
      .project-grid { grid-template-columns: repeat(2, 1fr); }
      .service-teaser-grid { grid-template-columns: repeat(2, 1fr); }
      .values-grid  { grid-template-columns: repeat(2, 1fr); }
      .footer-grid  { grid-template-columns: 1fr 1fr; }
      .team-grid    { grid-template-columns: repeat(3, 1fr); }
    }

    @media (max-width: 768px) {
      .desktop-links { display: none !important; }
      .hamburger     { display: flex !important; }
      .mobile-menu   { display: block; position: fixed; top: 72px; left: 0; right: 0; background: rgba(4,13,31,0.98); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border); padding: 24px 6%; z-index: 999; }

      .hero-grid, .about-grid, .contact-grid, .reach-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
      .service-hero, .work-header { flex-direction: column !important; align-items: flex-start !important; gap: 24px !important; }
      .stat-grid    { grid-template-columns: 1fr !important; }
      .service-teaser-grid, .project-grid, .values-grid, .team-grid { grid-template-columns: 1fr !important; }
      .footer-grid  { grid-template-columns: 1fr !important; }
      .footer-bottom { flex-direction: column !important; gap: 16px !important; text-align: center !important; }
      .form-name-row { grid-template-columns: 1fr !important; }
      .hero-right-accent { display: none !important; }
      .reach-inner  { grid-template-columns: 1fr 1fr !important; }
    }

    @media (max-width: 480px) {
      .reach-inner  { grid-template-columns: 1fr !important; }
      .team-grid    { grid-template-columns: 1fr 1fr !important; }
    }
  `}</style>
);

// ─────────────────────────────────────────────────────────────────────────────
// Shared UI Components
// ─────────────────────────────────────────────────────────────────────────────

interface GoldLineProps {
  style?: CSSProperties;
}
const GoldLine = ({ style = {} }: GoldLineProps): ReactElement => (
  <div
    style={{
      height: 1,
      background:
        "linear-gradient(90deg, transparent, var(--gold), transparent)",
      ...style,
    }}
  />
);

interface GoldBtnProps {
  children: ReactNode;
  onClick?: () => void;
  outline?: boolean;
  style?: CSSProperties;
}
const GoldBtn = ({
  children,
  onClick,
  outline = false,
  style = {},
}: GoldBtnProps): ReactElement => {
  const [hover, setHover] = useState<boolean>(false);
  const base: CSSProperties = {
    padding: "13px 34px",
    background: outline
      ? "transparent"
      : hover
      ? "var(--gold-light)"
      : "var(--gold)",
    border: `1px solid ${hover ? "var(--gold-light)" : "var(--gold)"}`,
    color: outline
      ? hover
        ? "var(--gold-light)"
        : "var(--gold)"
      : "var(--navy)",
    fontFamily: "var(--ff-body)",
    fontWeight: 600,
    fontSize: "0.82rem",
    letterSpacing: "0.12em",
    textTransform: "uppercase" as const,
    cursor: "pointer",
    transition: "all 0.25s ease",
    whiteSpace: "nowrap" as const,
    ...style,
  };
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={base}
    >
      {children}
    </button>
  );
};

interface TagProps {
  children: ReactNode;
}
const Tag = ({ children }: TagProps): ReactElement => (
  <span
    style={{
      display: "inline-block",
      padding: "4px 14px",
      border: "1px solid var(--border)",
      color: "var(--gold)",
      fontFamily: "var(--ff-body)",
      fontSize: "0.7rem",
      letterSpacing: "0.18em",
      textTransform: "uppercase" as const,
      marginBottom: 16,
    }}
  >
    {children}
  </span>
);

// ─────────────────────────────────────────────────────────────────────────────
// Navigation
// ─────────────────────────────────────────────────────────────────────────────

const NAV_LINKS: PageName[] = ["Home", "Services", "Work", "About", "Contact"];

interface NavProps {
  active: PageName;
  setPage: (p: PageName) => void;
}
const Nav = ({ active, setPage }: NavProps): ReactElement => {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  useEffect(() => {
    const h = (): void => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const navStyle: CSSProperties = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    background: scrolled ? "rgba(4,13,31,0.96)" : "transparent",
    backdropFilter: scrolled ? "blur(12px)" : "none",
    borderBottom: scrolled
      ? "1px solid var(--border)"
      : "1px solid transparent",
    transition: "all 0.4s ease",
    padding: "0 6%",
  };

  const go = (p: PageName): void => {
    setPage(p);
    setMobileOpen(false);
  };

  return (
    <>
      <nav style={navStyle}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 72,
          }}
        >
          {/* Logo */}
          <div
            onClick={() => go("Home")}
            style={{
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                background:
                  "linear-gradient(135deg, var(--gold), var(--gold-light))",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.8rem",
                fontWeight: 900,
                color: "var(--navy)",
                letterSpacing: "-0.02em",
              }}
            >
              NX
            </div>
            <div>
              <div
                style={{
                  fontFamily: "var(--ff-display)",
                  fontSize: "1.15rem",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  lineHeight: 1,
                }}
              >
                Chorizon Developers
              </div>
              <div
                style={{
                  fontSize: "0.55rem",
                  letterSpacing: "0.3em",
                  color: "var(--gold)",
                  textTransform: "uppercase",
                }}
              >
                Dubai · Global
              </div>
            </div>
          </div>

          {/* Desktop links */}
          <div className="desktop-links">
            {NAV_LINKS.map((l) => (
              <NavLink
                key={l}
                label={l}
                active={active === l}
                onClick={() => go(l)}
              />
            ))}
            <GoldBtn
              onClick={() => go("Contact")}
              style={{ padding: "9px 22px", fontSize: "0.72rem" }}
            >
              Start Project
            </GoldBtn>
          </div>

          {/* Hamburger */}
          <div className="hamburger" onClick={() => setMobileOpen(!mobileOpen)}>
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                style={{
                  width: 24,
                  height: 1.5,
                  background: "var(--gold)",
                  transition: "all 0.3s",
                  transform: mobileOpen
                    ? i === 0
                      ? "rotate(45deg) translate(5px,5px)"
                      : i === 2
                      ? "rotate(-45deg) translate(5px,-5px)"
                      : "scaleX(0)"
                    : "none",
                }}
              />
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="mobile-menu">
          {NAV_LINKS.map((l) => (
            <div
              key={l}
              onClick={() => go(l)}
              style={{
                padding: "14px 0",
                borderBottom: "1px solid var(--border)",
                fontFamily: "var(--ff-body)",
                fontSize: "0.85rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: active === l ? "var(--gold)" : "var(--white)",
                cursor: "pointer",
              }}
            >
              {l}
            </div>
          ))}
          <div style={{ paddingTop: 20 }}>
            <GoldBtn onClick={() => go("Contact")}>Start Project</GoldBtn>
          </div>
        </div>
      )}
    </>
  );
};

interface NavLinkProps {
  label: string;
  active: boolean;
  onClick: () => void;
}
const NavLink = ({ label, active, onClick }: NavLinkProps): ReactElement => {
  const [hover, setHover] = useState<boolean>(false);
  return (
    <span
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        fontFamily: "var(--ff-body)",
        fontWeight: 500,
        fontSize: "0.8rem",
        letterSpacing: "0.1em",
        textTransform: "uppercase" as const,
        cursor: "pointer",
        color: active
          ? "var(--gold)"
          : hover
          ? "var(--gold-light)"
          : "var(--white)",
        borderBottom: active
          ? "1px solid var(--gold)"
          : "1px solid transparent",
        paddingBottom: 2,
        transition: "all 0.2s",
      }}
    >
      {label}
    </span>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Home Page
// ─────────────────────────────────────────────────────────────────────────────

interface StatCardProps {
  value: string;
  label: string;
  delay?: number;
}
const StatCard = ({ value, label, delay = 0 }: StatCardProps): ReactElement => (
  <div
    style={{
      padding: "28px 32px",
      border: "1px solid var(--border)",
      animation: `counterUp 0.6s ease ${delay}s both`,
    }}
  >
    <div
      style={{
        fontFamily: "var(--ff-display)",
        fontSize: "clamp(2rem,4vw,3.2rem)",
        fontWeight: 300,
        color: "var(--gold)",
        lineHeight: 1,
      }}
    >
      {value}
    </div>
    <div
      style={{
        marginTop: 6,
        fontSize: "0.75rem",
        letterSpacing: "0.15em",
        textTransform: "uppercase",
        color: "var(--muted)",
      }}
    >
      {label}
    </div>
  </div>
);

interface HomePageProps {
  setPage: (p: PageName) => void;
}
const HomePage = ({ setPage }: HomePageProps): ReactElement => (
  <div>
    {/* Hero */}
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "130px 6% 80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Orbs */}
      <div
        style={{
          position: "absolute",
          top: "12%",
          right: "10%",
          width: 420,
          height: 420,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 70%)",
          animation: "floatOrb 9s ease-in-out infinite",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "15%",
          left: "5%",
          width: 260,
          height: 260,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(13,33,72,0.8) 0%, transparent 70%)",
          animation: "floatOrb 12s ease-in-out infinite reverse",
          pointerEvents: "none",
        }}
      />
      {/* Grid overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(201,168,76,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", maxWidth: 780, width: "100%" }}>
        <Tag>Est. 2018 · Dubai, UAE</Tag>
        <h1
          style={{
            fontFamily: "var(--ff-display)",
            fontWeight: 300,
            fontSize: "clamp(2.8rem, 7vw, 6.5rem)",
            lineHeight: 1.05,
            letterSpacing: "-0.01em",
            animation: "fadeUp 0.9s ease both",
          }}
        >
          We Build Brands
          <br />
          <em style={{ color: "var(--gold)", fontStyle: "italic" }}>
            That Move Markets
          </em>
        </h1>
        <p
          style={{
            marginTop: 28,
            fontSize: "1.05rem",
            color: "var(--muted)",
            maxWidth: 560,
            lineHeight: 1.8,
            animation: "fadeUp 0.9s 0.15s ease both",
          }}
        >
          A performance-driven digital marketing agency headquartered in Dubai,
          executing campaigns across 40+ global markets. From strategy to scale.
        </p>
        <div
          style={{
            marginTop: 40,
            display: "flex",
            gap: 16,
            flexWrap: "wrap",
            animation: "fadeUp 0.9s 0.3s ease both",
          }}
        >
          <GoldBtn onClick={() => setPage("Work")}>View Our Work</GoldBtn>
          <GoldBtn outline onClick={() => setPage("Services")}>
            Our Services
          </GoldBtn>
        </div>

        <div className="stat-grid">
          <StatCard
            value="$2.4B+"
            label="Client Revenue Generated"
            delay={0.5}
          />
          <StatCard value="40+" label="Global Markets" delay={0.6} />
          <StatCard value="98%" label="Client Retention Rate" delay={0.7} />
        </div>
      </div>

      {/* Right accent tags — hidden on mobile via className */}
      <div
        className="hero-right-accent"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 24,
          alignItems: "flex-end",
          animation: "fadeIn 1.2s 0.5s ease both",
        }}
      >
        {(["Performance", "Branding", "Growth", "Analytics"] as string[]).map(
          (t, i) => (
            <div
              key={t}
              style={{
                padding: "10px 20px",
                border: "1px solid var(--border)",
                fontFamily: "var(--ff-body)",
                fontSize: "0.7rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: i === 0 ? "var(--gold)" : "var(--muted)",
                background: i === 0 ? "rgba(201,168,76,0.08)" : "transparent",
              }}
            >
              {t}
            </div>
          )
        )}
      </div>
    </section>

    <GoldLine />

    {/* Services Teaser */}
    <section style={{ padding: "100px 6%" }}>
      <div className="service-hero" style={{ marginBottom: 60 }}>
        <div>
          <Tag>What We Do</Tag>
          <h2
            style={{
              fontFamily: "var(--ff-display)",
              fontWeight: 300,
              fontSize: "clamp(2rem,4vw,3.5rem)",
            }}
          >
            Full-Spectrum
            <br />
            <em style={{ color: "var(--gold)" }}>Digital Mastery</em>
          </h2>
        </div>
        <GoldBtn outline onClick={() => setPage("Services")}>
          All Services →
        </GoldBtn>
      </div>
      <div className="service-teaser-grid">
        {(
          [
            {
              icon: "◈",
              title: "Performance Marketing",
              desc: "Data-driven paid media campaigns across Google, Meta, TikTok, and programmatic channels.",
            },
            {
              icon: "◇",
              title: "Brand Strategy",
              desc: "Identity systems, positioning, and visual language crafted for global resonance.",
            },
            {
              icon: "◉",
              title: "SEO & Content",
              desc: "Authority-building through technical excellence and editorial precision.",
            },
            {
              icon: "◆",
              title: "Marketing Analytics",
              desc: "Custom dashboards, attribution modelling, and actionable insights.",
            },
          ] as Array<{ icon: string; title: string; desc: string }>
        ).map((s) => (
          <ServiceTeaseCard key={s.title} {...s} />
        ))}
      </div>
    </section>

    <GoldLine />

    {/* Clients Marquee */}
    <section style={{ padding: "70px 0", overflow: "hidden" }}>
      <p
        style={{
          textAlign: "center",
          fontSize: "0.72rem",
          letterSpacing: "0.25em",
          textTransform: "uppercase",
          color: "var(--muted)",
          marginBottom: 40,
        }}
      >
        Trusted by Global Leaders
      </p>
      <Marquee
        items={[
          "EMAAR",
          "DAMAC",
          "Etisalat",
          "Dubai Tourism",
          "Noon.com",
          "Chalhoub Group",
          "Landmark Group",
          "ENBD",
          "Aldar",
          "Majid Al Futtaim",
        ]}
      />
    </section>

    <GoldLine />

    {/* CTA */}
    <section
      style={{
        padding: "100px 6%",
        textAlign: "center",
        background:
          "linear-gradient(135deg, var(--navy-mid) 0%, var(--navy-light) 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />
      <Tag>Ready to Scale?</Tag>
      <h2
        style={{
          fontFamily: "var(--ff-display)",
          fontWeight: 300,
          fontSize: "clamp(2rem,5vw,4rem)",
          marginBottom: 20,
        }}
      >
        Let&apos;s Build Something
        <br />
        <em style={{ color: "var(--gold)" }}>Extraordinary</em>
      </h2>
      <p
        style={{
          color: "var(--muted)",
          maxWidth: 480,
          margin: "0 auto 40px",
          lineHeight: 1.8,
        }}
      >
        From Dubai to the world — our team of 80+ specialists is ready to
        accelerate your growth.
      </p>
      <GoldBtn onClick={() => setPage("Contact")}>
        Schedule a Consultation
      </GoldBtn>
    </section>
  </div>
);

interface ServiceTeaseCardProps {
  icon: string;
  title: string;
  desc: string;
}
const ServiceTeaseCard = ({
  icon,
  title,
  desc,
}: ServiceTeaseCardProps): ReactElement => {
  const [hover, setHover] = useState<boolean>(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        padding: "48px 36px",
        background: hover ? "rgba(201,168,76,0.05)" : "var(--navy)",
        transition: "background 0.3s",
        cursor: "pointer",
      }}
    >
      <div
        style={{
          fontSize: "1.6rem",
          color: "var(--gold)",
          marginBottom: 20,
          transition: "transform 0.3s",
          transform: hover ? "scale(1.1)" : "scale(1)",
        }}
      >
        {icon}
      </div>
      <h3
        style={{
          fontFamily: "var(--ff-display)",
          fontWeight: 400,
          fontSize: "1.4rem",
          marginBottom: 12,
        }}
      >
        {title}
      </h3>
      <p style={{ color: "var(--muted)", fontSize: "0.9rem", lineHeight: 1.7 }}>
        {desc}
      </p>
      <div
        style={{
          marginTop: 24,
          fontSize: "0.75rem",
          color: "var(--gold)",
          letterSpacing: "0.1em",
          opacity: hover ? 1 : 0,
          transition: "opacity 0.3s",
        }}
      >
        Learn more →
      </div>
    </div>
  );
};

interface MarqueeProps {
  items: string[];
}
const Marquee = ({ items }: MarqueeProps): ReactElement => {
  const doubled = [...items, ...items];
  return (
    <div
      style={{
        display: "flex",
        gap: 60,
        animation: "marquee 28s linear infinite",
        width: "max-content",
      }}
    >
      {doubled.map((item, i) => (
        <span
          key={i}
          style={{
            fontFamily: "var(--ff-display)",
            fontSize: "clamp(1rem,2vw,1.5rem)",
            fontWeight: 300,
            color: "rgba(248,244,238,0.25)",
            whiteSpace: "nowrap",
            letterSpacing: "0.05em",
          }}
        >
          {item}
        </span>
      ))}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Services Page
// ─────────────────────────────────────────────────────────────────────────────

const SERVICES: ServiceData[] = [
  {
    no: "01",
    icon: "◈",
    title: "Performance Marketing",
    desc: "We architect multi-channel paid campaigns that deliver measurable returns. Our certified specialists manage Google Ads, Meta, TikTok, Snapchat, and programmatic platforms with precision targeting across MENA, Europe, and North America.",
    deliverables: [
      "Campaign Strategy & Roadmap",
      "Creative Production & A/B Testing",
      "Audience Segmentation",
      "Real-time Optimization",
      "ROI Reporting Dashboard",
    ],
  },
  {
    no: "02",
    icon: "◇",
    title: "Brand Strategy & Identity",
    desc: "More than logos — we build brand ecosystems. From market positioning to visual systems, we craft identities that resonate across cultures and scale globally.",
    deliverables: [
      "Brand Audit & Competitive Analysis",
      "Positioning & Messaging Framework",
      "Visual Identity System",
      "Brand Guidelines",
      "Launch Activation Plan",
    ],
  },
  {
    no: "03",
    icon: "◉",
    title: "SEO & Content Marketing",
    desc: "Sustainable organic growth through technical SEO excellence and content that establishes authority. We operate in 12 languages across key global markets.",
    deliverables: [
      "Technical SEO Audit",
      "Keyword & Intent Mapping",
      "Content Strategy",
      "Link Building",
      "Multilingual SEO",
    ],
  },
  {
    no: "04",
    icon: "◆",
    title: "Marketing Analytics & BI",
    desc: "Transform raw data into strategic intelligence. Custom dashboards, attribution modelling, and cross-channel analytics that inform every decision.",
    deliverables: [
      "Analytics Infrastructure Setup",
      "Custom Dashboard Development",
      "Attribution Modelling",
      "Market Intelligence Reports",
      "Predictive Analytics",
    ],
  },
  {
    no: "05",
    icon: "◎",
    title: "Social Media Management",
    desc: "Platform-native content and community management that builds audiences and drives engagement across Instagram, LinkedIn, X, TikTok, and emerging platforms.",
    deliverables: [
      "Platform Strategy",
      "Content Calendar & Production",
      "Community Management",
      "Influencer Partnerships",
      "Performance Analytics",
    ],
  },
  {
    no: "06",
    icon: "◐",
    title: "Web Design & Development",
    desc: "Conversion-optimized digital experiences built on modern stacks. Landing pages, full websites, and web apps engineered for performance and beauty.",
    deliverables: [
      "UX/UI Design",
      "Frontend Development",
      "CMS Integration",
      "Speed Optimization",
      "Conversion Rate Optimization",
    ],
  },
];

interface ServicesPageProps {
  setPage: (p: PageName) => void;
}
const ServicesPage = ({ setPage }: ServicesPageProps): ReactElement => (
  <div style={{ paddingTop: 100 }}>
    <section style={{ padding: "80px 6% 60px" }}>
      <Tag>Services</Tag>
      <div className="service-hero">
        <h1
          style={{
            fontFamily: "var(--ff-display)",
            fontWeight: 300,
            fontSize: "clamp(2.5rem,5vw,5rem)",
          }}
        >
          What We
          <br />
          <em style={{ color: "var(--gold)" }}>Deliver</em>
        </h1>
        <p
          style={{
            color: "var(--muted)",
            maxWidth: 320,
            lineHeight: 1.8,
            fontSize: "0.9rem",
          }}
        >
          Six integrated disciplines, one unified strategy. We operate as a true
          extension of your team.
        </p>
      </div>
    </section>

    <GoldLine />

    <section style={{ padding: "0 6%" }}>
      {SERVICES.map((s) => (
        <ServiceRow key={s.no} service={s} />
      ))}
    </section>

    <GoldLine />
    <section style={{ padding: "80px 6%", textAlign: "center" }}>
      <h2
        style={{
          fontFamily: "var(--ff-display)",
          fontWeight: 300,
          fontSize: "clamp(1.8rem,4vw,3rem)",
          marginBottom: 24,
        }}
      >
        Not sure where to start?
      </h2>
      <p style={{ color: "var(--muted)", marginBottom: 36 }}>
        Our strategists will assess your brand and recommend the right service
        mix.
      </p>
      <GoldBtn onClick={() => setPage("Contact")}>Book a Free Audit</GoldBtn>
    </section>
  </div>
);

interface ServiceRowProps {
  service: ServiceData;
}
const ServiceRow = ({ service }: ServiceRowProps): ReactElement => {
  const [open, setOpen] = useState<boolean>(false);
  return (
    <div style={{ borderBottom: "1px solid var(--border)" }}>
      <div
        onClick={() => setOpen(!open)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "clamp(12px,2vw,32px)",
          padding: "clamp(28px,4vw,48px) 0",
          cursor: "pointer",
          background: open ? "rgba(201,168,76,0.03)" : "transparent",
          transition: "background 0.3s",
        }}
      >
        <span
          style={{
            fontFamily: "var(--ff-display)",
            fontSize: "0.9rem",
            color: "var(--gold)",
            minWidth: 28,
          }}
        >
          {service.no}
        </span>
        <span style={{ fontSize: "1.4rem", color: "var(--gold)" }}>
          {service.icon}
        </span>
        <h3
          style={{
            fontFamily: "var(--ff-display)",
            fontWeight: 300,
            fontSize: "clamp(1.2rem,2.5vw,2.2rem)",
            flex: 1,
          }}
        >
          {service.title}
        </h3>
        <span
          style={{
            color: "var(--gold)",
            fontSize: "1.5rem",
            transition: "transform 0.3s",
            transform: open ? "rotate(45deg)" : "rotate(0)",
            flexShrink: 0,
          }}
        >
          +
        </span>
      </div>
      {open && (
        <div
          style={{
            padding: "0 clamp(20px,4vw,60px) 48px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: 48,
            animation: "fadeUp 0.4s ease",
          }}
        >
          <p
            style={{
              color: "var(--muted)",
              lineHeight: 1.9,
              fontSize: "0.95rem",
            }}
          >
            {service.desc}
          </p>
          <div>
            <p
              style={{
                fontSize: "0.7rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--gold)",
                marginBottom: 16,
              }}
            >
              Deliverables
            </p>
            {service.deliverables.map((d) => (
              <div
                key={d}
                style={{
                  display: "flex",
                  gap: 12,
                  alignItems: "center",
                  padding: "10px 0",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <span style={{ color: "var(--gold)", fontSize: "0.6rem" }}>
                  ◈
                </span>
                <span style={{ fontSize: "0.88rem" }}>{d}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Work Page
// ─────────────────────────────────────────────────────────────────────────────

const PROJECTS: ProjectData[] = [
  {
    id: 1,
    client: "Emaar Properties",
    location: "UAE → Global",
    tag: "Performance Marketing",
    result: "+340% Lead Volume",
    year: "2024",
    color: "#1a3a5c",
  },
  {
    id: 2,
    client: "Chalhoub Group",
    location: "MENA",
    tag: "Brand Strategy",
    result: "$12M Revenue Attributed",
    year: "2024",
    color: "#2a1a3c",
  },
  {
    id: 3,
    client: "Noon.com",
    location: "KSA · UAE · Egypt",
    tag: "SEO & Content",
    result: "#1 Rankings in 8 Categories",
    year: "2023",
    color: "#1a3a2a",
  },
  {
    id: 4,
    client: "DAMAC Realty",
    location: "UAE → UK",
    tag: "Social Media",
    result: "4.2M New Followers",
    year: "2023",
    color: "#3c2a1a",
  },
  {
    id: 5,
    client: "Majid Al Futtaim",
    location: "Pan-MENA",
    tag: "Analytics & BI",
    result: "60% Media Waste Reduction",
    year: "2023",
    color: "#1a2a3c",
  },
  {
    id: 6,
    client: "GreenTech Global",
    location: "Europe · APAC",
    tag: "Full-Service",
    result: "Series B Raised: $45M",
    year: "2022",
    color: "#2a3c1a",
  },
];

interface WorkPageProps {
  setPage: (p: PageName) => void;
}
const WorkPage = ({ setPage }: WorkPageProps): ReactElement => (
  <div style={{ paddingTop: 100 }}>
    <section style={{ padding: "80px 6% 60px" }}>
      <Tag>Our Work</Tag>
      <div className="work-header">
        <h1
          style={{
            fontFamily: "var(--ff-display)",
            fontWeight: 300,
            fontSize: "clamp(2.5rem,5vw,5rem)",
          }}
        >
          Case
          <br />
          <em style={{ color: "var(--gold)" }}>Studies</em>
        </h1>
        <p
          style={{
            color: "var(--muted)",
            maxWidth: 280,
            lineHeight: 1.8,
            fontSize: "0.9rem",
          }}
        >
          Results that speak louder than credentials. Selected work across
          industries and geographies.
        </p>
      </div>
    </section>

    <GoldLine />

    <section style={{ padding: "60px 6%" }}>
      <div className="project-grid">
        {PROJECTS.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </section>

    <GoldLine />

    <section style={{ padding: "80px 6%" }}>
      <div className="reach-grid">
        <div>
          <Tag>Global Reach</Tag>
          <h2
            style={{
              fontFamily: "var(--ff-display)",
              fontWeight: 300,
              fontSize: "clamp(1.8rem,3vw,3rem)",
              lineHeight: 1.2,
            }}
          >
            40+ Markets.
            <br />
            <em style={{ color: "var(--gold)" }}>One Standard.</em>
          </h2>
          <p
            style={{
              color: "var(--muted)",
              marginTop: 20,
              lineHeight: 1.9,
              maxWidth: 440,
            }}
          >
            Our campaigns span MENA, Europe, North America, and APAC. Every
            market receives the same rigour of strategy and execution.
          </p>
        </div>
        <div className="reach-inner">
          {(
            [
              ["MENA", "Primary HQ"],
              ["Europe", "London · Amsterdam"],
              ["North America", "NYC · Toronto"],
              ["APAC", "Singapore · Sydney"],
            ] as [string, string][]
          ).map(([r, d]) => (
            <div
              key={r}
              style={{ padding: 24, border: "1px solid var(--border)" }}
            >
              <div
                style={{
                  fontFamily: "var(--ff-display)",
                  fontSize: "1.2rem",
                  color: "var(--gold)",
                  marginBottom: 6,
                }}
              >
                {r}
              </div>
              <div
                style={{
                  fontSize: "0.75rem",
                  color: "var(--muted)",
                  letterSpacing: "0.05em",
                }}
              >
                {d}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

interface ProjectCardProps {
  project: ProjectData;
}
const ProjectCard = ({ project }: ProjectCardProps): ReactElement => {
  const [hover, setHover] = useState<boolean>(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        padding: "clamp(28px,4vw,52px) clamp(20px,3vw,40px)",
        background: hover
          ? `linear-gradient(135deg, ${project.color}55, var(--navy))`
          : "var(--navy)",
        transition: "background 0.4s",
        cursor: "pointer",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          fontSize: "0.65rem",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "var(--gold)",
          marginBottom: 24,
        }}
      >
        {project.tag}
      </div>
      <h3
        style={{
          fontFamily: "var(--ff-display)",
          fontWeight: 400,
          fontSize: "clamp(1.2rem,2vw,1.8rem)",
          marginBottom: 8,
        }}
      >
        {project.client}
      </h3>
      <div
        style={{ fontSize: "0.8rem", color: "var(--muted)", marginBottom: 36 }}
      >
        {project.location} · {project.year}
      </div>
      <div
        style={{
          padding: "16px 20px",
          borderLeft: "2px solid var(--gold)",
          background: "rgba(201,168,76,0.06)",
          fontSize: "0.9rem",
          fontWeight: 600,
          color: "var(--gold-pale)",
        }}
      >
        {project.result}
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 24,
          right: 28,
          fontSize: "0.7rem",
          color: "var(--muted)",
          opacity: hover ? 1 : 0,
          transition: "opacity 0.3s",
          letterSpacing: "0.1em",
        }}
      >
        View Case Study →
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// About Page
// ─────────────────────────────────────────────────────────────────────────────

const TEAM: TeamMember[] = [
  { name: "Hashim Bin Shafi", role: "Founder & CEO", origin: "Dubai" },
  {
    name: "Sofia Marchetti",
    role: "Chief Strategy Officer",
    origin: "Milan → Dubai",
  },
  { name: "James Okafor", role: "Head of Performance", origin: "London" },
  { name: "Priya Nair", role: "Creative Director", origin: "Mumbai → Dubai" },
  { name: "Marcus Chen", role: "Head of Analytics", origin: "Singapore" },
  {
    name: "Layla Hassan",
    role: "Client Services Director",
    origin: "Cairo → Dubai",
  },
];

interface AboutPageProps {
  setPage: (p: PageName) => void;
}
const AboutPage = ({ setPage }: AboutPageProps): ReactElement => (
  <div style={{ paddingTop: 100 }}>
    <section style={{ padding: "80px 6% 100px" }}>
      <div className="about-grid">
        <div>
          <Tag>Our Story</Tag>
          <h1
            style={{
              fontFamily: "var(--ff-display)",
              fontWeight: 300,
              fontSize: "clamp(2.5rem,5vw,5rem)",
              lineHeight: 1.1,
            }}
          >
            Born in Dubai.
            <br />
            <em style={{ color: "var(--gold)" }}>Built for the World.</em>
          </h1>
          <p
            style={{
              marginTop: 28,
              color: "var(--muted)",
              lineHeight: 1.9,
              maxWidth: 480,
            }}
          >
            Founded in 2022 by Hashim Bin Shafi, Chorizon Developers began as a
            performance marketing consultancy in Dubai&apos;s DIFC. Today, we
            are an 80-person full-service agency executing campaigns across 40
            markets.
          </p>
          <p
            style={{
              marginTop: 20,
              color: "var(--muted)",
              lineHeight: 1.9,
              maxWidth: 480,
            }}
          >
            We are a team of strategists, creatives, technologists, and analysts
            united by one belief: that exceptional marketing changes the
            trajectory of businesses.
          </p>
          <div
            style={{
              marginTop: 40,
              display: "flex",
              gap: 40,
              flexWrap: "wrap",
            }}
          >
            {(
              [
                ["80+", "Team Members"],
                ["2018", "Founded"],
                ["6", "Years of Excellence"],
              ] as [string, string][]
            ).map(([v, l]) => (
              <div key={l}>
                <div
                  style={{
                    fontFamily: "var(--ff-display)",
                    fontSize: "clamp(1.8rem,3vw,2.5rem)",
                    color: "var(--gold)",
                    fontWeight: 300,
                  }}
                >
                  {v}
                </div>
                <div
                  style={{
                    fontSize: "0.72rem",
                    color: "var(--muted)",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginTop: 4,
                  }}
                >
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ position: "relative" }}>
          <div
            style={{
              background: "var(--navy-light)",
              padding: "clamp(28px,4vw,52px) clamp(20px,4vw,40px)",
              border: "1px solid var(--border)",
            }}
          >
            <div
              style={{
                fontFamily: "var(--ff-display)",
                fontSize: "clamp(1.1rem,2vw,1.5rem)",
                fontStyle: "italic",
                fontWeight: 300,
                lineHeight: 1.6,
                marginBottom: 24,
              }}
            >
              &ldquo;We don&apos;t measure success by awards. We measure it by
              the growth of our clients&apos; businesses.&rdquo;
            </div>
            <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
              <div
                style={{
                  width: 42,
                  height: 42,
                  background:
                    "linear-gradient(135deg,var(--gold),var(--gold-light))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  color: "var(--navy)",
                  fontSize: "0.9rem",
                  flexShrink: 0,
                }}
              >
                KR
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>
                  Hashim Bin Shafi
                </div>
                <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}>
                  Founder & CEO
                </div>
              </div>
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              top: -20,
              right: -20,
              width: 200,
              height: 200,
              border: "1px solid var(--border)",
              zIndex: -1,
            }}
          />
        </div>
      </div>
    </section>

    <GoldLine />

    {/* Values */}
    <section style={{ padding: "80px 6%" }}>
      <Tag>Our Values</Tag>
      <h2
        style={{
          fontFamily: "var(--ff-display)",
          fontWeight: 300,
          fontSize: "clamp(2rem,4vw,3.5rem)",
          marginBottom: 52,
        }}
      >
        What Drives
        <br />
        <em style={{ color: "var(--gold)" }}>Everything</em>
      </h2>
      <div className="values-grid">
        {(
          [
            {
              icon: "◈",
              v: "Radical Transparency",
              d: "Honest reporting, even when results are difficult.",
            },
            {
              icon: "◇",
              v: "Strategic Ambition",
              d: "We think in transformations, not campaigns.",
            },
            {
              icon: "◉",
              v: "Cultural Intelligence",
              d: "Global execution with local understanding.",
            },
            {
              icon: "◆",
              v: "Data-Led Creativity",
              d: "Beautiful work that performs exceptionally.",
            },
          ] as Array<{ icon: string; v: string; d: string }>
        ).map(({ icon, v, d }) => (
          <div
            key={v}
            style={{ padding: "44px 32px", background: "var(--navy)" }}
          >
            <div
              style={{
                fontSize: "1.4rem",
                color: "var(--gold)",
                marginBottom: 16,
              }}
            >
              {icon}
            </div>
            <div
              style={{
                fontFamily: "var(--ff-display)",
                fontSize: "1.3rem",
                marginBottom: 10,
              }}
            >
              {v}
            </div>
            <div
              style={{
                color: "var(--muted)",
                fontSize: "0.85rem",
                lineHeight: 1.7,
              }}
            >
              {d}
            </div>
          </div>
        ))}
      </div>
    </section>

    <GoldLine />

    {/* Team */}
    <section style={{ padding: "80px 6%" }}>
      <Tag>Leadership</Tag>
      <h2
        style={{
          fontFamily: "var(--ff-display)",
          fontWeight: 300,
          fontSize: "clamp(2rem,4vw,3.5rem)",
          marginBottom: 52,
        }}
      >
        The People
        <br />
        <em style={{ color: "var(--gold)" }}>Behind the Results</em>
      </h2>
      <div className="team-grid">
        {TEAM.map((t) => (
          <div
            key={t.name}
            style={{ padding: "36px 28px", background: "var(--navy)" }}
          >
            <div
              style={{
                width: 52,
                height: 52,
                background:
                  "linear-gradient(135deg,var(--navy-light),var(--navy-mid))",
                border: "1px solid var(--gold)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--ff-display)",
                fontSize: "1.2rem",
                color: "var(--gold)",
                marginBottom: 20,
              }}
            >
              {t.name
                .split(" ")
                .map((n: string) => n[0])
                .join("")}
            </div>
            <div
              style={{
                fontFamily: "var(--ff-display)",
                fontSize: "1.1rem",
                marginBottom: 4,
              }}
            >
              {t.name}
            </div>
            <div
              style={{
                fontSize: "0.75rem",
                color: "var(--gold)",
                marginBottom: 6,
                letterSpacing: "0.05em",
              }}
            >
              {t.role}
            </div>
            <div style={{ fontSize: "0.72rem", color: "var(--muted)" }}>
              {t.origin}
            </div>
          </div>
        ))}
      </div>
    </section>

    <GoldLine />
    <section style={{ padding: "80px 6%", textAlign: "center" }}>
      <h2
        style={{
          fontFamily: "var(--ff-display)",
          fontWeight: 300,
          fontSize: "clamp(1.8rem,4vw,3rem)",
          marginBottom: 24,
        }}
      >
        Ready to work together?
      </h2>
      <GoldBtn onClick={() => setPage("Contact")}>Get in Touch</GoldBtn>
    </section>
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// Contact Page
// ─────────────────────────────────────────────────────────────────────────────

const ContactPage = (): ReactElement => {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    company: "",
    service: "",
    budget: "",
    message: "",
  });
  const [sent, setSent] = useState<boolean>(false);

  const handle = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ): void => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };
  const submit = (): void => {
    if (form.name && form.email) setSent(true);
  };

  const inputStyle: CSSProperties = {
    width: "100%",
    padding: "14px 18px",
    background: "rgba(13,33,72,0.5)",
    border: "1px solid var(--border)",
    color: "var(--white)",
    fontFamily: "var(--ff-body)",
    fontSize: "0.9rem",
    outline: "none",
    transition: "border 0.2s",
  };

  const CONTACT_INFO: ContactInfo[] = [
    { label: "Headquarters", val: "Barsha heights tcom, Dubai, UAE" },
    { label: "Email", val: "Mailus@chorizondevelopers.com" },
    { label: "Phone", val: "+971552389382" },
    { label: "Working Hours", val: "Sun–Thu 9am–6pm GST" },
  ];

  return (
    <div style={{ paddingTop: 100 }}>
      <section style={{ padding: "80px 6%" }}>
        <div className="contact-grid">
          {/* Left */}
          <div>
            <Tag>Contact</Tag>
            <h1
              style={{
                fontFamily: "var(--ff-display)",
                fontWeight: 300,
                fontSize: "clamp(2.5rem,5vw,5rem)",
                lineHeight: 1.1,
                marginBottom: 32,
              }}
            >
              Start a<br />
              <em style={{ color: "var(--gold)" }}>Conversation</em>
            </h1>
            <p
              style={{
                color: "var(--muted)",
                lineHeight: 1.9,
                maxWidth: 420,
                marginBottom: 52,
              }}
            >
              Whether you&apos;re a startup seeking your first marketing
              strategy or an enterprise scaling globally, we&apos;d love to hear
              about your goals.
            </p>
            {CONTACT_INFO.map(({ label, val }) => (
              <div
                key={label}
                style={{
                  marginBottom: 28,
                  paddingBottom: 28,
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <div
                  style={{
                    fontSize: "0.7rem",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "var(--gold)",
                    marginBottom: 6,
                  }}
                >
                  {label}
                </div>
                <div style={{ fontSize: "0.95rem" }}>{val}</div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div
            style={{
              border: "1px solid var(--border)",
              padding: "clamp(28px,4vw,52px) clamp(20px,4vw,40px)",
            }}
          >
            {sent ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "60px 0",
                  animation: "fadeUp 0.5s ease",
                }}
              >
                <div
                  style={{
                    fontSize: "3rem",
                    color: "var(--gold)",
                    marginBottom: 20,
                  }}
                >
                  ✓
                </div>
                <h3
                  style={{
                    fontFamily: "var(--ff-display)",
                    fontSize: "2rem",
                    fontWeight: 300,
                    marginBottom: 12,
                  }}
                >
                  Message Received
                </h3>
                <p style={{ color: "var(--muted)" }}>
                  Our team will respond within one business day.
                </p>
              </div>
            ) : (
              <div>
                <div
                  style={{
                    fontFamily: "var(--ff-display)",
                    fontSize: "1.5rem",
                    fontWeight: 300,
                    marginBottom: 36,
                  }}
                >
                  Tell Us About Your Project
                </div>
                <div className="form-name-row">
                  <input
                    name="name"
                    placeholder="Full Name"
                    value={form.name}
                    onChange={handle}
                    style={inputStyle}
                  />
                  <input
                    name="email"
                    placeholder="Email Address"
                    value={form.email}
                    onChange={handle}
                    style={inputStyle}
                  />
                </div>
                <input
                  name="company"
                  placeholder="Company"
                  value={form.company}
                  onChange={handle}
                  style={{ ...inputStyle, marginBottom: 16 }}
                />
                <select
                  name="service"
                  value={form.service}
                  onChange={handle}
                  style={{ ...inputStyle, marginBottom: 16 }}
                >
                  <option value="">Service of Interest</option>
                  <option>Performance Marketing</option>
                  <option>Brand Strategy</option>
                  <option>SEO & Content</option>
                  <option>Analytics & BI</option>
                  <option>Social Media</option>
                  <option>Web Design & Development</option>
                  <option>Full-Service Retainer</option>
                </select>
                <select
                  name="budget"
                  value={form.budget}
                  onChange={handle}
                  style={{ ...inputStyle, marginBottom: 16 }}
                >
                  <option value="">Monthly Budget Range</option>
                  <option>$5,000 – $15,000</option>
                  <option>$15,000 – $50,000</option>
                  <option>$50,000 – $150,000</option>
                  <option>$150,000+</option>
                </select>
                <textarea
                  name="message"
                  placeholder="Tell us about your goals and challenges..."
                  value={form.message}
                  onChange={handle}
                  rows={4}
                  style={{
                    ...inputStyle,
                    resize: "vertical",
                    marginBottom: 28,
                  }}
                />
                <GoldBtn
                  onClick={submit}
                  style={{ width: "100%", textAlign: "center" }}
                >
                  Send Message
                </GoldBtn>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Footer
// ─────────────────────────────────────────────────────────────────────────────

// ─────────────────────────────────────────────────────────────────────────────
// Footer — paste this block into your dubai-marketing-app.tsx
// Requires: React, useState, CSSProperties, ReactElement already imported,
//           and PageName, FooterColumn, GoldLine already defined above.
// ─────────────────────────────────────────────────────────────────────────────

interface FooterColumn {
  title: string;
  links: string[];
  hrefs: string[]; // same length as links; use "" for items with no URL
}

interface FooterProps {
  setPage: (p: PageName) => void;
}

const Footer = ({ setPage }: FooterProps): ReactElement => {
  const cols: FooterColumn[] = [
    {
      title: "Services",
      links: [
        "Performance Marketing",
        "Brand Strategy",
        "SEO & Content",
        "Analytics & BI",
        "Social Media",
        "Web Design",
      ],
      hrefs: ["/", "/", "/", "/", "/", "/"],
    },
    {
      title: "Company",
      links: ["About", "Our Work", "Careers", "Press", "Contact"],
      hrefs: ["#about", "/", "/", "/", "/"],
    },
    {
      title: "Connect",
      links: [
        "Facebook",
        "Instagram",
        "Twitter / X",
        "Behance",
        "Mailus@chorizondevelopers.com",
      ],
      hrefs: [
        "https://www.facebook.com/profile.php?id=61563246066426&mibextid=wwXIfr&rdid=46NsOgSf1wttLPwD&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1KShh5kqF3%2F%3Fmibextid%3DwwXIfr#",
        "https://www.instagram.com/chorizondevelopers?igsh=ejh3aWozOXpybTVz&utm_source=qr",
        "https://x.com/chorizondevelop?s=11",
        "#",
        "mailto:mailus@chorizondevelopers.com",
      ],
    },
  ];

  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        padding: "60px 6% 30px",
        marginTop: 40,
      }}
    >
      <div className="footer-grid">
        {/* Brand column */}
        <div>
          <div
            style={{
              fontFamily: "var(--ff-display)",
              fontSize: "1.5rem",
              fontWeight: 400,
              marginBottom: 8,
            }}
          >
            Chorizon Developers
          </div>
          <div
            style={{
              fontSize: "0.7rem",
              letterSpacing: "0.2em",
              color: "var(--gold)",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            Dubai · Global
          </div>
          <p
            style={{
              color: "var(--muted)",
              fontSize: "0.85rem",
              lineHeight: 1.8,
              maxWidth: 280,
            }}
          >
            A performance-driven digital marketing agency headquartered in
            Dubai, executing across 40+ global markets.
          </p>
        </div>

        {/* Link columns */}
        {cols.map((col) => (
          <div key={col.title}>
            <div
              style={{
                fontSize: "0.7rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--gold)",
                marginBottom: 20,
              }}
            >
              {col.title}
            </div>

            {col.links.map((label, i) => {
              const href: string = col.hrefs[i] ?? "";
              return (
                <FooterLink
                  key={label}
                  label={label}
                  href={href}
                  onNavigate={
                    col.title === "Company"
                      ? () => setPage(label as PageName)
                      : undefined
                  }
                />
              );
            })}
          </div>
        ))}
      </div>

      <GoldLine />

      <div
        className="footer-bottom"
        style={{ paddingTop: 24, fontSize: "0.75rem", color: "var(--muted)" }}
      >
        <span>
          © 2026 Chorizon Developers Digital Agency LLC. Barsha Heights TCOM,
          Dubai, UAE. All rights reserved.
        </span>
        <div
          style={{
            display: "flex",
            gap: 24,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <span style={{ cursor: "pointer" }}>Privacy Policy</span>
          <span style={{ cursor: "pointer" }}>Terms of Service</span>
          <span style={{ cursor: "pointer" }}>Cookie Policy</span>
        </div>
      </div>
    </footer>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// FooterLink
// ─────────────────────────────────────────────────────────────────────────────

interface FooterLinkProps {
  label: string;
  /** Full URL ("https://…") or mailto ("mailto:…") or "" for no link */
  href: string;
  /** Called instead of opening href when this is an internal nav item */
  onNavigate?: () => void;
}

const FooterLink = ({
  label,
  href,
  onNavigate,
}: FooterLinkProps): ReactElement => {
  const [hover, setHover] = useState<boolean>(false);

  const sharedStyle: CSSProperties = {
    display: "block",
    fontSize: "0.85rem",
    marginBottom: 10,
    cursor: "pointer",
    transition: "color 0.2s",
    textDecoration: "none",
    color: hover ? "var(--white)" : "var(--muted)",
  };

  const hoverProps = {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
  };

  // Internal navigation (Company column)
  if (onNavigate) {
    return (
      <div onClick={onNavigate} style={sharedStyle} {...hoverProps}>
        {label}
      </div>
    );
  }

  // External link or mailto
  if (href !== "") {
    const isMailto: boolean = href.startsWith("mailto:");
    return (
      <a
        href={href}
        target={isMailto ? undefined : "_blank"}
        rel={isMailto ? undefined : "noopener noreferrer"}
        style={sharedStyle}
        {...hoverProps}
      >
        {label}
      </a>
    );
  }

  // Plain text (no link, no nav)
  return (
    <div style={{ ...sharedStyle, cursor: "default" }} {...hoverProps}>
      {label}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// App Root
// ─────────────────────────────────────────────────────────────────────────────

export default function App(): ReactElement {
  const [page, setPage] = useState<PageName>("Home");

  const goTo = (p: PageName): void => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const pages: Record<PageName, ReactElement> = {
    Home: <HomePage setPage={goTo} />,
    Services: <ServicesPage setPage={goTo} />,
    Work: <WorkPage setPage={goTo} />,
    About: <AboutPage setPage={goTo} />,
    Contact: <ContactPage />,
  };

  return (
    <>
      <GlobalStyles />
      <Nav active={page} setPage={goTo} />
      <main key={page} style={{ animation: "fadeIn 0.4s ease" }}>
        {pages[page]}
      </main>
      <Footer setPage={goTo} />
    </>
  );
}
