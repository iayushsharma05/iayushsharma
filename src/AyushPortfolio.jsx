import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  SiBootstrap, SiCplusplus, SiChartdotjs, SiDjango, SiExpress, SiGit,
  SiGithub, SiHtml5, SiJavascript,
  SiMongodb, SiMysql, SiNodedotjs, SiPostman, SiPython, SiReact,
  SiTailwindcss, SiVite, SiCss,
} from "react-icons/si";
import {
  FiArrowDownRight, FiArrowUpRight, FiBookOpen,
  FiCheck, FiChevronUp, FiCode, FiCompass, FiDatabase, FiEye,
  FiExternalLink, FiGlobe, FiLayers, FiMail, FiMapPin, FiMenu, FiMoon,
  FiSend, FiServer, FiSun, FiTerminal, FiX,
} from "react-icons/fi";
import { FiLinkedin } from "react-icons/fi";
import heroimg from "./assets/heroimg.png";
import "./AyushPortfolio.css";

gsap.registerPlugin(ScrollTrigger);

const DATA = {
  name: "Ayush Sharma",
  heroImage: heroimg,
  location: "India",
  email: "iayushsharma05@email.com",
  github: "https://github.com/iayushsharma05",
  linkedin: "https://www.linkedin.com/in/iayushsharma05/",
  bio: "I am a full-stack developer specializing in the MERN stack. I build real-world applications with features like authentication systems, dashboards, and email integrations. I actively share my work on GitHub and engage professionally on LinkedIn.",
  approach: "My approach combines clean architecture with intuitive user experiences. Whether building a billing system, managing complex college workflows, or generating dynamic timetables — I focus on reliability and scalability.",
  projects: [
    {
      id: 1, title: "Invoice Generator System", emoji: "🧾", category: "Fullstack",
      desc: "A full-featured billing system with email delivery, real-time dashboard analytics, and PDF invoice generation. Includes client management and payment tracking.",
      tech: ["React", "Node.js", "Express", "MongoDB", "Nodemailer", "Chart.js"],
      github: "https://github.com/iayushsharma05", live: "#", featured: true,
    },
    {
      id: 2, title: "College Management System", emoji: "🎓", category: "Fullstack",
      desc: "Comprehensive CMS with role-based authentication for admin, staff, and students. Features include attendance tracking, fee management, and exam result portals.",
      tech: ["React", "Node.js", "MongoDB", "JWT", "Express", "Tailwind", "Vercel", "Render"],
      github: "https://github.com/iayushsharma05/", live: "https://ayushprojectcollege.vercel.app/", featured: true,
    },
    {
      id: 3, title: "Timetable Management System", emoji: "📅", category: "Backend",
      desc: "Dynamic timetable generator with auto-conflict detection, class auto-fetching from MongoDB schema, and PDF export. Supports multiple departments and semesters.",
      tech: ["Node.js", "Express", "MongoDB", "React", "Mongoose"],
      github: "https://github.com/iayushsharma05", live: "#", featured: false,
    },
    {
      id: 4, title: "NICT Project", emoji: "🧾", category: "Fullstack",
      desc: "NICT website with contact form Enquiry and email integration using web3form. Built with React, Express, and Tailwind CSS for a responsive design.",
      tech: ["React", "web3form", "Express", "Tailwind CSS", "Vite"],
      github: "https://github.com/iayushsharma05", live: "https://nictchd.vercel.app/", featured: true,
    },
  ],
  certifications: [
    { title: "Diploma In Web Designing", issuer: "NICT Sector-15 Chandigarh", year: "2022", icon: "WEB" },
    { title: "Full Stack Development-MERN Stack", issuer: "NICT Sector-15 Chandigarh", year: "2026", icon: "MERN" },
    { title: "Node.js Backend Development", issuer: "NICT Sector-15 Chandigarh", year: "2026", icon: "JS" },
    { title: "MongoDB Developer Certificate", issuer: "NICT Sector-15 Chandigarh", year: "2026", icon: "DB" },
  ],
  timeline: [
    { year: "2021", title: "Started Coding Journey", desc: "Began learning HTML, CSS & JavaScript fundamentals. Built first static websites.", icon: "01" },
    { year: "2022", title: "Discovered React & Node.js", desc: "Dived deep into Web Development. Built first dynamic web apps with Javascript.", icon: "02" },
    { year: "2022", title: "Database", desc: "Dived deep into the Database Management System.", icon: "03" },
    { year: "2023", title: "First Real-World Projects", desc: "Developed School Website. Learned How Everything Works in the real world.", icon: "04" },
    { year: "2023", title: "MySQL", desc: "Learning Database Management System.", icon: "05" },
    { year: "2023", title: "C/C++", desc: "Learnt C/C++ from College.", icon: "06" },
    { year: "2024", title: "MERN Projects", desc: "Developed Invoice Generator and College Management System. Learned email integrations and dashboard analytics.", icon: "07" },
    { year: "2026", title: "Advanced MERN Applications", desc: "Built complex role-based systems, REST APIs, and integrated third-party services. Active on GitHub.", icon: "08" },
    { year: "2026", title: "Computer Teacher", desc: "Teaching Computer Science and Programming to students at NICT Sector-15 Chandigarh.", icon: "09" },
  ],
};

const EDUCATION = [
  {
    marker: "BCA",
    stage: "BACHELOR OF COMPUTER APPLICATIONS",
    title: "Bachelor of Computer Applications",
    college: "GGDSD College, Sector 32, Chandigarh",
    university: "Panjab University",
    detail: "Building a foundation in computer applications, programming, and software development.",
    icon: FiCode,
  },
  {
    marker: "NOW",
    stage: "POSTGRADUATE · PURSUING",
    title: "Master of Computer Applications",
    college: "Chanakya University, Bengaluru, Karnataka",
    university: "Chanakya University",
    detail: "Currently pursuing postgraduate studies in computer applications.",
    icon: FiBookOpen,
  },
];

const SKILL_CATEGORIES = {
  Frontend: {
    note: "Interfaces, interaction & the browser",
    icon: FiLayers,
    skills: ["React.js", "JavaScript", "HTML", "CSS", "Bootstrap", "Tailwind CSS", "React Router", "Context API"],
  },
  Backend: {
    note: "Application logic & APIs",
    icon: FiServer,
    skills: ["Node.js", "Express.js", "Django", "REST APIs", "JWT Auth", "Nodemailer", "Multer", "bcrypt.js", "CORS"],
  },
  "Programming Languages": {
    note: "The languages behind the work",
    icon: FiCode,
    skills: ["JavaScript", "Python", "Java", "C/C++"],
  },
  Databases: {
    note: "Structured & document data",
    icon: FiDatabase,
    skills: ["MongoDB", "Mongoose ODM", "MySQL"],
  },
  "Tools & Technologies": {
    note: "Building, testing & shipping",
    icon: FiTerminal,
    skills: ["Git", "GitHub", "Postman", "Axios", "dotenv", "Chart.js", "PhotoShop", "Vite"],
  },
};

const SKILL_DETAILS = {
  "React.js": ["UI LIBRARY", "Component-based interfaces with React."],
  JavaScript: ["PROGRAMMING LANGUAGE", "Interactivity and application logic across the stack."],
  HTML: ["MARKUP", "The semantic structure behind web pages."],
  CSS: ["STYLING", "Layout, typography, and responsive visual systems."],
  Bootstrap: ["UI TOOLKIT", "Reusable interface components and layout utilities."],
  "Tailwind CSS": ["CSS FRAMEWORK", "Utility-first styling for custom interface systems."],
  "React Router": ["ROUTING", "Client-side navigation for React applications."],
  "Context API": ["STATE", "Shared application state in React."],
  "Node.js": ["RUNTIME", "JavaScript runtime for server-side applications."],
  "Express.js": ["WEB FRAMEWORK", "HTTP routes and middleware for Node.js."],
  Django: ["WEB FRAMEWORK", "Python framework for building web applications."],
  "REST APIs": ["API DESIGN", "HTTP endpoints for application integrations."],
  "JWT Auth": ["AUTHENTICATION", "Token-based authentication for web applications."],
  Nodemailer: ["EMAIL", "Sending application email from Node.js."],
  Multer: ["FILE HANDLING", "Multipart form data and uploads for Express."],
  "bcrypt.js": ["SECURITY", "Password hashing for application authentication."],
  CORS: ["WEB PLATFORM", "Cross-origin request configuration."],
  Python: ["PROGRAMMING LANGUAGE", "Used across scripting and application development."],
  Java: ["PROGRAMMING LANGUAGE", "Object-oriented programming and application development."],
  "C/C++": ["PROGRAMMING LANGUAGES", "C and C++ fundamentals from college."],
  MongoDB: ["DATABASE", "Document-oriented data storage."],
  "Mongoose ODM": ["DATA MODELING", "Schema-based modeling for MongoDB in Node.js."],
  MySQL: ["DATABASE", "Relational data and database fundamentals."],
  Git: ["VERSION CONTROL", "Tracking changes throughout development."],
  GitHub: ["COLLABORATION", "Hosting and sharing project source code."],
  Postman: ["API TESTING", "Working with and testing API requests."],
  Axios: ["HTTP CLIENT", "Making HTTP requests from JavaScript."],
  dotenv: ["CONFIGURATION", "Managing environment variables in Node.js."],
  "Chart.js": ["DATA VISUALIZATION", "Creating charts for application dashboards."],
  PhotoShop: ["DESIGN TOOL", "Image editing for digital projects."],
  Vite: ["BUILD TOOL", "Development server and production builds for this portfolio."],
};

const ICON_NAMES = {
  "React.js": SiReact,
  JavaScript: SiJavascript,
  HTML: SiHtml5,
  CSS: SiCss,
  Bootstrap: SiBootstrap,
  "Tailwind CSS": SiTailwindcss,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  Python: SiPython,
  "C/C++": SiCplusplus,
  Django: SiDjango,
  MongoDB: SiMongodb,
  MySQL: SiMysql,
  Git: SiGit,
  GitHub: SiGithub,
  Postman: SiPostman,
  "Chart.js": SiChartdotjs,
  Vite: SiVite,
};

const NAV_ITEMS = [
  ["about", "About"], ["skills", "Stack"], ["projects", "Selected work"],
  ["education", "Education"], ["experience", "Journey"], ["certifications", "Credentials"],
];

const IDENTITY_WORDS = [
  "MERN STACK DEVELOPER", "UI / UX ENTHUSIAST", "PROBLEM SOLVER",
  "OPEN-SOURCE CONTRIBUTOR", "FULL-STACK BUILDER",
];

function GithubIcon({ size = 17 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

function SectionHeading({ index, eyebrow, title, accent, copy, light = false }) {
  return (
    <div className={`section-heading${light ? " section-heading--light" : ""} motion-reveal`}>
      <div className="section-heading__meta"><span>{index}</span><span className="section-heading__rule" /><span>{eyebrow}</span></div>
      <h2>{title}<br /><em>{accent}</em></h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

function MagneticLink({ href, children, className = "", ...props }) {
  const ref = useRef(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.matchMedia("(pointer:fine)").matches) return undefined;
    const xTo = gsap.quickTo(element, "x", { duration: .35, ease: "power3.out" });
    const yTo = gsap.quickTo(element, "y", { duration: .35, ease: "power3.out" });
    const move = event => {
      const bounds = element.getBoundingClientRect();
      xTo((event.clientX - bounds.left - bounds.width / 2) * .17);
      yTo((event.clientY - bounds.top - bounds.height / 2) * .23);
    };
    const reset = () => { xTo(0); yTo(0); };
    element.addEventListener("pointermove", move);
    element.addEventListener("pointerleave", reset);
    return () => {
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerleave", reset);
      gsap.killTweensOf(element);
    };
  }, []);

  return <Motion.a ref={ref} href={href} className={className} whileHover={{ scale: 1.035 }} whileTap={{ scale: .97 }} {...props}>{children}</Motion.a>;
}

function usePageExperience(setActiveSection) {
  useEffect(() => {
    const sections = document.querySelectorAll("main section[id]");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { rootMargin: "-34% 0px -56% 0px" });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, [setActiveSection]);

  useLayoutEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return undefined;

    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, anchors: { offset: -82 } });
    const tick = time => lenis.raf(time * 1000);
    const updateScroll = () => ScrollTrigger.update();
    lenis.on("scroll", updateScroll);
    gsap.ticker.add(tick);

    const context = gsap.context(() => {
      gsap.utils.toArray(".motion-reveal").forEach(element => {
        const delay = Number(element.dataset.motionDelay || 0);
        gsap.fromTo(element,
          { autoAlpha: 0, y: 34 },
          {
            autoAlpha: 1, y: 0, duration: .82, delay,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true },
          }
        );
      });

      gsap.to(".hero-portrait", {
        xPercent: -50, yPercent: 12, scale: .94, rotate: -1.6, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
      });
      gsap.to(".hero-orbit", {
        rotate: 15, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
      });
      gsap.to(".hero-atmosphere", {
        yPercent: 16, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
      });
    });

    ScrollTrigger.refresh();
    return () => {
      context.revert();
      gsap.ticker.remove(tick);
      lenis.off("scroll", updateScroll);
      lenis.destroy();
    };
  }, []);
}

function CursorFollower() {
  const cursorRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer:fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const cursor = cursorRef.current;
    if (!cursor) return undefined;

    document.documentElement.classList.add("has-custom-cursor");
    gsap.set(cursor, { xPercent: -50, yPercent: -50 });
    const xTo = gsap.quickTo(cursor, "x", { duration: .17, ease: "power3.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: .17, ease: "power3.out" });
    const move = event => {
      xTo(event.clientX);
      yTo(event.clientY);
      cursor.classList.add("cursor-follower--visible");
      cursor.classList.toggle("cursor-follower--active", Boolean(event.target.closest("a, button, input, textarea")));
    };
    window.addEventListener("pointermove", move, { passive: true });

    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.classList.remove("has-custom-cursor");
      gsap.killTweensOf(cursor);
    };
  }, []);

  return <div className="cursor-follower" ref={cursorRef} aria-hidden="true"><span /></div>;
}

function ScrollProgress() {
  const progressRef = useRef(null);
  useLayoutEffect(() => {
    const setProgress = gsap.quickSetter(progressRef.current, "scaleX");
    const update = () => {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(range > 0 ? window.scrollY / range : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return <div className="scroll-progress" ref={progressRef} aria-hidden="true" />;
}

function Navigation({ theme, onThemeToggle, activeSection, cvOpen }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  useEffect(() => {
    const closeOnEscape = event => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <header className="site-header" aria-hidden={cvOpen || undefined} inert={cvOpen}>
      <nav className="nav-shell page-wrap" aria-label="Main navigation">
        <a className="wordmark" href="#home" aria-label="Ayush Sharma, home">
          <span>AYUSH</span><span className="wordmark-separator">/</span><span>SHARMA</span>
        </a>
        <div className={`nav-links${menuOpen ? " nav-links--open" : ""}`}>
          {NAV_ITEMS.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={activeSection === id ? "nav-link nav-link--active" : "nav-link"} aria-current={activeSection === id ? "location" : undefined} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="nav-connect" href="#contact" onClick={() => setMenuOpen(false)}>Say hello <FiArrowUpRight /></a>
        </div>
        <div className="nav-tools">
          <button className="theme-toggle" type="button" onClick={onThemeToggle} aria-label={`Switch to ${theme === "night" ? "day" : "night"} theme`} title={`Switch to ${theme === "night" ? "day" : "night"} theme`}>
            {theme === "night" ? <FiSun /> : <FiMoon />}
          </button>
          <button className="mobile-toggle" type="button" onClick={() => setMenuOpen(open => !open)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen}>{menuOpen ? <FiX /> : <FiMenu />}</button>
        </div>
      </nav>
    </header>
  );
}

function HeroVisual() {
  const artRef = useRef(null);

  const handlePointerMove = event => {
    if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !artRef.current) return;
    const bounds = artRef.current.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    gsap.to(artRef.current, { rotationX: -y * 9, rotationY: x * 10, duration: .65, ease: "power3.out", overwrite: "auto" });
  };
  const resetPointer = () => {
    if (artRef.current) gsap.to(artRef.current, { rotationX: 0, rotationY: 0, duration: .8, ease: "elastic.out(1,.7)" });
  };

  return (
    <div className="hero-art-scene motion-reveal" data-motion-delay=".18">
      <div className="hero-atmosphere" aria-hidden="true" />
      <div className="hero-art" ref={artRef} onPointerMove={handlePointerMove} onPointerLeave={resetPointer}>
        <div className="hero-orbit hero-orbit--outer" aria-hidden="true"><span /><i /></div>
        <div className="hero-orbit hero-orbit--middle" aria-hidden="true"><span /></div>
        <div className="hero-orbit hero-orbit--inner" aria-hidden="true"><span /></div>
        <div className="hero-art__backdrop" />
          <span className="hero-coordinate">BUILT WITH<br />INTENTION</span>
        <span className="hero-art__index">THE HUMAN<br />BEHIND THE BUILD</span>
        <img src={DATA.heroImage} alt="Ayush Sharma" className="hero-portrait" fetchPriority="high" />
        <span className="tech-float tech-float--react"><SiReact /><span>React</span></span>
        <span className="tech-float tech-float--node"><SiNodedotjs /><span>Node.js</span></span>
        <span className="tech-float tech-float--db"><SiMongodb /><span>MongoDB</span></span>
        <span className="art-cross art-cross--one" aria-hidden="true">✳</span>
        <span className="art-cross art-cross--two" aria-hidden="true">+</span>
      </div>
      <span className="hero-art-caption">A HUMAN-FIRST APPROACH TO FULL-STACK DEVELOPMENT</span>
    </div>
  );
}

function Hero({ onOpenCv }) {
  const prefersReducedMotion = useReducedMotion();
  const entrance = (delay = 0) => prefersReducedMotion
    ? {}
    : { initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { duration: .8, delay, ease: [.22, 1, .36, 1] } };

  return (
    <section className="hero" id="home">
      <div className="hero-grid-paper" aria-hidden="true" />
      <div className="hero-layout page-wrap">
        <div className="hero-copy">
          <Motion.div className="hero-overline" {...entrance(.06)}><span className="live-mark"><i /></span><span>PRODUCTS WITH PURPOSE</span><span className="overline-divider">/</span><span>{DATA.location.toUpperCase()}</span></Motion.div>
          <Motion.h1 className="hero-title" {...entrance(.15)}>
            <span className="title-line">Full-stack</span>
            <span className="title-line title-line--offset"><em>developer.</em></span>
            <span className="title-period">✳</span>
          </Motion.h1>
          <Motion.p className="hero-intro" {...entrance(.28)}>
            I&apos;m <strong>Ayush Sharma</strong> — I build full-stack products that make complex things feel beautifully simple.
          </Motion.p>
          <Motion.div className="hero-cta-row" {...entrance(.4)}>
            <MagneticLink className="cta-primary magnetic" href="#projects"><span>Explore selected work</span><FiArrowDownRight /></MagneticLink>
            <Motion.button className="cta-secondary cv-trigger" type="button" onClick={onOpenCv} whileHover={prefersReducedMotion ? undefined : { scale: 1.035 }} whileTap={prefersReducedMotion ? undefined : { scale: .97 }}>
              <span>Preview my CV</span><FiEye />
            </Motion.button>
          </Motion.div>
          <Motion.div className="hero-footnote" {...entrance(.52)}>
            <span className="hero-footnote__line" />
            <p>Curious mind. <span>Careful craft.</span><br />Full-stack, from idea to interface.</p>
          </Motion.div>
        </div>
        <HeroVisual />
        <span className="hero-vertical-label">A PRACTICE IN BUILDING WITH INTENTION</span>
        <a className="hero-scroll" href="#about"><span>SCROLL TO EXPLORE</span><FiArrowDownRight /></a>
      </div>
      <div className="hero-nameplate" aria-hidden="true"><span>AYUSH SHARMA</span><i>CREATIVE DEVELOPER · 2026</i></div>
    </section>
  );
}

function IdentityMarquee() {
  return (
    <div className="identity-marquee" aria-label="MERN Stack developer, UI and UX enthusiast, problem solver, open-source contributor">
      <span className="sr-only">MERN Stack developer · UI/UX enthusiast · Problem solver · Open-source contributor</span>
      <div className="identity-marquee__track" aria-hidden="true">
        {[0, 1].map(copy => (
          <div className="identity-marquee__group" key={copy}>
            {IDENTITY_WORDS.map(word => <span className="identity-marquee__item" key={word}>{word}<i>✳</i></span>)}
          </div>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="page-wrap">
        <SectionHeading index="01" eyebrow="The person & the practice" title="People first." accent="Pixels second." copy="The best work happens when the detail and the bigger picture both matter." />
        <div className="about-composition">
          <article className="about-statement motion-reveal">
            <span className="about-big-quote" aria-hidden="true">“</span>
            <p>{DATA.bio}</p>
            <p className="about-followup">{DATA.approach}</p>
            <div className="about-signoff"><span className="about-signoff__line" /><span>AYUSH, IN HIS OWN WORDS</span></div>
          </article>
          <aside className="about-aside motion-reveal">
            <div className="about-coordinate"><FiCompass /><span>BASED IN</span><strong>India</strong></div>
            <div className="about-aside__copy">
              <span className="mini-index">A NOTE ON HOW I WORK</span>
              <p>Clear architecture. Human interfaces. The patience to get both right.</p>
              <a className="editorial-link" href="#experience">Trace the path <FiArrowUpRight /></a>
            </div>
          </aside>
        </div>
        <div className="about-ribbon motion-reveal"><span>UI / UX</span><i>✳</i><span>REACT</span><i>✳</i><span>NODE.JS</span><i>✳</i><span>REAL-WORLD PRODUCTS</span><i>✳</i><span>OPEN TO OPPORTUNITY</span></div>
      </div>
    </section>
  );
}

function SkillBadge({ name, index, active, onClick, orbit = false }) {
  const prefersReducedMotion = useReducedMotion();
  const SimpleIcon = ICON_NAMES[name];
  const mark = name === "REST APIs" ? "API"
    : name === "C/C++" ? "C++"
      : name === "JWT Auth" ? "JWT"
        : name === "Context API" ? "CTX"
          : name === "Mongoose ODM" ? "M"
            : name.replace(/[^A-Z0-9]/gi, "").slice(0, 3).toUpperCase();
  return (
    <Motion.button
      layout={!prefersReducedMotion}
      type="button"
      className={`skill-badge${orbit ? ` skill-badge--orbit skill-badge--orbit-${index}` : ""}${active ? " skill-badge--active" : ""}`}
      onClick={() => onClick(name)}
      aria-pressed={active}
      whileHover={prefersReducedMotion ? undefined : { y: -4, scale: 1.035 }}
      whileTap={prefersReducedMotion ? undefined : { scale: .96 }}
      transition={prefersReducedMotion ? { duration: 0 } : { type: "spring", stiffness: 340, damping: 23 }}
    >
      <span className={`skill-badge__icon${SimpleIcon ? "" : " skill-badge__icon--letters"}`}>
        {SimpleIcon ? <SimpleIcon /> : mark}
      </span>
      <span>{name}</span>
      <FiArrowUpRight className="skill-badge__arrow" />
    </Motion.button>
  );
}

function Skills() {
  const [category, setCategory] = useState("Frontend");
  const [selected, setSelected] = useState("React.js");
  const prefersReducedMotion = useReducedMotion();
  const skills = SKILL_CATEGORIES[category].skills;
  const activeCategory = SKILL_CATEGORIES[category];
  const Icon = activeCategory.icon;
  const selectedDetails = SKILL_DETAILS[selected] || ["TECHNOLOGY", "Part of the tools and technologies used in my projects."];

  const changeCategory = nextCategory => {
    setCategory(nextCategory);
    setSelected(SKILL_CATEGORIES[nextCategory].skills[0]);
  };

  return (
    <section className="section skills-section" id="skills">
      <div className="page-wrap">
        <SectionHeading index="02" eyebrow="The technology constellation" title="A stack, not a" accent="scorecard." copy="Explore the tools I use to turn a blank canvas into a working product. No rankings—just the right tools for the job." />
        <div className="skills-experience">
          <div className="skills-visual">
            <div className="skill-orbit" aria-label={`${category} technology constellation`}>
              <div className="skill-orbit__ring skill-orbit__ring--outer" />
              <div className="skill-orbit__ring skill-orbit__ring--inner" />
              <div className="skill-orbit__core"><span>THE<br />STACK</span><i><Icon /></i></div>
              <AnimatePresence mode="popLayout">
                {skills.slice(0, 6).map((skill, index) => (
                  <SkillBadge key={`${category}-${skill}`} name={skill} index={index} active={selected === skill} onClick={setSelected} orbit />
                ))}
              </AnimatePresence>
              <span className="orbit-caption orbit-caption--one">TOOLS IN ORBIT</span>
              <span className="orbit-caption orbit-caption--two">{String(skills.length).padStart(2, "0")} TECHNOLOGIES</span>
            </div>
          </div>
          <div className="skills-content">
            <div className="skill-category-tabs" role="group" aria-label="Skill categories">
              {Object.entries(SKILL_CATEGORIES).map(([name, data]) => {
                const CategoryIcon = data.icon;
                return (
                  <button className={category === name ? "skill-tab skill-tab--active" : "skill-tab"} type="button" key={name} onClick={() => changeCategory(name)} aria-pressed={category === name}>
                    <CategoryIcon /><span>{name}</span><FiArrowUpRight className="skill-tab__arrow" />
                  </button>
                );
              })}
            </div>
            <AnimatePresence mode="wait">
              <Motion.div className="skill-detail" key={selected} initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }} transition={{ duration: prefersReducedMotion ? 0 : .22 }}>
                <span className="skill-detail__type">{selectedDetails[0]}</span>
                <h3>{selected}</h3>
                <p>{selectedDetails[1]}</p>
              </Motion.div>
            </AnimatePresence>
            <div className="skill-collection" aria-label={`${category} skills`}>
              {skills.map((skill, index) => (
                <SkillBadge key={`${category}-list-${skill}`} name={skill} index={index} active={selected === skill} onClick={setSelected} />
              ))}
            </div>
            <span className="skill-category-note">{activeCategory.note}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectArtwork({ project }) {
  return (
    <div className={`project-artwork project-artwork--${project.id}`} aria-label={`${project.title} project preview`} role="img">
      <div className="project-artwork__ambient" />
      <div className="mock-window">
        <div className="mock-window__chrome"><i /><i /><i /><span>{project.id === 1 ? "invoice-studio" : project.id === 2 ? "campus / portal" : project.id === 3 ? "class / planner" : "nict / web"}</span><FiArrowUpRight /></div>
        {project.id === 1 && (
          <div className="mock-invoice">
            <div className="mock-side"><span>IS.</span><i /><i /><i /><i /></div>
            <div className="mock-main">
              <span className="mock-label">WORKSPACE / INVOICES</span>
              <div className="mock-heading">Invoice studio<span>+</span></div>
              <div className="mock-stats"><i /><i /><i /></div>
              <div className="mock-table">{[1, 2, 3].map(row => <span key={row}><i /><i /><b /></span>)}</div>
            </div>
          </div>
        )}
        {project.id === 2 && (
          <div className="mock-campus">
            <div className="mock-campus__header"><span>SD.</span><span>Campus portal</span><FiMenu /></div>
            <span className="mock-label">A CONNECTED CAMPUS</span>
            <div className="mock-campus__roles">{["ADMIN", "STAFF", "STUDENT"].map(role => <i key={role}>{role}<b>↗</b></i>)}</div>
            <div className="mock-campus__blocks"><i /><i /><i /><i /></div>
          </div>
        )}
        {project.id === 3 && (
          <div className="mock-timetable">
            <span className="mock-label">DEPARTMENT / SEMESTER</span>
            <div className="mock-heading">Timetable<span>⌘</span></div>
            <div className="mock-week"><span /><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span></div>
            {[0, 1, 2, 3].map(row => <div className="mock-day" key={row}><span /><i /><i /><i /><i /><i /></div>)}
          </div>
        )}
        {project.id === 4 && (
          <div className="mock-nict">
            <span className="mock-label">NICT / CHANDIGARH</span>
            <div className="mock-nict__title">Make your<br /><em>next move.</em></div>
            <div className="mock-nict__footer"><span>LEARN / BUILD / GROW</span><i>↗</i></div>
          </div>
        )}
      </div>
      <span className="project-artwork__number">0{project.id}</span>
      <span className="project-artwork__spark" aria-hidden="true">✳</span>
    </div>
  );
}

function Projects() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Fullstack", "Backend", "Frontend"];
  const projects = filter === "All" ? DATA.projects : DATA.projects.filter(project => project.category === filter);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="section projects-section" id="projects">
      <div className="page-wrap">
        <SectionHeading index="03" eyebrow="Built, not just imagined" title="Selected" accent="work." copy="A closer look at products built to solve real problems, with care for the system and the person using it." />
        <div className="projects-toolbar">
          <span className="projects-toolbar__count"><span>{String(projects.length).padStart(2, "0")}</span> CASE STUDIES</span>
          <div className="project-filters" role="group" aria-label="Filter projects">
            {filters.map(item => <button type="button" key={item} className={filter === item ? "project-filter project-filter--active" : "project-filter"} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
          </div>
        </div>
        <div className="project-list">
          <AnimatePresence mode="popLayout">
            {projects.map((project, index) => (
              <Motion.article
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: prefersReducedMotion ? 0 : .42, delay: prefersReducedMotion ? 0 : index * .06, layout: { duration: prefersReducedMotion ? 0 : .34 } }}
                className={`project-row project-row--${project.id}`}
                key={project.id}
              >
                <a className="project-row__visual" href={project.live !== "#" ? project.live : project.github} target="_blank" rel="noreferrer" aria-label={`Explore ${project.title}`}>
                  <ProjectArtwork project={project} />
                </a>
                <div className="project-row__info">
                  <div className="project-row__topline"><span>0{project.id} / 04</span><span>{project.category}</span></div>
                  <h3>{project.title}</h3>
                  <p>{project.desc}</p>
                  <div className="project-tech">
                    {project.tech.map(technology => <span key={technology}>{technology}</span>)}
                  </div>
                  <div className="project-actions">
                    <a href={project.github} target="_blank" rel="noreferrer"><GithubIcon /> <span>Source code</span><FiArrowUpRight /></a>
                    {project.live !== "#" && <a href={project.live} target="_blank" rel="noreferrer"><FiExternalLink /><span>Live project</span><FiArrowUpRight /></a>}
                  </div>
                  {project.featured && <span className="project-featured"><i /> FEATURED PROJECT</span>}
                </div>
              </Motion.article>
            ))}
          </AnimatePresence>
          {projects.length === 0 && (
            <div className="project-empty">
              <p>No frontend-only case study yet. Explore the complete project collection instead.</p>
              <button type="button" className="project-filter project-filter--active" onClick={() => setFilter("All")}>Show all projects <FiArrowUpRight /></button>
            </div>
          )}
        </div>
        <a className="projects-outro" href={DATA.github} target="_blank" rel="noreferrer"><span>MORE IN THE REPOSITORY</span><FiArrowUpRight /></a>
      </div>
    </section>
  );
}

function Education() {
  const prefersReducedMotion = useReducedMotion();
  return (
    <section className="section education-section" id="education">
      <div className="page-wrap">
        <SectionHeading index="04" eyebrow="The learning continues" title="Grounded in" accent="curiosity." copy="Two chapters in computer applications. No invented timelines—just where the journey stands." />
        <div className="education-layout">
          <div className="education-intro">
            <span className="education-stamp"><FiBookOpen /><span>ACADEMIC<br />JOURNEY</span></span>
            <p>Learning is part of the work. Here&apos;s the academic path behind it.</p>
            <span className="education-aside-note">CHANDIGARH <i>↗</i> BENGALURU</span>
          </div>
          <div className="education-list">
            <div className="education-spine" />
            {EDUCATION.map((item, index) => {
              const Icon = item.icon;
              return (
                <Motion.article className="education-entry" key={item.marker} initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .3 }} transition={{ duration: prefersReducedMotion ? 0 : .7, delay: prefersReducedMotion ? 0 : index * .13, ease: [.22, 1, .36, 1] }}>
                  <span className={`education-marker${item.marker === "NOW" ? " education-marker--now" : ""}`}>{item.marker}</span>
                  <div className="education-entry__body">
                    <div className="education-entry__head"><span>{item.stage}</span>{item.marker === "NOW" && <span className="pursuing-pill"><i /> IN PROGRESS</span>}</div>
                    <div className="education-title-row"><Icon /><h3>{item.title}</h3></div>
                    <p className="education-institution">{item.college}</p>
                    <p className="education-university">{item.university}</p>
                    <p className="education-description">{item.detail}</p>
                  </div>
                  <span className="education-entry__index">0{index + 1}</span>
                </Motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <div className="page-wrap">
        <SectionHeading index="05" eyebrow="The work between the milestones" title="Built one step" accent="at a time." copy="From first lines of HTML to full-stack applications and the classroom—every chapter added something new." />
        <div className="experience-layout">
          <div className="experience-aside">
            <span className="experience-aside__symbol" aria-hidden="true">↘</span>
            <p>Things learned.<br /><em>Things made.</em><br />Things passed on.</p>
            <span className="mini-index">A RUNNING TIMELINE</span>
          </div>
          <div className="experience-timeline">
            {DATA.timeline.map((item, index) => (
              <article className="experience-entry motion-reveal" key={`${item.year}-${item.title}`}>
                <span className="experience-year">{item.year}</span>
                <span className="experience-node">{item.icon}</span>
                <div className="experience-entry__copy"><span className="mini-index">CHAPTER {String(index + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.desc}</p></div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Certifications() {
  const prefersReducedMotion = useReducedMotion();
  return (
    <section className="section certifications-section" id="certifications">
      <div className="page-wrap">
        <SectionHeading index="06" eyebrow="Proof of practice" title="Qualifications &" accent="certificates." copy="Milestones earned through study and focused practice." />
        <div className="credential-list">
          {DATA.certifications.map((cert, index) => (
            <Motion.article className="credential-row" key={cert.title} initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .3 }} transition={{ duration: prefersReducedMotion ? 0 : .45, delay: prefersReducedMotion ? 0 : index * .07 }}>
              <span className="credential-code">{cert.icon}</span>
              <h3>{cert.title}</h3>
              <span className="credential-issuer">{cert.issuer}</span>
              <span className="credential-year">{cert.year}</span>
              <FiArrowUpRight className="credential-arrow" />
            </Motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const prefersReducedMotion = useReducedMotion();

  const handleSubmit = async event => {
    event.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    try {
      const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();
      if (!accessKey) throw new Error("The contact form is not configured. Please email me directly.");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          name: form.name,
          email: form.email,
          message: form.message,
          subject: `New message from ${form.name} — Portfolio Contact Form`,
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(typeof result.message === "string" ? result.message : `Message could not be sent (HTTP ${response.status}).`);
      }

      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Web3Forms submission failed:", error);
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong. Please try again or email me directly.");
      setStatus("error");
    }
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="page-wrap">
        <div className="contact-composition motion-reveal">
          <div className="contact-copy">
            <div className="section-heading__meta"><span>07</span><span className="section-heading__rule" /><span>THE NEXT CHAPTER</span></div>
            <h2>Good things<br />start with <em>a hello.</em></h2>
            <p>Have a project in mind or want to talk through an opportunity? I&apos;m open to freelance work, full-time roles, and interesting collaborations.</p>
            <a className="contact-email" href={`mailto:${DATA.email}`}><FiMail /><span>{DATA.email}</span><FiArrowUpRight /></a>
            <div className="contact-socials">
              <a href={DATA.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a>
              <a href={DATA.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
              <a href={`mailto:${DATA.email}`} aria-label="Email"><FiMail /></a>
            </div>
            <span className="availability"><i /> AVAILABLE FOR OPPORTUNITIES</span>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form__top"><span>A QUICK NOTE</span><span>NO SPAM. JUST A CONVERSATION.</span></div>
            {status === "sent" && <div className="form-message form-message--success" role="status"><FiCheck /> Message sent — I&apos;ll be in touch soon.</div>}
            {status === "error" && <div className="form-message form-message--error" role="alert">{errorMessage}</div>}
            <label htmlFor="contact-name">YOUR NAME</label>
            <input id="contact-name" name="name" autoComplete="name" placeholder="How should I address you?" required value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} />
            <label htmlFor="contact-email">EMAIL ADDRESS</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="Where can I write back?" required value={form.email} onChange={event => setForm({ ...form, email: event.target.value })} />
            <label htmlFor="contact-message">TELL ME A LITTLE ABOUT IT</label>
            <textarea id="contact-message" name="message" rows="4" placeholder="An idea, a project, a question…" required value={form.message} onChange={event => setForm({ ...form, message: event.target.value })} />
            <Motion.button className="contact-submit" type="submit" disabled={status === "sending"} whileHover={prefersReducedMotion ? undefined : { y: -3 }} whileTap={prefersReducedMotion ? undefined : { scale: .98 }}>
              <span>{status === "sending" ? "SENDING YOUR NOTE…" : "SEND THE NOTE"}</span><FiSend />
            </Motion.button>
          </form>
          <span className="contact-spark" aria-hidden="true">✳</span>
        </div>
      </div>
    </section>
  );
}

function CVPreview({ onClose }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusFrame = window.requestAnimationFrame(() => closeButtonRef.current?.focus({ preventScroll: true }));

    const handleKeyDown = event => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = [...dialogRef.current.querySelectorAll("button:not(:disabled), iframe[tabindex], [href], [tabindex]:not([tabindex='-1'])")];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <Motion.div
      className="cv-overlay"
      role="presentation"
      data-lenis-prevent
      onClick={event => {
        if (event.target === event.currentTarget) onClose();
      }}
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : .22 }}
    >
      <Motion.section
        className="cv-dialog"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cv-preview-title"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 22, scale: .975 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12, scale: .985 }}
        transition={{ duration: prefersReducedMotion ? 0 : .32, ease: [.22, 1, .36, 1] }}
      >
        <div className="cv-dialog__header">
          <div className="cv-dialog__identity">
            <span className="cv-dialog__eyebrow">AYUSH SHARMA <i>/</i> CURRICULUM VITAE</span>
            <h2 id="cv-preview-title">A closer look<span>.</span></h2>
          </div>
          <button className="cv-dialog__close" type="button" ref={closeButtonRef} onClick={onClose} aria-label="Close CV preview">
            <span>CLOSE PREVIEW</span><FiX />
          </button>
        </div>
        <div className="cv-dialog__document">
          <iframe
            src="/CV_iayushsharma05.pdf#view=FitH"
            title="Ayush Sharma CV preview"
            loading="lazy"
            tabIndex="0"
          />
        </div>
      </Motion.section>
    </Motion.div>
  );
}

function Footer({ cvOpen }) {
  return (
    <footer className="site-footer" aria-hidden={cvOpen || undefined} inert={cvOpen}>
      <div className="page-wrap footer-content">
        <a className="footer-wordmark" href="#home">AYUSH <span>/</span> SHARMA</a>
        <span className="footer-caption">DESIGNED WITH INTENTION. BUILT WITH CURIOSITY.</span>
        <div className="footer-links">
          <a href={DATA.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a>
          <a href={DATA.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
          <a href={`mailto:${DATA.email}`} aria-label="Email"><FiMail /></a>
          <a className="footer-top" href="#home">BACK TO TOP <FiChevronUp /></a>
        </div>
        <span className="footer-copyright">© {new Date().getFullYear()} AYUSH SHARMA</span>
      </div>
    </footer>
  );
}

function getInitialTheme() {
  try {
    const storedTheme = window.localStorage.getItem("ayush-portfolio-theme");
    if (storedTheme === "light") return "day";
    if (storedTheme === "dark") return "night";
  } catch {
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "day" : "night";
  }
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "day" : "night";
}

export default function AyushPortfolio() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [activeSection, setActiveSection] = useState("home");
  const [cvOpen, setCvOpen] = useState(false);
  const setActiveSectionCallback = useCallback(section => setActiveSection(section), []);
  const openCv = useCallback(() => setCvOpen(true), []);
  const closeCv = useCallback(() => setCvOpen(false), []);

  usePageExperience(setActiveSectionCallback);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.palette = theme;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute("content", theme === "night" ? "#081722" : "#f3efe9");
    try {
      window.localStorage.setItem("ayush-portfolio-theme", theme === "day" ? "light" : "dark");
    } catch {
      // Theme selection remains available for the current page view.
    }
  }, [theme]);

  return (
    <div className={`site site--${theme}`}>
      <a className="skip-link" href="#main-content" aria-hidden={cvOpen || undefined} tabIndex={cvOpen ? -1 : undefined}>Skip to content</a>
      <ScrollProgress />
      <Navigation theme={theme} onThemeToggle={() => setTheme(current => current === "night" ? "day" : "night")} activeSection={activeSection} cvOpen={cvOpen} />
      <main id="main-content" aria-hidden={cvOpen || undefined} inert={cvOpen}>
        <Hero onOpenCv={openCv} />
        <IdentityMarquee />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Experience />
        <Certifications />
        <Contact />
      </main>
      <Footer cvOpen={cvOpen} />
      <CursorFollower />
      <AnimatePresence>{cvOpen && <CVPreview key="cv-preview" onClose={closeCv} />}</AnimatePresence>
    </div>
  );
}
