import { useEffect, useState } from "react";
import {
  HashRouter,
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useParams,
} from "react-router-dom";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12.04 2a9.83 9.83 0 0 0-8.5 14.76L2 22l5.39-1.41A9.94 9.94 0 1 0 12.04 2Zm0 17.98a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.2.84.85-3.12-.2-.32a8.03 8.03 0 1 1 6.98 3.91Zm4.42-6.05c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.01-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.19-.47-.39-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.51.1.46-.07 1.43-.58 1.63-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 1 8 7 8-7"
      />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M5.1 3.5A2.1 2.1 0 1 1 5.1 7.7a2.1 2.1 0 0 1 0-4.2ZM3.3 9h3.6v11.7H3.3V9Zm5.8 0h3.45v1.6h.05c.48-.91 1.66-1.87 3.42-1.87 3.66 0 4.34 2.41 4.34 5.55v6.42h-3.6V15c0-1.36-.03-3.1-1.9-3.1-1.9 0-2.19 1.48-2.19 3v5.8H9.1V9Z"
      />
    </svg>
  );
}


function BenefitIcon({ type }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  if (type === "direct") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path {...common} d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm8-1a3 3 0 0 0 0-6m5 17v-2a4 4 0 0 0-3-3.87" />
      </svg>
    );
  }

  if (type === "speed") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path {...common} d="m13 2-9 12h8l-1 8 9-12h-8l1-8Z" />
      </svg>
    );
  }

  if (type === "value") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path {...common} d="M12 2v20M17 6.5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    );
  }

  if (type === "record") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path {...common} d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Zm-3.5-10.5 2.2 2.2 4.8-5" />
      </svg>
    );
  }

  if (type === "fullstack") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path {...common} d="M12 15.5A3.5 3.5 0 1 0 12 8a3.5 3.5 0 0 0 0 7.5Zm7.4-3.5a7.4 7.4 0 0 0-.1-1l2-1.6-2-3.4-2.5 1a8.8 8.8 0 0 0-1.8-1L14.6 3h-4L10 6a8.8 8.8 0 0 0-1.8 1l-2.5-1-2 3.4 2 1.6a7.4 7.4 0 0 0 0 2l-2 1.6 2 3.4 2.5-1a8.8 8.8 0 0 0 1.8 1l.6 3h4l.6-3a8.8 8.8 0 0 0 1.8-1l2.5 1 2-3.4-2-1.6c.1-.3.1-.7.1-1Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path {...common} d="M21 12a9 9 0 0 1-15.5 6.2L3 16m0 0v5m0-5h5M3 12A9 9 0 0 1 18.5 5.8L21 8m0 0V3m0 5h-5" />
    </svg>
  );
}

const partnerBenefits = [
  {
    icon: "direct",
    title: "Work Directly With Me",
    description:
      "No account managers or hand-offs. You communicate directly with the person actually building, testing and improving your ecommerce setup.",
  },
  {
    icon: "speed",
    title: "Faster Execution",
    description:
      "Development and marketing decisions move faster because the same person understands both the website and the campaigns driving traffic to it.",
  },
  {
    icon: "value",
    title: "More Value, Less Overhead",
    description:
      "Get hands-on Shopify and performance marketing execution without paying for unnecessary layers of a large agency structure.",
  },
  {
    icon: "record",
    title: "Performance-Led Thinking",
    description:
      "My work is guided by real ecommerce data, with ₹50L+ in Meta ad spend managed and a portfolio-level average ROAS of around 5–6x.",
  },
  {
    icon: "fullstack",
    title: "Development + Growth",
    description:
      "I can work across Shopify, integrations, CRO, tracking and paid acquisition, so technical changes stay connected to business outcomes.",
  },
  {
    icon: "optimize",
    title: "Continuous Improvement",
    description:
      "Launch is not the finish line. I keep reviewing funnels, campaigns and customer behaviour to find the next conversion improvement.",
  },
];

const projects = [
  {
    slug: "babyzone",
    name: "Babyzone",
    initials: "BZ",
    url: "https://babyzone.in/",
    category: "Shopify Development • Performance Marketing",
    summary:
      "A complete ecommerce engagement covering Shopify development, custom theme work, integrations, paid acquisition and conversion optimization.",
    overview:
      "For Babyzone, I have worked across both the storefront and the growth engine. The work includes Shopify setup and ongoing customization, building custom sections and theme functionality, payment and courier integrations, conversion-focused improvements, tracking and Meta advertising.",
    role: "Shopify Development + Performance Marketing",
    responsibilities: [
      "Complete Shopify store setup and ongoing development",
      "Custom sections, snippets and theme modifications",
      "Payment gateway and courier / checkout integrations",
      "Product and collection page improvements",
      "Meta Ads campaign execution and optimization",
      "Pixel, funnel and conversion tracking",
      "Conversion rate optimization across the customer journey",
    ],
    focus: ["Shopify", "Liquid", "Meta Ads", "CRO", "Tracking", "Integrations"],
  },
  {
    slug: "burger-bae",
    name: "Burger Bae",
    initials: "BB",
    url: "https://www.burgerbaeclothing.com/",
    category: "Fashion Ecommerce • Performance Marketing",
    summary:
      "Ecommerce development and growth support for a fashion brand, focused on storefront improvements, campaign execution and customer acquisition.",
    overview:
      "My work with Burger Bae has included website-related ecommerce execution and performance marketing support. The focus is on making the customer journey stronger while using paid acquisition, campaign testing and ongoing optimization to generate revenue.",
    role: "Ecommerce + Paid Acquisition",
    responsibilities: [
      "Shopify website optimization",
      "Campaign setup and execution",
      "Meta Ads prospecting and retargeting",
      "Creative and offer testing support",
      "Conversion-focused website improvements",
      "Funnel and customer acquisition support",
    ],
    focus: ["Shopify", "Meta Ads", "Fashion Ecommerce", "CRO", "Campaigns"],
  },
  {
    slug: "urbanneeds",
    name: "Urbanneeds",
    initials: "UN",
    url: "https://www.urbanneeds.in/",
    category: "Shopify • Ecommerce Growth",
    summary:
      "Shopify management and performance marketing support with an emphasis on conversion improvements, tracking and profitable customer acquisition.",
    overview:
      "For Urbanneeds, I have worked across Shopify management, Meta advertising, reporting and CRO. The objective is to keep website execution and paid traffic aligned so decisions can be made from real performance data.",
    role: "Shopify Management + Meta Ads",
    responsibilities: [
      "Shopify store management and updates",
      "Meta Ads execution and optimization",
      "Conversion-focused page improvements",
      "Tracking and reporting",
      "Funnel analysis",
      "Ongoing ecommerce optimization",
    ],
    focus: ["Shopify", "Meta Ads", "CRO", "Reporting", "Funnels"],
  },
  {
    slug: "bulachey",
    name: "Bulachey",
    initials: "BL",
    url: "https://www.bulachey.com/",
    category: "Shopify Development • Brand Growth",
    summary:
      "Complete ecommerce brand execution covering Shopify development, integrations, marketing setup and paid growth.",
    overview:
      "My work with Bulachey covers the full ecommerce setup rather than a single isolated task. I have worked across Shopify customization, brand setup, marketing integrations and paid acquisition with the goal of building a store that is ready to generate and improve revenue.",
    role: "Complete Ecommerce Brand Setup",
    responsibilities: [
      "Complete Shopify setup",
      "Theme and storefront customization",
      "Marketing and ecommerce integrations",
      "Meta Ads campaign execution",
      "Conversion-focused optimization",
      "Ongoing website and growth improvements",
    ],
    focus: ["Shopify", "Brand Setup", "Meta Ads", "Integrations", "Growth"],
  },
  {
    slug: "club-york",
    name: "Club York",
    initials: "CY",
    url: "https://clubyork.co.in/",
    category: "Shopify • Conversion Optimization",
    summary:
      "Shopify and ecommerce growth work focused on website improvements, merchandising, conversion optimization and digital performance.",
    overview:
      "For Club York, I have worked on Shopify website updates and conversion-focused execution, including merchandising support and ongoing improvements designed to make the store easier to navigate and more effective at converting customers.",
    role: "Shopify + CRO",
    responsibilities: [
      "Shopify website updates",
      "Merchandising and product presentation support",
      "Conversion-focused storefront improvements",
      "Customer journey optimization",
      "Performance marketing support",
      "Ongoing ecommerce improvements",
    ],
    focus: ["Shopify", "Merchandising", "CRO", "Ecommerce", "Growth"],
  },
];

const services = [
  {
    number: "01",
    title: "Shopify Store Development",
    description:
      "Complete Shopify store creation from setup to launch, including structure, navigation, product pages, collection pages, mobile responsiveness and conversion-focused presentation.",
  },
  {
    number: "02",
    title: "Custom Shopify Development",
    description:
      "Custom Shopify Liquid sections, snippets, HTML, CSS and JavaScript changes when standard theme functionality is not enough.",
  },
  {
    number: "03",
    title: "Theme Customization",
    description:
      "Deep customization of existing Shopify themes including layout changes, product cards, banners, filters, menus, promotional sections and responsive design.",
  },
  {
    number: "04",
    title: "Payment & Courier Integrations",
    description:
      "Setup and troubleshooting for payment gateways, COD workflows, prepaid payment options, courier platforms, checkout tools and operational ecommerce integrations.",
  },
  {
    number: "05",
    title: "Meta Ads",
    description:
      "Campaign strategy, prospecting, retargeting, creative testing, budget optimization, scaling and performance analysis focused on ecommerce conversions.",
  },
  {
    number: "06",
    title: "Google Ads",
    description:
      "Paid acquisition campaigns designed to capture high-intent customers and complement Meta advertising for ecommerce brands.",
  },
  {
    number: "07",
    title: "WhatsApp & Email Marketing",
    description:
      "Retention and remarketing flows for abandoned carts, repeat purchases, promotional campaigns and customer engagement.",
  },
  {
    number: "08",
    title: "Conversion Rate Optimization",
    description:
      "Analysis and improvement of landing pages, product pages, funnels, checkout journeys and customer experience to increase conversion rates.",
  },
];

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);

    const pageMeta = {
      "/": {
        title:
          "Vijay Bisht | Shopify Developer & Performance Marketing Specialist",
        description:
          "Portfolio of Vijay Bisht, a Shopify Developer and Performance Marketing Specialist focused on ecommerce development, Meta Ads, CRO and growth.",
      },
      "/about": {
        title: "About | Vijay Bisht",
        description:
          "Learn about Vijay Bisht, his 3+ years of ecommerce experience, Shopify development background, performance marketing work and education.",
      },
      "/services": {
        title: "Services | Vijay Bisht",
        description:
          "Shopify development, custom Liquid sections, integrations, Meta Ads, Google Ads, WhatsApp marketing, email marketing and CRO services.",
      },
      "/projects": {
        title: "Projects | Vijay Bisht",
        description:
          "Explore Shopify development and ecommerce growth projects by Vijay Bisht across Babyzone, Burger Bae, Urbanneeds, Bulachey and Club York.",
      },
      "/experience": {
        title: "Experience | Vijay Bisht",
        description:
          "Professional ecommerce experience of Vijay Bisht across Shopify development, digital marketing, paid acquisition, tracking and CRO.",
      },
      "/contact": {
        title: "Contact | Vijay Bisht",
        description:
          "Contact Vijay Bisht for Shopify development, ecommerce optimization and performance marketing projects.",
      },
    };

    let meta = pageMeta[pathname];

    if (pathname.startsWith("/projects/")) {
      meta = {
        title: "Project Case Study | Vijay Bisht",
        description:
          "Detailed ecommerce case study covering Shopify development, integrations, performance marketing and conversion optimization.",
      };
    }

    if (!meta) {
      meta = pageMeta["/"];
    }

    document.title = meta.title;

    let descriptionTag = document.querySelector('meta[name="description"]');

    if (!descriptionTag) {
      descriptionTag = document.createElement("meta");
      descriptionTag.setAttribute("name", "description");
      document.head.appendChild(descriptionTag);
    }

    descriptionTag.setAttribute("content", meta.description);
  }, [pathname]);

  return null;
}

function Layout({ children, onConnect }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("modal-open", isMobileMenuOpen);
    return () => document.body.classList.remove("modal-open");
  }, [isMobileMenuOpen]);

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <nav className="navbar">
          <Link to="/" className="logo" onClick={closeMenu}>
            Vijay Bisht<span>.</span>
          </Link>

          <div className="nav-links">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/services">Services</NavLink>
            <NavLink to="/projects">Projects</NavLink>
          </div>

          <div className="nav-actions">
            <button
              type="button"
              className="nav-cta desktop-connect"
              onClick={onConnect}
            >
              Let's Connect
            </button>

            <button
              type="button"
              className={`menu-toggle ${isMobileMenuOpen ? "is-open" : ""}`}
              aria-label="Toggle navigation menu"
              onClick={() => setIsMobileMenuOpen((value) => !value)}
            >
              <span></span>
              <span></span>
            </button>
          </div>
        </nav>
      </header>

      {isMobileMenuOpen && (
        <div
          className="mobile-menu-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeMenu();
          }}
        >
          <div className="mobile-menu-panel">
            <p className="mobile-menu-label">NAVIGATION</p>

            <div className="mobile-nav-links">
              <NavLink to="/" onClick={closeMenu}>
                <span>01</span> Home
              </NavLink>
              <NavLink to="/about" onClick={closeMenu}>
                <span>02</span> About
              </NavLink>
              <NavLink to="/services" onClick={closeMenu}>
                <span>03</span> Services
              </NavLink>
              <NavLink to="/projects" onClick={closeMenu}>
                <span>04</span> Projects
              </NavLink>
            </div>

            <button
              type="button"
              className="mobile-connect-button"
              onClick={() => {
                closeMenu();
                onConnect();
              }}
            >
              Let's Connect
            </button>
          </div>
        </div>
      )}

      {children}

      <footer className="footer">
        <Link to="/" className="footer-logo">
          Vijay<span>.</span>
        </Link>

        <p>Shopify Developer & Performance Marketing Specialist</p>

        <Link to="/">Home ↑</Link>
      </footer>
    </>
  );
}

function HomePage({ onConnect }) {
  return (
    <>
      <section className="hero page-shell">
        <div className="hero-content">
          <p className="eyebrow">SHOPIFY • ECOMMERCE • PERFORMANCE MARKETING</p>

          <h1>
            Hi, I'm <span>Vijay Bisht</span>
          </h1>

          <h2>Shopify Developer & Performance Marketing Specialist</h2>

          <p className="intro">
            I build conversion-focused Shopify stores and help ecommerce brands
            scale through custom development, integrations and performance
            marketing.
          </p>

          <div className="hero-stats">
            <div className="stat">
              <strong>₹50L+</strong>
              <span>Meta Ad Spend</span>
            </div>
            <div className="stat">
              <strong>5–6x</strong>
              <span>Average ROAS</span>
            </div>
            <div className="stat">
              <strong>6+</strong>
              <span>Brands Worked With</span>
            </div>
            <div className="stat">
              <strong>3+</strong>
              <span>Years Experience</span>
            </div>
          </div>

          <div className="buttons">
            <Link to="/projects" className="btn primary">
              View My Work
            </Link>

            <button
              type="button"
              className="btn secondary"
              onClick={onConnect}
            >
              Let's Connect
            </button>

            <a
              href="/Vijay_Bisht_CV_1.pdf"
              className="btn text-btn"
              target="_blank"
              rel="noreferrer"
            >
              View Resume ↗
            </a>
          </div>
        </div>

        <div className="hero-card">
          <div className="profile-image-wrapper">
            <img
              src="/Profile.jpg"
              alt="Vijay Bisht"
              className="profile-image"
            />
            <div className="profile-badge">
              <span className="status-dot"></span>
              Available for opportunities
            </div>
          </div>
        </div>
      </section>

      <section className="brands-section">
        <p>BRANDS I'VE WORKED WITH</p>
        <div className="brand-row">
          <span>Babyzone</span>
          <span>Burger Bae</span>
          <span>Urbanneeds</span>
          <span>Bulachey</span>
          <span>Club York</span>
        </div>
      </section>


      <section className="why-home page-shell">
        <div className="why-home-heading">
          <p className="section-label">WHY WORK WITH ME</p>
          <h2>
            A more connected way to <span>build & grow.</span>
          </h2>
          <p>
            You get one person who understands the storefront, the customer
            journey and the marketing performance behind it.
          </p>
        </div>

        <div className="why-home-grid">
          {partnerBenefits.map((benefit, index) => (
            <article className="why-home-card" key={benefit.title}>
              <div className={`why-home-icon why-home-icon-${(index % 2) + 1}`}>
                <BenefitIcon type={benefit.icon} />
              </div>

              <div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="home-cards page-shell">
        <Link to="/about" className="home-link-card">
          <span>01</span>
          <h3>About Me</h3>
          <p>
            My background, approach to ecommerce, education and what makes my
            development + marketing combination different.
          </p>
          <strong>Read More →</strong>
        </Link>

        <Link to="/services" className="home-link-card">
          <span>02</span>
          <h3>Services</h3>
          <p>
            Shopify development, custom sections, integrations, Meta Ads,
            Google Ads, retention marketing and CRO.
          </p>
          <strong>Explore Services →</strong>
        </Link>

        <Link to="/projects" className="home-link-card">
          <span>03</span>
          <h3>Projects</h3>
          <p>
            Explore the ecommerce brands I have worked with and the areas I
            handled across development and growth.
          </p>
          <strong>View Projects →</strong>
        </Link>
      </section>
    </>
  );
}

function PageHero({ label, title, highlight, description }) {
  return (
    <section className="inner-page-hero page-shell">
      <p className="eyebrow">{label}</p>
      <h1>
        {title} <span>{highlight}</span>
      </h1>
      <p>{description}</p>
    </section>
  );
}


function ExpertiseIcon({ type }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  if (type === "shopify") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path {...common} d="M5 8h14l-1 12H6L5 8Zm3 0V6a4 4 0 0 1 8 0v2" />
      </svg>
    );
  }

  if (type === "code") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path {...common} d="m8 9-4 3 4 3m8-6 4 3-4 3m-3-9-2 12" />
      </svg>
    );
  }

  if (type === "theme") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path {...common} d="M4 5h16v14H4V5Zm0 4h16M8 5v4" />
      </svg>
    );
  }

  if (type === "integration") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path {...common} d="M8 3v4m8-4v4M5 7h14v4a7 7 0 0 1-14 0V7Zm7 11v3" />
      </svg>
    );
  }

  if (type === "meta") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path {...common} d="M4 15c2-7 4-9 6-9 3 0 4 11 7 11 1.7 0 2.7-2 3-4 .4-2.6-.7-6-3-6-2.5 0-4.4 3.3-6 6-1.8 3-3.1 5-5 5-2.7 0-3.5-2.3-2-3Z" />
      </svg>
    );
  }

  if (type === "google") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path {...common} d="M4 18 10 5m0 0 5 11m-9-3h11m0 0 3 6" />
      </svg>
    );
  }

  if (type === "whatsapp") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path {...common} d="M20 11.5a8 8 0 0 1-11.7 7L4 20l1.5-4.1A8 8 0 1 1 20 11.5Z" />
        <path {...common} d="M9 8.5c.7 3 2.5 4.8 5.5 5.5" />
      </svg>
    );
  }

  if (type === "email") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path {...common} d="M3 6h18v12H3V6Zm1 1 8 6 8-6" />
      </svg>
    );
  }

  if (type === "cro") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path {...common} d="M4 19V9m6 10V5m6 14v-7m4 7H2" />
      </svg>
    );
  }

  if (type === "tracking") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path {...common} d="M12 3v3m0 12v3m9-9h-3M6 12H3m14.4-5.4-2.1 2.1M8.7 15.3l-2.1 2.1m10.8 0-2.1-2.1M8.7 8.7 6.6 6.6" />
        <circle {...common} cx="12" cy="12" r="4" />
      </svg>
    );
  }

  if (type === "strategy") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path {...common} d="M4 19V5m0 0h8l-2 3 2 3H4m5 8h11m-5-4 5 4-5 4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path {...common} d="M5 4h14v16H5V4Zm4 4h6m-6 4h6m-6 4h4" />
    </svg>
  );
}


function AboutPage() {
  return (
    <>
      <section className="about-hero page-shell">
        <div className="about-hero-copy">
          <p className="eyebrow">ABOUT ME</p>

          <h1>
            I build ecommerce that
            <span> performs.</span>
          </h1>

          <p className="about-lead">
            I'm Vijay Bisht — a Shopify Developer and Performance
            Marketing Specialist based in Ludhiana, India. I work across both
            the technical and growth sides of ecommerce, helping brands build
            better stores, acquire customers and improve conversions.
          </p>

          <div className="about-hero-actions">
            <a
              href="/Vijay_Bisht_CV_1.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn primary"
            >
              View Resume
            </a>

            <Link to="/projects" className="btn secondary">
              Explore My Work
            </Link>
          </div>
        </div>

        <div className="about-portrait-card">
          <img src="/Profile.jpg" alt="Vijay Bisht" />

          <div className="about-portrait-overlay">
            <span className="status-dot"></span>
            <div>
              <strong>Vijay Bisht</strong>
              <small>Shopify + Performance Marketing</small>
            </div>
          </div>
        </div>
      </section>

      <section className="about-intro page-shell">
        <div className="about-intro-title">
          <p className="section-label">WHO I AM</p>
          <h2>
            Not just a developer.
            <br />
            Not just a marketer.
          </h2>
        </div>

        <div className="about-intro-copy">
          <p>
            My work sits at the intersection of Shopify development and
            ecommerce growth. I can build the storefront, customize the theme,
            create custom functionality, integrate the tools a business needs
            and then work on the marketing that actually brings customers to
            that store.
          </p>

          <p>
            That gives me a wider view of ecommerce. When I change a product
            page, checkout flow or landing page, I am not only thinking about
            how it looks — I am thinking about how the traffic behaves, where
            customers drop off and what can improve conversion.
          </p>

          <p>
            Over the last 3+ years, I have worked with multiple ecommerce
            brands across Shopify development, Meta Ads, Google Ads, WhatsApp
            marketing, email marketing, tracking, CRO and ongoing optimization.
          </p>
        </div>
      </section>

      <section className="about-metrics page-shell">
        <article>
          <span>01</span>
          <strong>₹50L+</strong>
          <p>Meta advertising spend managed</p>
        </article>

        <article>
          <span>02</span>
          <strong>5–6x</strong>
          <p>Average ROAS across my ecommerce work</p>
        </article>

        <article>
          <span>03</span>
          <strong>6+</strong>
          <p>Ecommerce brands worked with</p>
        </article>

        <article>
          <span>04</span>
          <strong>3+</strong>
          <p>Years of hands-on ecommerce experience</p>
        </article>
      </section>

      <section className="about-strengths page-shell">
        <div className="about-section-heading">
          <p className="section-label">HOW I WORK</p>
          <h2>One person. Two sides of ecommerce.</h2>
          <p>
            I connect development decisions with marketing performance instead
            of treating them as separate jobs.
          </p>
        </div>

        <div className="about-strength-grid">
          <article>
            <span>DEVELOPMENT</span>
            <h3>Building the storefront</h3>
            <p>
              Shopify setup, Liquid, custom sections, snippets, theme
              customization, HTML, CSS, JavaScript, payment gateways, courier
              integrations and ecommerce apps.
            </p>
          </article>

          <article>
            <span>GROWTH</span>
            <h3>Driving the traffic</h3>
            <p>
              Meta Ads, Google Ads, prospecting, retargeting, campaign
              optimization, WhatsApp marketing and email marketing.
            </p>
          </article>

          <article>
            <span>CONVERSION</span>
            <h3>Improving the customer journey</h3>
            <p>
              CRO, funnel analysis, product page improvements, checkout
              optimization, tracking and solving drop-offs across the journey.
            </p>
          </article>
        </div>
      </section>

      <section className="about-journey page-shell">
        <div className="about-section-heading">
          <p className="section-label">MY JOURNEY</p>
          <h2>Experience & education.</h2>
        </div>

        <div className="about-timeline">
          <article>
            <div className="about-timeline-year">2025 — Present</div>

            <div className="about-timeline-content">
              <span>INDEPENDENT PROJECTS</span>
              <h3>Shopify & Performance Marketing</h3>
              <p>
                Working independently across Shopify development, ecommerce
                optimization, integrations, paid campaigns and CRO for multiple
                consumer brands.
              </p>
            </div>
          </article>

          <article>
            <div className="about-timeline-year">2023 — 2025</div>

            <div className="about-timeline-content">
              <span>BXB SOCIAL PRIVATE LIMITED</span>
              <h3>Shopify & Digital Marketing Specialist</h3>
              <p>
                Built and optimized Shopify storefronts while managing Meta
                Ads, Google Ads, WhatsApp campaigns, email marketing, tracking
                and conversion improvements.
              </p>
            </div>
          </article>

          <article>
            <div className="about-timeline-year">2023</div>

            <div className="about-timeline-content">
              <span>EDUCATION</span>
              <h3>Bachelor of Arts (B.A.)</h3>
              <p>
                Completed my graduation in June 2023 while building practical
                experience in ecommerce, Shopify and digital marketing.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="about-skills page-shell">
        <div className="skills-expertise-heading">
          <p className="section-label">SKILLS & EXPERTISE</p>

          <h2>
            Ecommerce skills built through
            <span> hands-on execution.</span>
          </h2>

          <p>
            A practical toolkit developed over 3+ years of working directly on
            Shopify stores, paid acquisition, tracking and conversion growth.
          </p>

          <strong>12+ Core Ecommerce Capabilities</strong>
        </div>

        <div className="skills-expertise-grid">
          <article className="expertise-card expertise-gold">
            <div className="expertise-icon">
              <ExpertiseIcon type="shopify" />
            </div>
            <h3>Shopify Development</h3>
            <p>Complete store setup, storefront structure and ecommerce execution.</p>
          </article>

          <article className="expertise-card expertise-cyan">
            <div className="expertise-icon">
              <ExpertiseIcon type="code" />
            </div>
            <h3>Shopify Liquid</h3>
            <p>Custom Liquid sections, snippets and dynamic theme functionality.</p>
          </article>

          <article className="expertise-card expertise-gold">
            <div className="expertise-icon">
              <ExpertiseIcon type="theme" />
            </div>
            <h3>Theme Customization</h3>
            <p>Responsive layouts, product pages, collection pages and UI improvements.</p>
          </article>

          <article className="expertise-card expertise-cyan">
            <div className="expertise-icon">
              <ExpertiseIcon type="code" />
            </div>
            <h3>HTML, CSS & JavaScript</h3>
            <p>Front-end customization, styling, interactions and custom functionality.</p>
          </article>

          <article className="expertise-card expertise-gold">
            <div className="expertise-icon">
              <ExpertiseIcon type="integration" />
            </div>
            <h3>Payment & Courier Integrations</h3>
            <p>Payment gateways, COD workflows, checkout tools and logistics integrations.</p>
          </article>

          <article className="expertise-card expertise-cyan">
            <div className="expertise-icon">
              <ExpertiseIcon type="meta" />
            </div>
            <h3>Meta Ads</h3>
            <p>Prospecting, retargeting, campaign optimization and ecommerce scaling.</p>
          </article>

          <article className="expertise-card expertise-gold">
            <div className="expertise-icon">
              <ExpertiseIcon type="google" />
            </div>
            <h3>Google Ads</h3>
            <p>Paid acquisition focused on high-intent ecommerce customers.</p>
          </article>

          <article className="expertise-card expertise-cyan">
            <div className="expertise-icon">
              <ExpertiseIcon type="whatsapp" />
            </div>
            <h3>WhatsApp Marketing</h3>
            <p>Remarketing, promotions, abandoned-cart outreach and customer engagement.</p>
          </article>

          <article className="expertise-card expertise-gold">
            <div className="expertise-icon">
              <ExpertiseIcon type="email" />
            </div>
            <h3>Email Marketing</h3>
            <p>Retention campaigns, repeat purchases and lifecycle communication.</p>
          </article>

          <article className="expertise-card expertise-cyan">
            <div className="expertise-icon">
              <ExpertiseIcon type="cro" />
            </div>
            <h3>Conversion Rate Optimization</h3>
            <p>Product pages, funnels, checkout journeys and conversion-focused testing.</p>
          </article>

          <article className="expertise-card expertise-gold">
            <div className="expertise-icon">
              <ExpertiseIcon type="tracking" />
            </div>
            <h3>Analytics & Tracking</h3>
            <p>Meta Pixel, conversion tracking, funnel data and performance analysis.</p>
          </article>

          <article className="expertise-card expertise-cyan">
            <div className="expertise-icon">
              <ExpertiseIcon type="strategy" />
            </div>
            <h3>Ecommerce Strategy</h3>
            <p>Brand setup, customer journeys, growth planning and continuous optimization.</p>
          </article>
        </div>
      </section>

      <section className="about-closing page-shell">
        <p className="section-label">THE GOAL</p>
        <h2>
          Build better.
          <br />
          Market smarter.
          <br />
          <span>Keep improving.</span>
        </h2>

        <p>
          I like working closely with ecommerce brands where I can understand
          the complete business instead of solving only one isolated task.
        </p>

        <div className="about-closing-actions">
          <Link to="/projects" className="btn primary">
            See My Projects
          </Link>

          <a
            href="mailto:bishtvijay613@gmail.com"
            className="btn secondary"
          >
            Email Me
          </a>
        </div>
      </section>
    </>
  );
}

function ServicesPage() {
  return (
    <>
      <PageHero
        label="SERVICES"
        title="End-to-end"
        highlight="ecommerce execution."
        description="From building the storefront to acquiring and converting customers, I can work across both the technical and growth sides of an ecommerce brand."
      />

      <section className="services-page-grid page-shell">
        {services.map((service) => (
          <article className="service-detail-card" key={service.title}>
            <span>{service.number}</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </section>

      <section className="process-section page-shell">
        <p className="section-label">HOW I WORK</p>
        <h2>Execution without unnecessary layers.</h2>

        <div className="process-grid">
          <div>
            <span>01</span>
            <h3>Understand</h3>
            <p>I first understand the brand, product, customer and current bottleneck.</p>
          </div>
          <div>
            <span>02</span>
            <h3>Build</h3>
            <p>I implement the development, marketing or tracking work required.</p>
          </div>
          <div>
            <span>03</span>
            <h3>Measure</h3>
            <p>I look at real conversion and performance data instead of assumptions.</p>
          </div>
          <div>
            <span>04</span>
            <h3>Optimize</h3>
            <p>I continuously improve the store and campaigns based on what the data shows.</p>
          </div>
        </div>
      </section>
    </>
  );
}

function ProjectsPage() {
  return (
    <>
      <PageHero
        label="SELECTED WORK"
        title="Ecommerce work with"
        highlight="real brands."
        description="A selection of projects where I have worked across Shopify development, integrations, performance marketing, conversion optimization and ongoing revenue growth."
      />

      <section className="case-study-list page-shell">
        {projects.map((project, index) => (
          <article
            className={`case-study-row ${index % 2 ? "case-study-row-reverse" : ""}`}
            key={project.slug}
          >
            <div className="case-study-visual">
              <div className="browser-bar">
                <span></span>
                <span></span>
                <span></span>
                <small>{project.url.replace("https://", "")}</small>
              </div>

              <div className="brand-preview">
                <span className="brand-preview-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="brand-preview-initials">{project.initials}</div>

                <div className="brand-preview-copy">
                  <p>{project.category}</p>
                  <h3>{project.name}</h3>
                </div>
              </div>
            </div>

            <div className="case-study-summary">
              <p className="section-label">CASE STUDY {String(index + 1).padStart(2, "0")}</p>
              <h2>{project.name}</h2>
              <p className="case-study-role">{project.role}</p>
              <p>{project.summary}</p>

              <div className="case-study-tags">
                {project.focus.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              <div className="case-study-actions">
                <Link to={`/projects/${project.slug}`} className="case-study-button">
                  View Case Study →
                </Link>
                <a href={project.url} target="_blank" rel="noreferrer">
                  Live Website ↗
                </a>
              </div>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}

function ProjectCaseStudyPage() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <section className="not-found-page page-shell">
        <p className="section-label">PROJECT NOT FOUND</p>
        <h1>This case study doesn't exist.</h1>
        <Link to="/projects" className="btn primary">
          Back to Projects
        </Link>
      </section>
    );
  }

  return (
    <>
      <section className="project-case-hero page-shell">
        <div>
          <p className="eyebrow">{project.category}</p>
          <h1>{project.name}</h1>
          <p>{project.summary}</p>
        </div>

        <div className="project-case-side">
          <span>MY ROLE</span>
          <strong>{project.role}</strong>

          <span>LIVE WEBSITE</span>
          <a href={project.url} target="_blank" rel="noreferrer">
            Visit {project.name} ↗
          </a>
        </div>
      </section>

      <section className="project-case-preview page-shell">
        <div className="browser-bar">
          <span></span>
          <span></span>
          <span></span>
          <small>{project.url.replace("https://", "")}</small>
        </div>

        <div className="project-case-brand">
          <div>{project.initials}</div>
          <h2>{project.name}</h2>
          <p>{project.role}</p>
        </div>
      </section>

      <section className="project-case-content page-shell">
        <div className="project-case-overview">
          <p className="section-label">PROJECT OVERVIEW</p>
          <h2>What I worked on.</h2>
          <p>{project.overview}</p>
        </div>

        <div className="responsibility-list">
          {project.responsibilities.map((item, index) => (
            <div key={item}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="project-case-performance page-shell">
        <div>
          <p className="section-label">PERFORMANCE CONTEXT</p>
          <h2>Growth decisions backed by real ecommerce experience.</h2>
          <p>
            Individual brand performance can vary by period, budget and
            commercial context. Across my ecommerce work overall, I have
            managed ₹50L+ in Meta ad spend and generated an average ROAS of
            around 5–6x.
          </p>
        </div>

        <div className="portfolio-metrics">
          <div>
            <strong>₹50L+</strong>
            <span>Meta Ad Spend Managed</span>
          </div>
          <div>
            <strong>5–6x</strong>
            <span>Portfolio-Level Avg. ROAS</span>
          </div>
          <div>
            <strong>6+</strong>
            <span>Brands Worked With</span>
          </div>
        </div>
      </section>

      <section className="project-case-next page-shell">
        <p>Explore more work</p>
        <Link to="/projects">All Projects →</Link>
      </section>
    </>
  );
}

function ExperiencePage() {
  return (
    <>
      <PageHero
        label="EXPERIENCE"
        title="My professional"
        highlight="journey."
        description="A hands-on career across Shopify development, ecommerce operations, paid acquisition, tracking and conversion optimization."
      />

      <section className="experience-page page-shell">
        <article className="experience-card">
          <div className="experience-date">Oct 2025 — Present</div>
          <div>
            <p className="section-label">INDEPENDENT PROJECTS</p>
            <h2>Independent Shopify & Performance Marketing</h2>
            <p>
              Working across Shopify development, campaign setup, CRO,
              marketing integrations, tracking and ecommerce growth for
              multiple consumer brands.
            </p>

            <ul>
              <li>Complete Shopify setup and customization</li>
              <li>Custom theme sections and landing pages</li>
              <li>Meta Ads and campaign optimization</li>
              <li>Tracking and funnel analysis</li>
              <li>Conversion-focused website improvements</li>
            </ul>
          </div>
        </article>

        <article className="experience-card">
          <div className="experience-date">Jan 2023 — Sep 2025</div>
          <div>
            <p className="section-label">BXB SOCIAL PRIVATE LIMITED</p>
            <h2>Shopify & Digital Marketing Specialist</h2>
            <p>
              Built and optimized Shopify storefronts while also managing
              performance marketing activities for multiple consumer brands.
            </p>

            <ul>
              <li>Shopify product, collection and landing page development</li>
              <li>Meta Ads and Google Ads management</li>
              <li>WhatsApp and email marketing</li>
              <li>GA4, Meta Pixel and funnel tracking</li>
              <li>Campaign creatives and promotional assets</li>
              <li>Domain, app and ecommerce integration setup</li>
            </ul>
          </div>
        </article>
      </section>
    </>
  );
}

function ContactPage({ onConnect }) {
  return (
    <>
      <PageHero
        label="CONTACT"
        title="Let's build something"
        highlight="that converts."
        description="If you need Shopify development, ecommerce optimization or performance marketing, choose the easiest way to get in touch."
      />

      <section className="contact-page-grid page-shell">
        <button type="button" className="big-contact-card" onClick={onConnect}>
          <span>Start a conversation</span>
          <h2>Let's Connect</h2>
          <strong>WhatsApp • Email • LinkedIn →</strong>
        </button>

        <a
          className="big-contact-card"
          href="/Vijay_Bisht_CV_1.pdf"
          target="_blank"
          rel="noreferrer"
        >
          <span>Professional profile</span>
          <h2>View Resume</h2>
          <strong>Open PDF ↗</strong>
        </a>
      </section>

      <section className="contact-info page-shell">
        <div>
          <span>Email</span>
          <a href="mailto:bishtvijay613@gmail.com">bishtvijay613@gmail.com</a>
        </div>
        <div>
          <span>Phone</span>
          <a href="tel:+917717661385">+91 77176 61385</a>
        </div>
        <div>
          <span>Location</span>
          <p>Ludhiana, India</p>
        </div>
      </section>
    </>
  );
}

function ConnectModal({ onClose }) {
  useEffect(() => {
    document.body.classList.add("modal-open");

    const handleEscape = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  return (
    <div
      className="connect-modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="connect-modal" role="dialog" aria-modal="true">
        <button
          type="button"
          className="modal-close"
          aria-label="Close contact popup"
          onClick={onClose}
        >
          ×
        </button>

        <p className="modal-kicker">LET'S CONNECT</p>
        <h2>How would you like to reach me?</h2>

        <p className="modal-description">
          Choose whichever option is easiest for you. I'll be happy to discuss
          your Shopify or ecommerce project.
        </p>

        <div className="connect-options">
          <a
            className="connect-option whatsapp-option"
            href="https://wa.me/917717661385?text=Hi%20Vijay%2C%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project."
            target="_blank"
            rel="noreferrer"
          >
            <span className="connect-icon"><WhatsAppIcon /></span>
            <span className="connect-copy">
              <strong>WhatsApp</strong>
              <small>Chat with me directly</small>
            </span>
            <span className="connect-arrow">↗</span>
          </a>

          <a
            className="connect-option"
            href="mailto:bishtvijay613@gmail.com?subject=Project%20Enquiry%20from%20Portfolio"
          >
            <span className="connect-icon"><MailIcon /></span>
            <span className="connect-copy">
              <strong>Email</strong>
              <small>bishtvijay613@gmail.com</small>
            </span>
            <span className="connect-arrow">↗</span>
          </a>

          <a
            className="connect-option"
            href="https://www.linkedin.com/in/vijay-bisht-06027b352/"
            target="_blank"
            rel="noreferrer"
          >
            <span className="connect-icon"><LinkedInIcon /></span>
            <span className="connect-copy">
              <strong>LinkedIn</strong>
              <small>Connect professionally</small>
            </span>
            <span className="connect-arrow">↗</span>
          </a>
        </div>
      </div>
    </div>
  );
}

function PortfolioApp() {
  const [isConnectOpen, setIsConnectOpen] = useState(false);

  return (
    <HashRouter>
      <ScrollToTop />

      <main className="page">
        <Layout onConnect={() => setIsConnectOpen(true)}>
          <Routes>
            <Route path="/" element={<HomePage onConnect={() => setIsConnectOpen(true)} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectCaseStudyPage />} />
            <Route path="/experience" element={<ExperiencePage />} />
            <Route path="/contact" element={<ContactPage onConnect={() => setIsConnectOpen(true)} />} />
          </Routes>
        </Layout>

        {isConnectOpen && (
          <ConnectModal onClose={() => setIsConnectOpen(false)} />
        )}
      </main>
    </HashRouter>
  );
}

export default PortfolioApp;
