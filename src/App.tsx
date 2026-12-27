import { FormEvent, ReactNode, useEffect, useRef, useState } from "react";

const WA_NUMBER = "919921029149";
const IMAGE = {
  hero: "/20260907_121333.jpg",
  road: "/20260907_121515.jpg.jpeg",
  trees: "/20260907_121500.jpg.jpeg",
  lane: "/20260907_121453.jpg.jpeg",
};

const routes: Record<string, string> = {
  "/": "Home",
  "/about": "About Us",
  "/why-us": "Why Us",
  "/projects": "Projects",
  "/projects/yuvaraj-premium": "Yuvaraj Premium",
  "/projects/phase-ii": "Phase II",
  "/gallery": "Gallery",
  "/leadership": "Our Directors",
  "/contact": "Contact",
};

function Icon({ name, size = 18 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m14 7 5 5-5 5" />
      </>
    ),
    phone: (
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.33 1.85.56 2.81.69A2 2 0 0 1 22 16.92z" />
    ),
    message: (
      <>
        <path d="M21 11.5a8.4 8.4 0 0 1-9 8.5 9.7 9.7 0 0 1-4-.9L3 21l1.9-4.9a8.8 8.8 0 1 1 16.1-4.6z" />
        <path d="M8.5 9.5c.6 2.2 1.8 3.4 4 4" />
      </>
    ),
    pin: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    file: (
      <>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
        <path d="M14 2v6h6M8 13h8M8 17h5" />
      </>
    ),
    road: (
      <>
        <path d="m6 3-3 18M18 3l3 18M12 4v4M12 12v4M12 20v1" />
      </>
    ),
    bank: (
      <>
        <path d="m3 10 9-7 9 7M5 10v8M9 10v8M15 10v8M19 10v8M3 21h18" />
      </>
    ),
    shield: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    menu: (
      <>
        <path d="M4 8h16M4 16h16" />
      </>
    ),
    close: (
      <>
        <path d="m6 6 12 12M18 6 6 18" />
      </>
    ),
    calendar: (
      <>
        <rect width="18" height="18" x="3" y="4" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </>
    ),
    zoom: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m21 21-4.35-4.35" />
        <path d="M11 8v6M8 11h6" />
      </>
    ),
    chevronLeft: <path d="m15 18-6-6 6-6" />,
    chevronRight: <path d="m9 18 6-6-6-6" />,
    grid: (
      <>
        <rect width="7" height="7" x="3" y="3" rx="1" />
        <rect width="7" height="7" x="14" y="3" rx="1" />
        <rect width="7" height="7" x="14" y="14" rx="1" />
        <rect width="7" height="7" x="3" y="14" rx="1" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function Link({
  to,
  children,
  className = "",
  onClick,
}: {
  to: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const navigate = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    const parts = to.split("#");
    const targetPath = parts[0] || "/";
    const hash = parts[1];

    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, "", to);
      window.dispatchEvent(new PopStateEvent("popstate"));
    } else if (hash) {
      window.history.pushState({}, "", to);
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
    onClick?.();
  };
  return (
    <a href={to} onClick={navigate} className={className}>
      {children}
    </a>
  );
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <div className={`eyebrow ${light ? "eyebrow-light" : ""}`}>
      <span />
      {children}
    </div>
  );
}

function ArrowLink({
  to,
  children,
  light = false,
}: {
  to: string;
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <Link to={to} className={`arrow-link ${light ? "text-cream" : ""}`}>
      {children}
      <Icon name="arrow" />
    </Link>
  );
}

function SectionTitle({
  eyebrow,
  title,
  text,
  light = false,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  light?: boolean;
}) {
  return (
    <div className={`section-title reveal ${light ? "text-cream" : ""}`}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function BrandLogo() {
  return <img src="/logo-cropped.jpeg" alt="Siddhanath Properties" className="brand-logo" />;
}

function Header({ path }: { path: string }) {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setMenu(false), [path]);

  const nav = [
    ["/", "Home"],
    ["/about", "About Us"],
    ["/projects", "Projects"],
    ["/gallery", "Gallery"],
    ["/leadership", "Our Directors"],
    ["/contact", "Contact"],
  ];
  return (
    <>
      <header className={`navbar ${scrolled ? "navbar-small" : ""}`}>
        <Link to="/" className="brand" aria-label="Siddhanath Properties home">
          <BrandLogo />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map(([to, label]) => (
            <Link key={to} to={to} className={path === to ? "active" : ""}>
              {label}
            </Link>
          ))}
        </nav>
        <Link to="/projects/phase-ii" className="nav-cta">
          Register Interest <Icon name="arrow" size={16} />
        </Link>
        <button className="menu-button" onClick={() => setMenu(true)} aria-label="Open menu">
          <Icon name="menu" size={24} />
        </button>
      </header>
      <div className={`mobile-menu ${menu ? "open" : ""}`} aria-hidden={!menu}>
        <div className="mobile-menu-top">
          <div className="brand">
            <BrandLogo />
          </div>
          <button className="menu-button" onClick={() => setMenu(false)} aria-label="Close menu">
            <Icon name="close" size={24} />
          </button>
        </div>
        <nav>
          {nav.map(([to, label], i) => (
            <Link key={to} to={to} onClick={() => setMenu(false)}>
              <small>0{i + 1}</small>
              {label}
            </Link>
          ))}
        </nav>
        <Link to="/projects/phase-ii" onClick={() => setMenu(false)} className="button button-gold">
          Register Interest <Icon name="arrow" />
        </Link>
        <p>Solapur, Maharashtra</p>
      </div>
    </>
  );
}

function Footer() {
  return (
    <footer>
      <div className="footer-main">
        <div>
          <div className="brand brand-light">
            <BrandLogo />
          </div>
          <p>Plotted land, developed with legal clarity.</p>
        </div>
        <div className="footer-links">
          <div>
            <small>Explore</small>
            <Link to="/about">Our Legacy</Link>
            <Link to="/why-us">Our Process</Link>
            <Link to="/projects">Projects</Link>
          </div>
          <div>
            <small>Connect</small>
            <a href="tel:+919850160159" title="Call Umesh Sanga">
              Umesh Sanga: +91 98501 60159
            </a>
            <a href="tel:+919921029149" title="Call Rakesh Sanga">
              Rakesh Sanga: +91 99210 29149
            </a>
            <Link to="/contact">Office & Location Map</Link>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Siddhanath Properties</span>
        <span>Solapur, Maharashtra</span>
      </div>
    </footer>
  );
}

function MobileActions() {
  return (
    <div className="mobile-actions">
      <a href="tel:+919921029149">
        <Icon name="phone" />
        Call
      </a>
      <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noreferrer">
        <Icon name="message" />
        WhatsApp
      </a>
    </div>
  );
}

const whyCards = [
  {
    icon: "shield",
    n: "01",
    title: "100% Clear Titles",
    text: "Every piece of land goes through deep 7/12 record scrutiny, title search, and dispute checks by our legal team.",
  },
  {
    icon: "file",
    n: "02",
    title: "Official N.A.T.P. Sanction",
    text: "Approved Town Planning and non-agricultural layouts with legal boundary demarcation, not unauthorized cuts.",
  },
  {
    icon: "road",
    n: "03",
    title: "Real Ground Infrastructure",
    text: "Wide 9-meter paved tar roads, electrical transformers, streetlights, and drainage are completed before handover.",
  },
  {
    icon: "bank",
    n: "04",
    title: "Bank Loan & Direct Registry",
    text: "Complete chain of documents ready for leading bank home loans, with quick sale deed registration in Solapur.",
  },
];

function WhyGrid() {
  return (
    <div className="why-grid">
      {whyCards.map((card) => (
        <article className="why-card reveal" key={card.n}>
          <div className="card-top">
            <span className="icon-box">
              <Icon name={card.icon} size={22} />
            </span>
            <small>{card.n}</small>
          </div>
          <h3>{card.title}</h3>
          <p>{card.text}</p>
        </article>
      ))}
    </div>
  );
}

function Home() {
  return (
    <main>
      <section className="hero">
        <img
          src={IMAGE.hero}
          alt="Paved internal avenue at Siddhanath Properties layout in Solapur"
        />
        <div className="hero-overlay" />
        <div className="hero-grid">
          <div className="hero-content">
            <Eyebrow light>Plotted Land in Solapur</Eyebrow>
            <h1>Welcome to</h1>
            <h1>
              <em>Siddhanath Properties & Developers</em>
            </h1>
            <p>
              We buy, develop, sell, and resell residential plots in Solapur. You get 100%
              dispute-free 7/12 land records, completed 9m tar roads, electrical infrastructure, and
              smooth registration.
            </p>
            <div className="button-row">
              <a
                href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
                  "Hello Siddhanath Properties, I am interested in your residential plots in Solapur. Please share the details.",
                )}`}
                target="_blank"
                rel="noreferrer"
                className="button button-gold"
              >
                <Icon name="message" />
                Chat on WhatsApp
              </a>
              <Link to="/projects" className="button button-glass">
                View Our Projects <Icon name="arrow" />
              </Link>
            </div>
          </div>
          <div className="hero-note">
            <span>Direct from Developer</span>
            <strong>100% Clean Ownership</strong>
            <p>
              Over 20 years of legal documentation & registry experience with Sanga Bond Writer.
            </p>
          </div>
        </div>
        <div className="scroll-hint">
          <span />
          Scroll to explore
        </div>
      </section>

      <section className="section intro-section">
        <div className="intro-copy reveal">
          <Eyebrow>Why Choose Us</Eyebrow>
          <h2>
            Buying land should feel
            <br />
            <em>completely secure.</em>
          </h2>
        </div>
        <div className="intro-side reveal">
          <p>
            Most land buyers in Solapur worry about disputed ownership or unapproved farmland cuts.
            We eliminate that risk entirely by combining thorough in-house legal due diligence with
            actual physical infrastructure before offering any plot.
          </p>
          <ArrowLink to="/why-us">See how we verify every plot</ArrowLink>
        </div>
        <WhyGrid />
      </section>

      <section className="section dark-section projects-preview">
        <div className="split-heading">
          <SectionTitle
            eyebrow="Selected developments"
            title={
              <>
                Grounded in clarity.
                <br />
                <em>Made for what comes next.</em>
              </>
            }
            light
          />
          <ArrowLink to="/projects" light>
            View all projects
          </ArrowLink>
        </div>
        <div className="home-projects-grid">
          {/* Project 1: Low size fixed card */}
          <article className="home-project-card delivered reveal">
            <div className="home-project-media">
              <img
                src={IMAGE.road}
                alt="Yuvaraj Premium Delivered Plots"
                className="home-project-img"
              />
              <div className="home-project-badge-pill sold">
                <span className="badge-dot" /> Delivered · 100% Sold Out
              </div>
            </div>
            <div className="home-project-body">
              <div className="home-project-meta">
                <span className="home-project-num">01 / Delivered</span>
                <span className="home-project-type">Residential Plots</span>
              </div>
              <h3 className="home-project-title">
                Yuvaraj <em>Premium</em>
              </h3>
              <p className="home-project-location">
                <Icon name="pin" size={13} />
                <span>Swaminarayan Gurukul Road, Kumbhari, Solapur</span>
              </p>
              <p className="home-project-desc">
                N.A.T.P. sanctioned plotted community with concrete roads, D.P. transformer, and
                clear titles.
              </p>
              <div className="home-project-actions">
                <Link
                  to="/projects/yuvaraj-premium"
                  className="button button-gold-outline card-btn"
                >
                  <span>View Project</span>
                  <Icon name="arrow" size={13} />
                </Link>
                <Link
                  to="/projects/yuvaraj-premium#timeline"
                  className="button button-glass card-btn"
                >
                  <span>Work Timeline</span>
                </Link>
              </div>
            </div>
          </article>

          {/* Project 2: Next Project Coming Soon */}
          <article className="home-project-card upcoming reveal">
            <div className="home-project-media upcoming-media">
              <img
                src={IMAGE.trees}
                alt="Phase II Next Project Coming Soon"
                className="home-project-img upcoming-img"
              />
              <div className="upcoming-media-overlay">
                <span className="upcoming-overlay-pill">Next Project</span>
                <strong className="upcoming-overlay-heading">Coming Soon</strong>
                <span className="upcoming-overlay-sub">In Planning & Due Diligence</span>
              </div>
              <div className="home-project-badge-pill upcoming-badge">
                <span className="badge-dot pulse" /> Next Project · Coming Soon
              </div>
            </div>
            <div className="home-project-body">
              <div className="home-project-meta">
                <span className="home-project-num">02 / Upcoming</span>
                <span className="home-project-type gold">Pre-Launch</span>
              </div>
              <h3 className="home-project-title">
                Phase II <em>Development</em>
              </h3>
              <p className="home-project-location">
                <Icon name="pin" size={13} />
                <span>Prime Growth Corridor, Solapur</span>
              </p>
              <p className="home-project-desc">
                Our upcoming residential layout adhering to our legal benchmark. Join the priority
                waitlist for early allocations.
              </p>
              <div className="home-project-actions">
                <a
                  href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
                    "Hello Siddhanath Properties, I would like to join the priority waitlist for your upcoming Phase II project in Solapur. Please keep me updated with launch details, layout options, and pricing.",
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="button button-gold card-btn waitlist-btn"
                >
                  <Icon name="message" size={14} />
                  <span>Join the Waitlist</span>
                </a>
                <Link to="/projects/phase-ii" className="button button-glass card-btn">
                  <span>Details</span>
                  <Icon name="arrow" size={13} />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="section leadership-preview">
        <SectionTitle
          eyebrow="Meet the Founders"
          title={
            <>
              Direct Personal Service.
              <br />
              <em>No Brokers or Middlemen.</em>
            </>
          }
          text="You deal directly with the partners — Umesh Sanga for documentation and title verification, and Rakesh Sanga for site visits and development work."
        />
        <div className="leader-list">
          <article className="leader-row reveal">
            <small>01</small>
            <div>
              <h3>Umesh Sanga</h3>
              <p>Director, Legal Due Diligence & Sanga Bond Writer</p>
            </div>
            <Link to="/leadership" aria-label="Learn about Umesh Sanga">
              <Icon name="arrow" />
            </Link>
          </article>
          <article className="leader-row reveal">
            <small>02</small>
            <div>
              <h3>Rakesh Sanga</h3>
              <p>Director, Land Acquisition & Development</p>
            </div>
            <Link to="/leadership" aria-label="Learn about Rakesh Sanga">
              <Icon name="arrow" />
            </Link>
          </article>
        </div>
        <ArrowLink to="/leadership">Meet the directors</ArrowLink>
      </section>

      <ContactStrip />
    </main>
  );
}

function ContactStrip() {
  return (
    <section className="contact-strip">
      <div className="reveal">
        <Eyebrow light>Visit or speak with us</Eyebrow>
        <h2>
          A clear conversation
          <br />
          starts here.
        </h2>
      </div>
      <div className="contact-address reveal">
        <Icon name="pin" size={25} />
        <p>
          1486, Daji Peth,
          <br />
          Near Ram Mandir & Sanga Bond Writer,
          <br />
          Solapur – 413005
        </p>
      </div>
      <div className="contact-buttons reveal">
        <a className="button button-glass" href="tel:+919921029149">
          <Icon name="phone" />
          Call us
        </a>
        <a
          className="button button-gold"
          href={`https://wa.me/${WA_NUMBER}`}
          target="_blank"
          rel="noreferrer"
        >
          <Icon name="message" />
          WhatsApp
        </a>
      </div>
    </section>
  );
}

function PageHero({
  eyebrow,
  title,
  text,
  image,
}: {
  eyebrow: string;
  title: ReactNode;
  text: string;
  image?: string;
}) {
  return (
    <section className={`page-hero ${image ? "with-image" : ""}`}>
      {image && (
        <>
          <img src={image} alt="" />
          <div className="hero-overlay" />
        </>
      )}
      <div className="page-hero-inner">
        <Eyebrow light={!!image}>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
      <span className="page-number">S / P</span>
    </section>
  );
}

const ABOUT_CYCLE_STEPS = [
  {
    id: "buy",
    num: "01",
    label: "Buy",
    tag: "Acquisition",
    summary:
      "Acquire raw land parcels in Solapur growth corridors after deep 7/12 title verification.",
    pills: ["7/12 Scrutiny", "Title Search", "Prime Corridors"],
  },
  {
    id: "develop",
    num: "02",
    label: "Develop",
    tag: "Infrastructure",
    summary:
      "Secure N.A.T.P. sanctions and build internal roads, boundary walls, drainage, and utilities.",
    pills: ["N.A.T.P. Sanction", "9m Internal Roads", "Utilities & Park"],
  },
  {
    id: "sell",
    num: "03",
    label: "Sell & Resell",
    tag: "Handover",
    summary: "Register clear sale deeds for new plot buyers and facilitate verified plot resales.",
    pills: ["Sale Deed Registry", "Direct Handover", "Verified Resale"],
  },
];

const PLOT_LAYERS = [
  {
    id: "title",
    num: "01",
    title: "Clear 7/12 Title",
    detail: "Complete revenue record audit & bond-verified ownership.",
  },
  {
    id: "natp",
    num: "02",
    title: "N.A.T.P. Sanctioned",
    detail: "Official Town Planning layout & Vastu-aligned plot geometry.",
  },
  {
    id: "roads",
    num: "03",
    title: "9m Paved Avenues",
    detail: "Wide concrete/tar internal roads connecting every single plot.",
  },
  {
    id: "utilities",
    num: "04",
    title: "Drainage & Power",
    detail: "Underground stormwater lines, water conduits & D.P. transformer.",
  },
  {
    id: "wall",
    num: "05",
    title: "Gated Perimeter",
    detail: "Precast compound wall, entrance arch & landscaped park.",
  },
];

function About() {
  const [activeStep, setActiveStep] = useState(0);
  const [activeLayer, setActiveLayer] = useState("roads");
  const currentStep = ABOUT_CYCLE_STEPS[activeStep];
  const currentLayer = PLOT_LAYERS.find((l) => l.id === activeLayer) || PLOT_LAYERS[0];

  return (
    <main>
      <PageHero
        eyebrow="About Us"
        title={
          <>
            Siddhanath
            <br />
            <em>Properties</em>
          </>
        }
        text="Solapur real estate developers — buying, developing, and selling plotted land."
      />

      {/* Interactive Business Cycle Diagram */}
      <section className="section about-overview">
        <div className="about-visual-header reveal">
          <div>
            <Eyebrow>How We Work</Eyebrow>
            <h2>
              Buy. Develop.
              <br />
              <em>Sell &amp; Resell.</em>
            </h2>
          </div>
          <div className="about-stat-shapes">
            <div className="stat-shape-pill">
              <strong>100%</strong>
              <span>Clear Titles</span>
            </div>
            <div className="stat-shape-pill">
              <strong>80+</strong>
              <span>Plots Delivered</span>
            </div>
            <div className="stat-shape-pill">
              <strong>9m</strong>
              <span>Internal Roads</span>
            </div>
          </div>
        </div>

        <div className="about-diagram-shell glass-card reveal">
          <div className="cycle-nodes" role="tablist" aria-label="Business lifecycle">
            {ABOUT_CYCLE_STEPS.map((step, idx) => (
              <div className="cycle-node-group" key={step.id}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeStep === idx}
                  className={`cycle-node ${activeStep === idx ? "active" : ""}`}
                  onClick={() => setActiveStep(idx)}
                >
                  <span className="cycle-shape">{step.num}</span>
                  <div className="cycle-node-text">
                    <small>{step.tag}</small>
                    <strong>{step.label}</strong>
                  </div>
                </button>
                {idx < ABOUT_CYCLE_STEPS.length - 1 && (
                  <div className="cycle-connector" aria-hidden="true">
                    <span className="connector-line" />
                    <span className="connector-dot" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="cycle-detail-panel" role="tabpanel">
            <div className="cycle-detail-badge">
              <span>Stage {currentStep.num}</span>
              <em>{currentStep.label}</em>
            </div>
            <p>{currentStep.summary}</p>
            <div className="cycle-pills">
              {currentStep.pills.map((pill) => (
                <span key={pill} className="cycle-pill">
                  <Icon name="check" size={12} />
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Architectural Plot Anatomy Diagram */}
      <section className="section about-blueprint-section">
        <div className="blueprint-grid reveal">
          <div className="blueprint-svg-card">
            <div className="blueprint-card-head">
              <Eyebrow light>Interactive Layout Blueprint</Eyebrow>
              <h3>What Goes Into Every Plot</h3>
            </div>
            <svg
              viewBox="0 0 420 260"
              className="blueprint-svg"
              role="img"
              aria-label="Interactive architectural plot layout diagram"
            >
              {/* Outer Compound Wall */}
              <rect
                x="18"
                y="18"
                width="384"
                height="224"
                rx="14"
                fill="rgba(255,255,255,0.03)"
                stroke={activeLayer === "wall" ? "#c59b56" : "rgba(255,255,255,0.25)"}
                strokeWidth={activeLayer === "wall" ? "3" : "1.5"}
                strokeDasharray={activeLayer === "wall" ? "none" : "6 4"}
                onClick={() => setActiveLayer("wall")}
                style={{ cursor: "pointer" }}
              />
              {/* 9m Internal Road */}
              <rect
                x="32"
                y="112"
                width="356"
                height="36"
                rx="4"
                fill={activeLayer === "roads" ? "rgba(197,155,86,0.35)" : "rgba(255,255,255,0.1)"}
                stroke={activeLayer === "roads" ? "#c59b56" : "rgba(255,255,255,0.25)"}
                strokeWidth={activeLayer === "roads" ? "2" : "1"}
                onClick={() => setActiveLayer("roads")}
                style={{ cursor: "pointer" }}
              />
              <line
                x1="44"
                y1="130"
                x2="376"
                y2="130"
                stroke="#c59b56"
                strokeWidth="1.5"
                strokeDasharray="10 8"
                opacity={activeLayer === "roads" ? 1 : 0.45}
                pointerEvents="none"
              />
              {/* Underground Drainage & Power Conduit Line */}
              <line
                x1="36"
                y1="154"
                x2="384"
                y2="154"
                stroke={activeLayer === "utilities" ? "#5eead4" : "rgba(255,255,255,0.3)"}
                strokeWidth={activeLayer === "utilities" ? "3" : "1.5"}
                strokeDasharray="4 4"
                onClick={() => setActiveLayer("utilities")}
                style={{ cursor: "pointer" }}
              />
              <circle
                cx="374"
                cy="154"
                r="7"
                fill={activeLayer === "utilities" ? "#5eead4" : "#c59b56"}
                onClick={() => setActiveLayer("utilities")}
                style={{ cursor: "pointer" }}
              />
              {/* Top Row Demarcated Plots (N.A.T.P.) */}
              {[0, 1, 2, 3].map((i) => (
                <rect
                  key={`top-${i}`}
                  x={34 + i * 88}
                  y="34"
                  width="78"
                  height="68"
                  rx="6"
                  fill={
                    activeLayer === "natp" || activeLayer === "title"
                      ? "rgba(197,155,86,0.22)"
                      : "rgba(255,255,255,0.06)"
                  }
                  stroke={
                    activeLayer === "natp" || activeLayer === "title"
                      ? "#c59b56"
                      : "rgba(255,255,255,0.22)"
                  }
                  strokeWidth={activeLayer === "natp" || activeLayer === "title" ? "2" : "1"}
                  onClick={() => setActiveLayer(i % 2 === 0 ? "title" : "natp")}
                  style={{ cursor: "pointer" }}
                />
              ))}
              {/* Bottom Row Plots + Park */}
              {[0, 1, 2].map((i) => (
                <rect
                  key={`bot-${i}`}
                  x={34 + i * 88}
                  y="164"
                  width="78"
                  height="62"
                  rx="6"
                  fill={
                    activeLayer === "natp" || activeLayer === "title"
                      ? "rgba(197,155,86,0.22)"
                      : "rgba(255,255,255,0.06)"
                  }
                  stroke={
                    activeLayer === "natp" || activeLayer === "title"
                      ? "#c59b56"
                      : "rgba(255,255,255,0.22)"
                  }
                  strokeWidth={activeLayer === "natp" || activeLayer === "title" ? "2" : "1"}
                  onClick={() => setActiveLayer("natp")}
                  style={{ cursor: "pointer" }}
                />
              ))}
              {/* Landscaped Open Park */}
              <rect
                x="298"
                y="164"
                width="86"
                height="62"
                rx="8"
                fill={activeLayer === "wall" ? "rgba(74,222,128,0.25)" : "rgba(74,222,128,0.12)"}
                stroke="rgba(74,222,128,0.45)"
                strokeWidth="1.5"
                onClick={() => setActiveLayer("wall")}
                style={{ cursor: "pointer" }}
              />
              <text
                x="341"
                y="199"
                textAnchor="middle"
                fill="rgba(255,255,255,0.85)"
                fontSize="10"
                fontWeight="600"
                pointerEvents="none"
              >
                PARK
              </text>
              <text
                x="210"
                y="134"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="10"
                letterSpacing="2"
                fontWeight="600"
                pointerEvents="none"
              >
                9M INTERNAL AVENUE
              </text>
            </svg>
            <div className="blueprint-caption">
              <strong>{currentLayer.title}:</strong> {currentLayer.detail}
            </div>
          </div>

          <div className="blueprint-layers-list">
            {PLOT_LAYERS.map((layer) => (
              <button
                key={layer.id}
                type="button"
                className={`blueprint-layer-btn ${activeLayer === layer.id ? "active" : ""}`}
                onClick={() => setActiveLayer(layer.id)}
              >
                <span className="layer-num-badge">{layer.num}</span>
                <div>
                  <strong>{layer.title}</strong>
                  <span>{layer.detail}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Founders: Umesh Sanga #1, Rakesh Sanga #2 */}
      <section className="section about-owners">
        <SectionTitle
          eyebrow="The Founders"
          title={
            <>
              Family-led.
              <br />
              <em>Clear &amp; Direct.</em>
            </>
          }
        />
        <div className="about-owner-cards reveal">
          <article className="about-owner-card glass-card">
            <div className="about-owner-avatar">US</div>
            <div className="about-owner-info">
              <h3>Umesh Sanga</h3>
              <span className="about-owner-role">Director — Legal &amp; Sanga Bond Writer</span>
              <a href="tel:+919850160159" className="about-owner-phone">
                <Icon name="phone" size={13} />
                <span>+91 98501 60159</span>
              </a>
            </div>
          </article>
          <article className="about-owner-card glass-card">
            <div className="about-owner-avatar">RS</div>
            <div className="about-owner-info">
              <h3>Rakesh Sanga</h3>
              <span className="about-owner-role">Director — Acquisition &amp; Development</span>
              <a href="tel:+919921029149" className="about-owner-phone">
                <Icon name="phone" size={13} />
                <span>+91 99210 29149</span>
              </a>
            </div>
          </article>
        </div>
      </section>

      <section className="section about-projects-snap">
        <div className="about-project-snap-grid reveal">
          <div className="about-project-snap glass-card">
            <span className="snap-badge sold">Delivered · 100% Sold Out</span>
            <h4>Yuvaraj Premium</h4>
            <p>Swaminarayan Gurukul Road, Kumbhari, Solapur.</p>
            <Link to="/projects/yuvaraj-premium" className="snap-link">
              View project <Icon name="arrow" size={13} />
            </Link>
          </div>
          <div className="about-project-snap glass-card upcoming-snap">
            <span className="snap-badge coming">Coming Soon</span>
            <h4>Phase II Development</h4>
            <p>Upcoming N.A.T.P. residential layout in Solapur.</p>
            <a
              href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
                "Hello Siddhanath Properties, I would like to join the waitlist for Phase II.",
              )}`}
              target="_blank"
              rel="noreferrer"
              className="snap-link gold"
            >
              <Icon name="message" size={13} />
              Join Waitlist
            </a>
          </div>
        </div>
      </section>

      <ContactStrip />
    </main>
  );
}

const process = [
  [
    "01",
    "7/12 Records & Title Scrutiny",
    "We trace the property's complete history, family tree, and revenue records to confirm dispute-free ownership before buying.",
  ],
  [
    "02",
    "Town Planning Approvals (N.A.T.P.)",
    "We prepare sanctioned layout maps and secure official Non-Agricultural and Town Planning clearances.",
  ],
  [
    "03",
    "On-Site Road & Utility Construction",
    "We build wide 9-meter internal roads, set up the D.P. transformer, install streetlights, and mark individual plot boundaries.",
  ],
  [
    "04",
    "Clear Boundary Demarcation",
    "Each plot is physically marked with boundary stones and exact dimensions according to the approved government layout.",
  ],
  [
    "05",
    "Bank Loan Ready Documentation",
    "Complete title certificate, search report, and sanction orders are organized for fast housing loan approvals.",
  ],
  [
    "06",
    "Direct Sub-Registrar Registration",
    "We draft the final sale deed through Sanga Bond Writer and complete the registry smoothly at the Solapur Sub-Registrar office.",
  ],
];

function WhyUs() {
  return (
    <main>
      <PageHero
        eyebrow="Our Process"
        title={
          <>
            From Raw Land to Registered Plot:
            <br />
            <em>A Clean, Step-by-Step Process.</em>
          </>
        }
        text="We take the uncertainty out of buying land. Here is how we verify, sanction, build, and register every single plot."
        image={IMAGE.lane}
      />
      <section className="section process-section">
        <SectionTitle
          eyebrow="Six Clear Steps"
          title={
            <>
              How We Deliver
              <br />
              <em>Dispute-Free Plots.</em>
            </>
          }
        />
        <div className="process-list">
          {process.map(([n, title, text]) => (
            <article className="process-row reveal" key={n}>
              <small>{n}</small>
              <h3>{title}</h3>
              <p>{text}</p>
              <Icon name="check" />
            </article>
          ))}
        </div>
      </section>
      <section className="section legal-panel reveal">
        <div>
          <Eyebrow light>In-house advantage</Eyebrow>
          <h2>Development and legal diligence, under one roof.</h2>
        </div>
        <p>
          With Sanga Bond Writer expertise within the leadership, documentation is not an external
          checkpoint. It is part of the development from the outset.
        </p>
      </section>
      <ContactStrip />
    </main>
  );
}

function ProjectCard({ type }: { type: "premium" | "phase" }) {
  const premium = type === "premium";
  return (
    <article className="listing-card reveal">
      <Link
        to={premium ? "/projects/yuvaraj-premium" : "/projects/phase-ii"}
        className="listing-image"
      >
        <img
          src={premium ? IMAGE.road : IMAGE.trees}
          alt={premium ? "Paved road through a green landscape" : "Tree-lined road"}
        />
        <div className="status">{premium ? "Delivered · 100% Sold Out" : "Coming Soon"}</div>
      </Link>
      <div className="listing-copy">
        <small>{premium ? "Delivered development" : "Upcoming development"}</small>
        <h2>{premium ? "Yuvaraj Premium" : "Phase II"}</h2>
        <p>
          {premium
            ? "Swaminarayan Gurukul Road, Kumbhari–Hotagi Road, Solapur."
            : "Expressions of interest are now open."}
        </p>
        <div className="listing-actions-group">
          <ArrowLink to={premium ? "/projects/yuvaraj-premium" : "/projects/phase-ii"}>
            {premium ? "Explore project" : "Project details"}
          </ArrowLink>
          {premium ? (
            <Link to="/projects/yuvaraj-premium#timeline" className="listing-timeline-pill">
              <span>View Work Progress Timeline</span>
              <Icon name="arrow" size={14} />
            </Link>
          ) : (
            <a
              href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
                "Hello Siddhanath Properties, I would like to join the priority waitlist for your upcoming Phase II project in Solapur. Please keep me updated with launch details, layout options, and pricing.",
              )}`}
              target="_blank"
              rel="noreferrer"
              className="listing-timeline-pill"
              style={{
                background: "rgba(184, 150, 88, 0.18)",
                borderColor: "rgba(184, 150, 88, 0.4)",
                color: "var(--forest)",
              }}
            >
              <Icon name="message" size={14} />
              <span>Join the Waitlist on WhatsApp</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <main>
      <PageHero
        eyebrow="Our projects"
        title={
          <>
            Land, developed
            <br />
            <em>with certainty.</em>
          </>
        }
        text="Delivered and upcoming plotted developments in Solapur."
      />
      <section className="section project-listing">
        <div className="listing-label">
          <span>01</span>Delivered
        </div>
        <ProjectCard type="premium" />
        <div className="listing-label upcoming">
          <span>02</span>Upcoming
        </div>
        <ProjectCard type="phase" />
      </section>
    </main>
  );
}

const specs = [
  "30m road-touch",
  "Vastu-aligned plots",
  "9m internal paved roads",
  "D.P. transformer",
  "LED streetlights",
  "Compound wall",
  "Drainage",
  "Landscaped park",
];

interface TimelineStage {
  id: string;
  stageNumber: string;
  phase: string;
  duration: string;
  title: string;
  description: string;
  status: "Completed" | "Delivered";
  image: string;
  imageAlt: string;
  imageCaption: string;
  highlights: string[];
}

const YUVARAJ_TIMELINE: TimelineStage[] = [
  {
    id: "stage-01",
    stageNumber: "01",
    phase: "Stage 01 · Inception & Due Diligence",
    duration: "Month 01 – 02",
    title: "Land Demarcation & Title Clearance",
    description:
      "Initiated with rigorous legal due diligence, title clearance, and total-station surveying. The entire perimeter along Swaminarayan Gurukul Road was verified and enclosed with a precast boundary compound wall.",
    status: "Completed",
    image: "/20260907_121359.jpg",
    imageAlt: "Cleared site perimeter enclosed by precast boundary compound wall",
    imageCaption:
      "Verified site boundary enclosed by precast compound wall along Swaminarayan Gurukul Road.",
    highlights: [
      "100% Clear & marketable title deed verification",
      "Statutory non-agricultural (NA) sanctioning",
      "Electronic total-station contour & perimeter surveying",
    ],
  },
  {
    id: "stage-02",
    stageNumber: "02",
    phase: "Stage 02 · Master Planning",
    duration: "Month 03 – 04",
    title: "Vastu Masterplan & Statutory Sanctions",
    description:
      "Comprehensive architectural town planning optimizing plot dimensions according to Vastu Shastra principles. Every individual plot was given road-touch frontage on wide 9m internal avenues, with dedicated reserves for green parks and civic utilities.",
    status: "Completed",
    image: "/yuvaraj-masterplan.jpeg",
    imageAlt: "Town Planning department sanctioned 3D layout and 80-plot masterplan",
    imageCaption: "Town planning sanctioned 3D masterplan with 80 Vastu-aligned residential plots.",
    highlights: [
      "Town Planning department sanctioned layout",
      "East-West Vastu-aligned individual plot geometry",
      "Designated civic park, green reserve & transformer zone",
    ],
  },
  {
    id: "stage-03",
    stageNumber: "03",
    phase: "Stage 03 · Earthworks & Grading",
    duration: "Month 05 – 07",
    title: "Site Grading, Levelling & Compaction",
    description:
      "Heavy earthmoving machinery deployed for topsoil excavation, cut-and-fill slope grading, and subgrade compaction. Engineered slope contours were shaped across the plot blocks and road corridors to ensure natural rainwater runoff.",
    status: "Completed",
    image: "/20260907_121403.jpg",
    imageAlt: "Levelled plot subgrades and internal road corridor beside the boundary wall",
    imageCaption: "Levelled plot blocks, compacted road corridor, and full-length boundary wall.",
    highlights: [
      "Extensive cut-and-fill site levelling",
      "Heavy vibratory roller compaction for rock-solid subgrade foundation",
      "Engineered plot-level slope graduation for drainage",
    ],
  },
  {
    id: "stage-04",
    stageNumber: "04",
    phase: "Stage 04 · Underground Infrastructure",
    duration: "Month 08 – 10",
    title: "Concealed Drainage & Water Conduits",
    description:
      "Trenching and laying of underground stormwater drainage pipelines with precast inspection chambers. Dedicated water supply pipeline connections and service conduits were embedded alongside each plot.",
    status: "Completed",
    image: "/20260907_121515.jpg.jpeg",
    imageAlt: "Precast drainage chamber and water pipeline installation beside internal road",
    imageCaption:
      "Underground stormwater inspection chamber and plot water pipeline infrastructure.",
    highlights: [
      "Heavy-duty underground stormwater drainage",
      "Direct water connection conduit stubs per plot",
      "Concealed electrical road crossings (no overhead wire clutter)",
    ],
  },
  {
    id: "stage-05",
    stageNumber: "05",
    phase: "Stage 05 · Roads & Boundary Compound",
    duration: "Month 11 – 13",
    title: "9m Paved Internal Roads & D.P. Transformer",
    description:
      "Construction of 9-meter wide paved internal concrete roads framed with precast compound walls and plot markings. A dedicated D.P. electrical transformer and streetlight infrastructure were installed across the layout.",
    status: "Completed",
    image: "/20260907_121453.jpg.jpeg",
    imageAlt: "Finished 9-meter wide internal concrete road with boundary wall and trees",
    imageCaption: "Finished 9-meter wide internal concrete avenue lined with precast walling.",
    highlights: [
      "9m wide smooth paved internal roads",
      "Dedicated D.P. electrical transformer station",
      "Reinforced security perimeter compound wall",
    ],
  },
  {
    id: "stage-06",
    stageNumber: "06",
    phase: "Stage 06 · Landscaping & Handover",
    duration: "Month 14 – 15",
    title: "Entrance Arch, Landscaping & Handover",
    description:
      "Completion of the signature Yuvaraj Premium entrance arch with security gates, avenue tree plantations, LED streetlights, and final physical handover of 100% sold-out plots to buyers with clear title deed registry.",
    status: "Delivered",
    image: "/20260907_121333.jpg",
    imageAlt: "Completed Yuvaraj Premium entrance arch, white gates, and paved avenue",
    imageCaption:
      "Completed Yuvaraj Premium entrance arch, avenue plantations, and 100% sold handover.",
    highlights: [
      "Signature entrance arch with gated security",
      "Avenue tree plantations & LED streetlights throughout",
      "100% sold out & registered possession handover to owners",
    ],
  },
];

function ProjectTimeline({
  onOpenPhoto,
}: {
  onOpenPhoto: (
    photo: { url: string; title: string; caption: string; stage: string },
    allItems?: { url: string; title: string; caption: string; stage: string }[],
    index?: number,
  ) => void;
}) {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const displayedStages =
    activeFilter === "all"
      ? YUVARAJ_TIMELINE
      : YUVARAJ_TIMELINE.filter((s) => s.id === activeFilter);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("visible")),
      { threshold: 0.1 },
    );
    document.querySelectorAll(".timeline-section .reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeFilter]);

  const timelinePhotoList = YUVARAJ_TIMELINE.map((s) => ({
    url: s.image,
    title: s.title,
    caption: s.imageCaption,
    stage: s.phase,
  }));

  return (
    <section id="timeline" className="timeline-section">
      <div className="timeline-inner">
        <div className="timeline-header reveal">
          <Eyebrow>Work in progress · Start to end</Eyebrow>
          <div className="timeline-title-row">
            <h2>
              Project Progress
              <br />
              <em>&amp; Construction Timeline</em>
            </h2>
            <p className="timeline-intro-text">
              A photographic chronological journey showing how Yuvaraj Premium transformed from raw,
              surveyed terrain to a fully infrastructure-ready, delivered plotted community.
            </p>
          </div>

          {/* Stats strip */}
          <div className="timeline-stats-banner">
            <div className="timeline-stat">
              <span className="stat-number">100%</span>
              <span className="stat-label">Delivered &amp; Handed Over</span>
            </div>
            <div className="timeline-stat">
              <span className="stat-number">06</span>
              <span className="stat-label">Execution Phases Completed</span>
            </div>
            <div className="timeline-stat">
              <span className="stat-number">15</span>
              <span className="stat-label">Months Total Execution</span>
            </div>
            <div className="timeline-stat">
              <span className="stat-number">100%</span>
              <span className="stat-label">Clear NA &amp; Sanctioned</span>
            </div>
          </div>

          {/* Filter / Stage selector buttons */}
          <div className="timeline-filter-bar">
            <button
              className={`timeline-filter-pill ${activeFilter === "all" ? "active" : ""}`}
              onClick={() => setActiveFilter("all")}
            >
              All Milestones (6)
            </button>
            {YUVARAJ_TIMELINE.map((stage) => (
              <button
                key={stage.id}
                className={`timeline-filter-pill ${activeFilter === stage.id ? "active" : ""}`}
                onClick={() => setActiveFilter(stage.id)}
              >
                {stage.stageNumber}. {stage.title.split("&")[0].trim()}
              </button>
            ))}
          </div>
        </div>

        <div className="timeline-container">
          <div className="timeline-track" />

          {displayedStages.map((stage, idx) => {
            const isEven = idx % 2 === 0;
            const fullIndex = YUVARAJ_TIMELINE.findIndex((s) => s.id === stage.id);

            const infoCard = (
              <div className="timeline-card reveal" key={`info-${stage.id}`}>
                <div className="timeline-card-header">
                  <span className="timeline-phase-tag">{stage.phase}</span>
                  <span className="timeline-duration">
                    <Icon name="calendar" size={13} />
                    {stage.duration}
                  </span>
                </div>
                <h3 className="timeline-card-title">{stage.title}</h3>
                <p className="timeline-card-desc">{stage.description}</p>
                <div className="timeline-highlights">
                  <div className="highlights-label">Key Milestones Achieved:</div>
                  <ul>
                    {stage.highlights.map((h, hIdx) => (
                      <li key={hIdx}>
                        <Icon name="check" size={14} />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="timeline-card-footer">
                  <span className="timeline-status-badge">
                    <span className="status-dot" />
                    {stage.status === "Delivered" ? "Delivered · 100% Sold" : "Milestone Completed"}
                  </span>
                  <button
                    className="timeline-view-photo-btn"
                    onClick={() =>
                      onOpenPhoto(
                        {
                          url: stage.image,
                          title: stage.title,
                          caption: stage.imageCaption,
                          stage: stage.phase,
                        },
                        timelinePhotoList,
                        fullIndex >= 0 ? fullIndex : 0,
                      )
                    }
                  >
                    <Icon name="zoom" size={14} />
                    <span>Enlarge Photo</span>
                  </button>
                </div>
              </div>
            );

            const photoCard = (
              <div
                className="timeline-media reveal"
                key={`media-${stage.id}`}
                onClick={() =>
                  onOpenPhoto(
                    {
                      url: stage.image,
                      title: stage.title,
                      caption: stage.imageCaption,
                      stage: stage.phase,
                    },
                    timelinePhotoList,
                    fullIndex >= 0 ? fullIndex : 0,
                  )
                }
                role="button"
                tabIndex={0}
                aria-label={`View photo for ${stage.title}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    onOpenPhoto(
                      {
                        url: stage.image,
                        title: stage.title,
                        caption: stage.imageCaption,
                        stage: stage.phase,
                      },
                      timelinePhotoList,
                      fullIndex >= 0 ? fullIndex : 0,
                    );
                  }
                }}
              >
                <div className="timeline-image-wrap">
                  <img src={stage.image} alt={stage.imageAlt} loading="lazy" />
                  <div className="timeline-media-badge">
                    <span>Site Progress Photo</span>
                  </div>
                  <div className="timeline-zoom-overlay">
                    <span className="zoom-circle">
                      <Icon name="zoom" size={20} />
                    </span>
                    <span>Click to expand view</span>
                  </div>
                </div>
                <div className="timeline-media-caption">
                  <small className="caption-phase">{stage.stageNumber} / 06</small>
                  <p>{stage.imageCaption}</p>
                </div>
              </div>
            );

            return (
              <div
                className={`timeline-row ${isEven ? "row-left-info" : "row-right-info"}`}
                key={stage.id}
              >
                {isEven ? (
                  <>
                    <div className="timeline-col col-left">{infoCard}</div>
                    <div className="timeline-node-wrap">
                      <div className="timeline-node">
                        <span>{stage.stageNumber}</span>
                      </div>
                    </div>
                    <div className="timeline-col col-right">{photoCard}</div>
                  </>
                ) : (
                  <>
                    <div className="timeline-col col-left">{photoCard}</div>
                    <div className="timeline-node-wrap">
                      <div className="timeline-node">
                        <span>{stage.stageNumber}</span>
                      </div>
                    </div>
                    <div className="timeline-col col-right">{infoCard}</div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  category: "Roads & Infrastructure" | "Plots & Demarcation" | "Layout & Masterplan";
  description: string;
}

const YUVARAJ_GALLERY: GalleryPhoto[] = [
  {
    id: "gal-01",
    src: "/20260907_121333.jpg",
    title: "9-Meter Internal Asphalt Road & Concrete Curbs",
    category: "Roads & Infrastructure",
    description:
      "Wide paved internal access avenue constructed with solid granular base, asphalt surfacing and finished kerbing.",
  },
  {
    id: "gal-02",
    src: "/yuvaraj-masterplan.jpeg",
    title: "Sanctioned Masterplan Layout & Plot Demarcation",
    category: "Layout & Masterplan",
    description:
      "Official statutory town planning sanctioned layout showing all East-West Vastu-aligned residential plots.",
  },
  {
    id: "gal-03",
    src: "/20260907_121515.jpg.jpeg",
    title: "Delivered Plots with Streetlight Infrastructure",
    category: "Roads & Infrastructure",
    description:
      "Finished internal road network with erected electric poles and clear individual plot boundaries.",
  },
  {
    id: "gal-04",
    src: "/20260907_121500.jpg.jpeg",
    title: "Avenue Perspective & Electrical Transmission",
    category: "Roads & Infrastructure",
    description:
      "Street-level perspective showing overhead utility poles, road margins, and demarcated land holdings.",
  },
  {
    id: "gal-05",
    src: "/20260907_121453.jpg.jpeg",
    title: "Wide Aerial Plot Panorama",
    category: "Plots & Demarcation",
    description:
      "Expansive viewpoint over the completed plotted layout at Swaminarayan Gurukul Road, Solapur.",
  },
  {
    id: "gal-06",
    src: "/20260907_121517.jpg.jpeg",
    title: "Horizontal Plot Vista & Open Sky Horizons",
    category: "Plots & Demarcation",
    description:
      "Clear open plot vistas showing level topography, soil condition, and peaceful neighborhood environs.",
  },
  {
    id: "gal-07",
    src: "/20260907_121351.jpg",
    title: "Development Boundary & Road-Touch Access",
    category: "Roads & Infrastructure",
    description:
      "Direct road-touch frontage providing seamless vehicular ingress and egress from the main Gurukul Road.",
  },
  {
    id: "gal-08",
    src: "/yuvaraj-site-layout.png",
    title: "Detailed Architectural Plot Zoning Plan",
    category: "Layout & Masterplan",
    description:
      "Precise dimensions and survey numbering for individual residential plots and community amenity spaces.",
  },
  {
    id: "gal-09",
    src: "/20260907_121205.jpg",
    title: "Site Entrance & Concrete Survey Milestone Pegs",
    category: "Plots & Demarcation",
    description:
      "Ground-level inspection showing durable corner boundary posts marking individual plot boundaries.",
  },
  {
    id: "gal-10",
    src: "/20260907_121208.jpg",
    title: "Perimeter Demarcation & Plot Alignment",
    category: "Plots & Demarcation",
    description: "Close-up perspective of the surveyed plot lines and graded subgrade foundation.",
  },
  {
    id: "gal-11",
    src: "/20260907_121343.jpg",
    title: "Curb Stones & Stormwater Drainage Channels",
    category: "Roads & Infrastructure",
    description:
      "Precast concrete curbs defining the road margin and side drainage runoff alignment.",
  },
  {
    id: "gal-12",
    src: "/20260907_121359.jpg",
    title: "Open Plot Topography & Tree-Lined Margins",
    category: "Plots & Demarcation",
    description:
      "Natural terrain contours cleared and graded for immediate residential home construction.",
  },
  {
    id: "gal-13",
    src: "/20260907_121403.jpg",
    title: "Internal Infrastructure & Roadway Integration",
    category: "Roads & Infrastructure",
    description:
      "Cross-avenue junction showing internal road connectivity and finished boundaries.",
  },
];

interface LightboxState {
  index: number;
  items: { url: string; title: string; caption: string; stage?: string }[];
}

function ProjectGallery({
  onOpenPhoto,
}: {
  onOpenPhoto: (
    photo: { url: string; title: string; caption: string; stage?: string },
    allItems?: { url: string; title: string; caption: string; stage?: string }[],
    index?: number,
  ) => void;
}) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = [
    "All",
    "Roads & Infrastructure",
    "Plots & Demarcation",
    "Layout & Masterplan",
  ];

  const displayedImages =
    activeCategory === "All"
      ? YUVARAJ_GALLERY
      : YUVARAJ_GALLERY.filter((item) => item.category === activeCategory);

  const galleryPhotoList = YUVARAJ_GALLERY.map((g) => ({
    url: g.src,
    title: g.title,
    caption: g.description,
    stage: g.category,
  }));

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("visible")),
      { threshold: 0.1 },
    );
    document
      .querySelectorAll(".gallery-section-full .reveal")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeCategory]);

  return (
    <section id="gallery" className="gallery-section-full">
      <div className="gallery-inner">
        <div className="gallery-header reveal">
          <Eyebrow>On-site photographic record</Eyebrow>
          <div className="gallery-title-row">
            <div>
              <h2>
                Development
                <br />
                <em>Gallery &amp; Archive</em>
              </h2>
            </div>
            <p className="gallery-intro-text">
              Authentic on-site photographs and sanctioned town-planning blueprints documenting
              every corner of the delivered plotted estate at Swaminarayan Gurukul Road, Solapur.
            </p>
          </div>

          <div className="gallery-filter-bar">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`gallery-filter-pill ${activeCategory === cat ? "active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat === "All" ? `All Photos (${YUVARAJ_GALLERY.length})` : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="gallery-grid">
          {displayedImages.map((item) => {
            const fullIndex = YUVARAJ_GALLERY.findIndex((g) => g.id === item.id);
            return (
              <div
                key={item.id}
                className="gallery-card reveal"
                onClick={() =>
                  onOpenPhoto(
                    {
                      url: item.src,
                      title: item.title,
                      caption: item.description,
                      stage: item.category,
                    },
                    galleryPhotoList,
                    fullIndex >= 0 ? fullIndex : 0,
                  )
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    onOpenPhoto(
                      {
                        url: item.src,
                        title: item.title,
                        caption: item.description,
                        stage: item.category,
                      },
                      galleryPhotoList,
                      fullIndex >= 0 ? fullIndex : 0,
                    );
                  }
                }}
              >
                <div className="gallery-img-container">
                  <img src={item.src} alt={item.title} loading="lazy" />
                  <div className="gallery-overlay">
                    <span className="gallery-zoom-badge">
                      <Icon name="zoom" size={18} />
                    </span>
                    <div className="gallery-overlay-text">
                      <span className="gallery-cat-tag">{item.category}</span>
                      <h4>{item.title}</h4>
                      <p>{item.description}</p>
                    </div>
                  </div>
                </div>
                <div className="gallery-card-caption">
                  <div className="caption-top">
                    <span className="caption-cat">{item.category}</span>
                    <span className="caption-index">
                      {String(fullIndex + 1).padStart(2, "0")} /{" "}
                      {String(YUVARAJ_GALLERY.length).padStart(2, "0")}
                    </span>
                  </div>
                  <h5>{item.title}</h5>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Yuvaraj() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const openPhoto = (
    photo: { url: string; title: string; caption: string; stage?: string },
    allItems?: { url: string; title: string; caption: string; stage?: string }[],
    index?: number,
  ) => {
    const list = allItems && allItems.length > 0 ? allItems : [photo];
    const idx = index !== undefined && index >= 0 ? index : 0;
    setLightbox({ index: idx, items: list });
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!lightbox) return;
    const newIdx = (lightbox.index - 1 + lightbox.items.length) % lightbox.items.length;
    setLightbox({ ...lightbox, index: newIdx });
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!lightbox) return;
    const newIdx = (lightbox.index + 1) % lightbox.items.length;
    setLightbox({ ...lightbox, index: newIdx });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowLeft" && lightbox) {
        const newIdx = (lightbox.index - 1 + lightbox.items.length) % lightbox.items.length;
        setLightbox({ ...lightbox, index: newIdx });
      }
      if (e.key === "ArrowRight" && lightbox) {
        const newIdx = (lightbox.index + 1) % lightbox.items.length;
        setLightbox({ ...lightbox, index: newIdx });
      }
    };
    if (lightbox) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  const currentPhoto = lightbox ? lightbox.items[lightbox.index] : null;

  return (
    <main>
      <PageHero
        eyebrow="Delivered · 100% Sold Out"
        title={
          <>
            Yuvaraj
            <br />
            <em>Premium</em>
          </>
        }
        text="A completed plotted development in Solapur."
        image="/20260907_121333.jpg"
      />

      {/* Quick Navigation Anchor Bar */}
      <nav className="project-anchor-nav" aria-label="Project section links">
        <a href="#overview" className="anchor-pill">
          Overview &amp; Specs
        </a>
        <a href="#timeline" className="anchor-pill active-accent">
          <span>★</span> Work Progress Timeline
        </a>
        <a href="#location" className="anchor-pill">
          Location
        </a>
        <a href="#gallery" className="anchor-pill">
          Gallery &amp; Archive ({YUVARAJ_GALLERY.length})
        </a>
      </nav>

      <section id="overview" className="section project-facts">
        <div className="facts-intro reveal">
          <SectionTitle
            eyebrow="The development"
            title={
              <>
                Planned with intent.
                <br />
                <em>Delivered in full.</em>
              </>
            }
          />
          <p>
            Road-touch access, considered plot alignment and essential infrastructure brought
            together before handover.
          </p>
          <div className="timeline-jump-prompt">
            <a href="#timeline" className="timeline-jump-btn">
              <span>Explore Work Progress Timeline</span>
              <Icon name="arrow" size={14} />
            </a>
          </div>
        </div>
        <div className="spec-grid">
          {specs.map((spec, i) => (
            <div className="spec reveal" key={spec}>
              <small>{String(i + 1).padStart(2, "0")}</small>
              <Icon name="check" />
              <span>{spec}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Alternating Work Progress Timeline with Real Images */}
      <ProjectTimeline onOpenPhoto={openPhoto} />

      <section id="location" className="location-band">
        <div className="reveal">
          <Eyebrow light>Location</Eyebrow>
          <h2>Swaminarayan Gurukul Road</h2>
          <p>
            Kumbhari–Hotagi Road, Solapur
            <br />
            <strong>800m from Akkalkot Highway</strong>
          </p>
        </div>
        <div className="location-mark">
          <span>800</span>
          <small>
            metres from
            <br />
            Akkalkot Highway
          </small>
        </div>
      </section>

      {/* Link to Dedicated Gallery Page */}
      <section className="section project-gallery-link-section">
        <div className="gallery-banner-card glass-card reveal">
          <div>
            <Eyebrow>On-Site Photographic Record</Eyebrow>
            <h3>View All 13 Development & Site Layout Photos</h3>
            <p>
              See high-resolution photos of our 9m internal roads, electric infrastructure,
              sanctioned layout blueprints, and plot boundaries in our dedicated photo gallery.
            </p>
          </div>
          <Link to="/gallery" className="button button-gold">
            <span>Open Gallery & Archive</span>
            <Icon name="arrow" size={16} />
          </Link>
        </div>
      </section>

      <ContactStrip />

      {/* Interactive Lightbox Modal with Next/Prev Controls */}
      {lightbox && currentPhoto && (
        <div
          className="timeline-lightbox"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-top-bar">
              <div className="lightbox-counter">
                <span className="counter-pill">
                  {lightbox.index + 1} / {lightbox.items.length}
                </span>
                {currentPhoto.stage && <span className="stage-pill">{currentPhoto.stage}</span>}
              </div>
              <button
                className="lightbox-close"
                onClick={() => setLightbox(null)}
                aria-label="Close photo preview"
              >
                <Icon name="close" size={20} />
              </button>
            </div>

            <div className="lightbox-media-wrap">
              {lightbox.items.length > 1 && (
                <button
                  className="lightbox-nav-btn btn-prev"
                  onClick={handlePrev}
                  aria-label="Previous image"
                >
                  <Icon name="chevronLeft" size={24} />
                </button>
              )}

              <div className="lightbox-media">
                <img src={currentPhoto.url} alt={currentPhoto.title} />
              </div>

              {lightbox.items.length > 1 && (
                <button
                  className="lightbox-nav-btn btn-next"
                  onClick={handleNext}
                  aria-label="Next image"
                >
                  <Icon name="chevronRight" size={24} />
                </button>
              )}
            </div>

            <div className="lightbox-details">
              <h3>{currentPhoto.title}</h3>
              <p>{currentPhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function InterestForm({ compact = false }: { compact?: boolean }) {
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "");
    const phone = String(data.get("phone") || "");
    const note = String(data.get("message") || "");
    const text = `Hello Siddhanath Properties, I would like to register my interest${name ? `. Name: ${name}` : ""}${phone ? `. Phone: ${phone}` : ""}${note ? `. Message: ${note}` : ""}.`;
    window.open(
      `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };
  return (
    <form className={`interest-form ${compact ? "compact" : ""}`} onSubmit={submit}>
      <label>
        <span>Name</span>
        <input name="name" required placeholder="Your full name" />
      </label>
      <label>
        <span>Phone</span>
        <input name="phone" required type="tel" placeholder="+91" />
      </label>
      {!compact && (
        <label className="full">
          <span>Message</span>
          <textarea name="message" rows={3} placeholder="How can we help?" />
        </label>
      )}
      <button className="button button-gold" type="submit">
        <Icon name="message" />
        Continue on WhatsApp
      </button>
    </form>
  );
}

function PhaseTwo() {
  return (
    <main>
      <section className="coming-hero">
        <img src={IMAGE.trees} alt="Tree-lined road" />
        <div className="hero-overlay" />
        <div className="coming-copy">
          <div className="status">Coming Soon</div>
          <Eyebrow light>Upcoming development</Eyebrow>
          <h1>
            Phase <em>II</em>
          </h1>
          <p>
            Be among the first to receive project updates. Join our priority waitlist on WhatsApp
            for early announcements, floor plans, and preferential pricing.
          </p>
          <div style={{ marginTop: "22px" }}>
            <a
              href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
                "Hello Siddhanath Properties, I would like to join the priority waitlist for your upcoming Phase II project in Solapur. Please keep me updated with launch details, layout options, and pricing.",
              )}`}
              target="_blank"
              rel="noreferrer"
              className="button button-gold"
              style={{ display: "inline-flex", gap: "8px", alignItems: "center" }}
            >
              <Icon name="message" size={15} />
              <span>Join the Waitlist on WhatsApp</span>
            </a>
          </div>
        </div>
        <div className="form-glass reveal">
          <small>Expression of interest</small>
          <h2>Register your interest.</h2>
          <InterestForm compact />
        </div>
      </section>
      <section className="section quiet-section">
        <span>01</span>
        <p>Details will be shared as the development progresses.</p>
        <Link to="/projects">
          Return to all projects <Icon name="arrow" />
        </Link>
      </section>
    </main>
  );
}

const leaders = [
  {
    n: "01",
    name: "Umesh Sanga",
    role: "Director, Legal Due Diligence & Sanga Bond Writer",
    phone: "+91 98501 60159",
    tel: "919850160159",
    areas: [],
  },
  {
    n: "02",
    name: "Rakesh Sanga",
    role: "Director, Land Acquisition & Development",
    phone: "+91 99210 29149",
    tel: "919921029149",
    areas: [],
  },
];

function Leadership() {
  return (
    <main>
      <PageHero
        eyebrow="Our Directors"
        title={
          <>
            Experience on the ground.
            <br />
            <em>Clarity on paper.</em>
          </>
        }
        text="Two complementary disciplines guiding every Siddhanath development."
      />
      <section className="section leadership-list">
        {leaders.map((leader) => (
          <article className="leader-profile reveal" key={leader.name}>
            <div className="profile-monogram">
              <span>
                {leader.name
                  .split(" ")
                  .map((x) => x[0])
                  .join("")}
              </span>
              <small>{leader.n}</small>
            </div>
            <div className="profile-main">
              <small>{leader.role}</small>
              <h2>{leader.name}</h2>
            </div>
            <div className="profile-connect">
              <a href={`tel:+${leader.tel}`} className="phone-number">
                {leader.phone}
              </a>
              <div>
                <a
                  href={`tel:+${leader.tel}`}
                  className="circle-link"
                  aria-label={`Call ${leader.name}`}
                >
                  <Icon name="phone" />
                </a>
                <a
                  href={`https://wa.me/${leader.tel}`}
                  target="_blank"
                  rel="noreferrer"
                  className="circle-link"
                  aria-label={`WhatsApp ${leader.name}`}
                >
                  <Icon name="message" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </section>
      <ContactStrip />
    </main>
  );
}

interface ContactLocationItem {
  id: string;
  label: string;
  name: string;
  address: string;
  city: string;
  tag: string;
  mapQuery: string;
  googleMapsUrl: string;
  directionsUrl: string;
}

const CONTACT_LOCATIONS: ContactLocationItem[] = [
  {
    id: "office",
    label: "Head Office",
    name: "Siddhanath Properties Head Office",
    address: "1486, Daji Peth, Near Ram Mandir & Sanga Bond Writer",
    city: "Solapur, Maharashtra – 413005",
    tag: "Head Office & Legal Registry",
    mapQuery: "1486+Daji+Peth+Solapur+Maharashtra+413005",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=1486+Daji+Peth+Solapur+Maharashtra+413005",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=1486+Daji+Peth+Solapur+Maharashtra+413005",
  },
  {
    id: "site",
    label: "Project Site (Yuvaraj Premium)",
    name: "Yuvaraj Premium Site Location",
    address: "Swaminarayan Gurukul Road, Kumbhari–Hotagi Road",
    city: "Solapur, Maharashtra – 413006 (800m from Akkalkot Highway)",
    tag: "Sanctioned Plotted Development",
    mapQuery: "Swaminarayan+Gurukul+Road+Kumbhari+Solapur+Maharashtra",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Swaminarayan+Gurukul+Road+Kumbhari+Solapur+Maharashtra",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Swaminarayan+Gurukul+Road+Kumbhari+Solapur+Maharashtra",
  },
];

const DIRECTORS_CONTACT = [
  {
    name: "Umesh Sanga",
    role: "Director, Legal Due Diligence & Sanga Bond Writer",
    phone: "+91 98501 60159",
    tel: "919850160159",
    initials: "US",
  },
  {
    name: "Rakesh Sanga",
    role: "Director, Land Acquisition & Development",
    phone: "+91 99210 29149",
    tel: "919921029149",
    initials: "RS",
  },
];

function ContactLocationMap() {
  const [activeId, setActiveId] = useState<string>("office");
  const activeLoc = CONTACT_LOCATIONS.find((loc) => loc.id === activeId) || CONTACT_LOCATIONS[0];

  return (
    <div className="contact-map-wrapper">
      <div className="contact-map-header">
        <div className="contact-map-tabs" role="tablist">
          {CONTACT_LOCATIONS.map((loc) => (
            <button
              key={loc.id}
              type="button"
              role="tab"
              aria-selected={activeId === loc.id}
              className={`contact-map-tab ${activeId === loc.id ? "active" : ""}`}
              onClick={() => setActiveId(loc.id)}
            >
              <Icon name="pin" size={13} />
              <span>{loc.label}</span>
            </button>
          ))}
        </div>
        <a
          href={activeLoc.googleMapsUrl}
          target="_blank"
          rel="noreferrer"
          className="map-fullscreen-link"
          title="Open in Google Maps"
        >
          <span>Open Full Map</span>
          <Icon name="arrow" size={12} />
        </a>
      </div>

      <div className="contact-map-frame-container">
        <iframe
          key={activeLoc.id}
          title={activeLoc.name}
          src={`https://maps.google.com/maps?q=${activeLoc.mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
          width="100%"
          height="320"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          className="contact-map-iframe"
        />
      </div>

      <div className="contact-map-meta">
        <div className="contact-map-address">
          <span className="contact-map-badge">{activeLoc.tag}</span>
          <h4>{activeLoc.name}</h4>
          <p>
            {activeLoc.address}, {activeLoc.city}
          </p>
        </div>
        <a
          href={activeLoc.directionsUrl}
          target="_blank"
          rel="noreferrer"
          className="map-direction-btn"
        >
          <Icon name="pin" size={14} />
          <span>Get Directions</span>
        </a>
      </div>
    </div>
  );
}

function Contact() {
  return (
    <main>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Begin with a<br />
            <em>clear conversation.</em>
          </>
        }
        text="Visit our office in Solapur, call our directors directly or send an enquiry on WhatsApp."
      />
      <section className="section contact-page">
        <div className="contact-details reveal">
          <Eyebrow>Our office</Eyebrow>
          <h2>1486, Daji Peth</h2>
          <p>
            Near Ram Mandir & Sanga Bond Writer
            <br />
            Solapur – 413005, Maharashtra
          </p>

          <div className="contact-directors-block">
            <span className="contact-block-subtitle">Direct Leadership Contacts</span>
            <div className="contact-directors-grid">
              {DIRECTORS_CONTACT.map((director) => (
                <article className="director-contact-card" key={director.name}>
                  <div className="director-card-top">
                    <div className="director-avatar">{director.initials}</div>
                    <div className="director-info">
                      <h4>{director.name}</h4>
                      <span className="director-role">{director.role}</span>
                    </div>
                  </div>
                  <div className="director-actions">
                    <a href={`tel:+${director.tel}`} className="director-action-btn call-btn">
                      <Icon name="phone" size={13} />
                      <span>{director.phone}</span>
                    </a>
                    <a
                      href={`https://wa.me/${director.tel}?text=${encodeURIComponent(
                        `Hello ${director.name}, I am contacting you regarding Siddhanath Properties.`,
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="director-action-btn wa-btn"
                      title={`WhatsApp ${director.name}`}
                    >
                      <Icon name="message" size={13} />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="contact-map-section-block">
            <span className="contact-block-subtitle">Location Visualization</span>
            <ContactLocationMap />
          </div>
        </div>
        <div className="enquiry-panel reveal">
          <small>Enquiry</small>
          <h2>Tell us how we can help.</h2>
          <p>Your message will continue securely on WhatsApp.</p>
          <InterestForm />
        </div>
      </section>
    </main>
  );
}

function IntroVideoModal({ onComplete }: { onComplete: () => void }) {
  const [fading, setFading] = useState(false);
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      return window.innerWidth <= 768;
    }
    return false;
  });
  const videoRef = useRef<HTMLVideoElement>(null);
  const finishedRef = useRef(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleFinish = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setFading(true);
    window.setTimeout(onComplete, 550);
  };

  const handleApplySpeed = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    video.muted = true;
    video.defaultMuted = true;
    video.playbackRate = 2.0;
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Ensure muted/defaultMuted are set directly on the DOM node for mobile Safari/Chrome autoplay
    video.muted = true;
    video.defaultMuted = true;
    video.playbackRate = 2.0;

    let started = false;
    const onPlaying = () => {
      started = true;
      video.playbackRate = 2.0;
    };
    video.addEventListener("playing", onPlaying);

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        handleFinish();
      });
    }

    // Safety fallbacks so a blocked autoplay or network error never leaves a blank overlay
    const stallTimer = window.setTimeout(() => {
      if (!started && video.currentTime === 0) {
        handleFinish();
      }
    }, 3500);

    const maxTimer = window.setTimeout(() => {
      handleFinish();
    }, 7500);

    return () => {
      video.removeEventListener("playing", onPlaying);
      window.clearTimeout(stallTimer);
      window.clearTimeout(maxTimer);
    };
  }, [isMobile]);

  return (
    <div className={`intro-video-overlay ${fading ? "fading-out" : ""}`}>
      <video
        ref={videoRef}
        key={isMobile ? "mobile-intro" : "desktop-intro"}
        src={isMobile ? "/intro_mobile.mp4" : "/intro_video.mp4"}
        autoPlay
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        onLoadedMetadata={handleApplySpeed}
        onPlay={handleApplySpeed}
        onEnded={handleFinish}
        onError={handleFinish}
        className="intro-video-player"
      />
    </div>
  );
}

function Gallery() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const openPhoto = (
    photo: { url: string; title: string; caption: string; stage?: string },
    allItems?: { url: string; title: string; caption: string; stage?: string }[],
    index?: number,
  ) => {
    const items =
      allItems ||
      YUVARAJ_GALLERY.map((g) => ({
        url: g.src,
        title: g.title,
        caption: g.description,
        stage: g.category,
      }));
    const idx = index !== undefined ? index : items.findIndex((i) => i.url === photo.url);
    setLightbox({ items, index: Math.max(0, idx) });
  };

  const currentPhoto = lightbox ? lightbox.items[lightbox.index] : null;

  const handleNext = () => {
    if (!lightbox) return;
    setLightbox({ ...lightbox, index: (lightbox.index + 1) % lightbox.items.length });
  };

  const handlePrev = () => {
    if (!lightbox) return;
    setLightbox({
      ...lightbox,
      index: (lightbox.index - 1 + lightbox.items.length) % lightbox.items.length,
    });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightbox) return;
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightbox]);

  return (
    <main>
      <PageHero
        eyebrow="Development Gallery & Archive"
        title={
          <>
            On-Site Photographic
            <br />
            <em>Record & Masterplans.</em>
          </>
        }
        text="Original photos of our ground development work, 9-meter internal avenues, sanctioned Town Planning blueprints, and demarcated plots in Solapur."
      />

      <ProjectGallery onOpenPhoto={openPhoto} />

      {lightbox && currentPhoto && (
        <div
          className="timeline-lightbox"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-top-bar">
              <div className="lightbox-counter">
                <span className="counter-pill">
                  {lightbox.index + 1} / {lightbox.items.length}
                </span>
                {currentPhoto.stage && <span className="stage-pill">{currentPhoto.stage}</span>}
              </div>
              <button
                className="lightbox-close"
                onClick={() => setLightbox(null)}
                aria-label="Close photo preview"
              >
                <Icon name="close" size={20} />
              </button>
            </div>

            <div className="lightbox-media-wrap">
              {lightbox.items.length > 1 && (
                <button
                  className="lightbox-nav-btn btn-prev"
                  onClick={handlePrev}
                  aria-label="Previous image"
                >
                  <Icon name="chevronLeft" size={24} />
                </button>
              )}

              <div className="lightbox-media">
                <img src={currentPhoto.url} alt={currentPhoto.title} />
              </div>

              {lightbox.items.length > 1 && (
                <button
                  className="lightbox-nav-btn btn-next"
                  onClick={handleNext}
                  aria-label="Next image"
                >
                  <Icon name="chevronRight" size={24} />
                </button>
              )}
            </div>

            <div className="lightbox-details">
              <h3>{currentPhoto.title}</h3>
              <p>{currentPhoto.caption}</p>
            </div>
          </div>
        </div>
      )}

      <ContactStrip />
    </main>
  );
}

function NotFound() {
  return (
    <main className="not-found">
      <Eyebrow>404</Eyebrow>
      <h1>This page is not here.</h1>
      <Link to="/" className="button button-dark">
        Return home <Icon name="arrow" />
      </Link>
    </main>
  );
}

export default function App() {
  const [path, setPath] = useState(window.location.pathname.replace(/\/$/, "") || "/");
  useEffect(() => {
    const update = () => setPath(window.location.pathname.replace(/\/$/, "") || "/");
    window.addEventListener("popstate", update);
    return () => window.removeEventListener("popstate", update);
  }, []);
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 120);
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    document.title = `${routes[path] || "Page"} — Siddhanath Properties`;
  }, [path]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("visible")),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [path]);
  const pages: Record<string, ReactNode> = {
    "/": <Home />,
    "/about": <About />,
    "/why-us": <WhyUs />,
    "/projects": <Projects />,
    "/projects/yuvaraj-premium": <Yuvaraj />,
    "/projects/phase-ii": <PhaseTwo />,
    "/gallery": <Gallery />,
    "/leadership": <Leadership />,
    "/contact": <Contact />,
  };
  const [showIntroVideo, setShowIntroVideo] = useState(true);

  return (
    <div>
      {showIntroVideo && <IntroVideoModal onComplete={() => setShowIntroVideo(false)} />}
      <Header path={path} />
      {pages[path] || <NotFound />}
      <Footer />
      <MobileActions />
    </div>
  );
}
