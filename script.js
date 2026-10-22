// Case studies data
const caseStudies = {
  aio: {
    screenshot: "assets/tools/aio.png",
    category: "Vibe Coding & Web Applications",
    scope: "Flagship Developer Platform",
    services: "Client-Side Engineering, WebAssembly, Security Tools, SEO Utilities",
    duration: "Ongoing · Live",
    title: "AIO.BD",
    description: "A fast, privacy-first, zero-server-upload online utilities hub offering in-browser Python compilation, JSON/SQL formatters, technical SEO analyzers, ATS resume checkers, and productivity calculators.",
    liveUrl: "https://aio.bd",
    visualTitle: "Client-Side Utility Architecture",
    visualSubtitle: "Zero external server storage. 100% in-browser WebAssembly and client-side cryptography.",
    challenge: "Traditional web utilities frequently transmit sensitive user payloads, tokens, passwords, and source code snippets to third-party backend servers, introducing data exfiltration vulnerabilities.",
    approach: "Engineered completely isolated client-side execution loops using WebAssembly (in-browser Python engine) and native Web Crypto APIs. All conversions and parsing run strictly within local device memory."
  },
  blogaio: {
    screenshot: "assets/tools/blogaio.png",
    category: "Vibe Coding & Community Platform",
    scope: "Knowledge Hub & Publication",
    services: "Full-Stack Web Architecture, Markdown Engine, Community Q&A, SEO",
    duration: "Ongoing · Live",
    title: "BLOG.AIO.BD",
    description: "A distraction-free technical publication platform and community forum featuring personalized author handles (blog.aio.bd/@username), verified technical Q&A, and gamified reputation ledgers.",
    liveUrl: "https://blog.aio.bd",
    visualTitle: "High-Signal Knowledge Engine",
    visualSubtitle: "Combating clickbait and algorithmic clutter with high-density engineering essays and peer Q&A.",
    challenge: "Mainstream tech blogging spaces suffer from heavy algorithmic distraction, slow render times, intrusive ad scripts, and lack of verified community problem-solving.",
    approach: "Built a lightweight, responsive editorial architecture with personalized vanity subpaths, clean typography, client-side search indexing, and a transparent technical contribution point ledger."
  },
  klink: {
    screenshot: "assets/tools/klink.png",
    category: "Web Application",
    scope: "Product Engineering",
    services: "Architecture, Frontend, Analytics, Google OAuth",
    duration: "4 Weeks",
    title: "K-Link",
    description: "A secure, modern link management platform with real-time click telemetry, dynamic QR code generation, and Google Authentication integration.",
    liveUrl: "https://klink.kawshik.dev/",
    visualTitle: "Telemetry & Smart URL Architecture",
    visualSubtitle: "Engineered for speed, privacy, and actionable user metrics with zero latency overhead.",
    challenge: "Handling distributed URL redirections while capturing accurate analytics without degrading redirect response times or compromising user privacy.",
    approach: "Leveraged serverless Firestore event triggers, cached URL resolver lookups, and implemented client-side analytics batching for high throughput."
  },
  newsgenai: {
    screenshot: "assets/tools/banglanews.png",
    category: "AI & NLP",
    scope: "Research Prototype",
    services: "Transformers, BanglaT5, Flask, Deep Learning",
    duration: "6 Weeks",
    title: "NewsGenAI",
    description: "Privacy-conscious Bangla news title and abstractive summary generation powered by fine-tuned mT5 and BanglaT5 neural network models.",
    liveUrl: "https://kawshik.dev/BanglaNews-Tittle-and-Summarizer/",
    visualTitle: "Low-Resource Language Summarization",
    visualSubtitle: "Bridging the gap in Bangla NLP through sequence-to-sequence transformer architectures.",
    challenge: "Low-resource languages like Bengali suffer from scarcity of clean, paired summarization datasets and noisy raw text tokenization.",
    approach: "Constructed curated Bengali news corpora, fine-tuned BanglaT5 with customized cross-entropy loss, and exposed model inference via an optimized Flask service."
  },
  portscanner: {
    screenshot: "assets/tools/portscanner.png",
    category: "Cybersecurity",
    scope: "Network Reconnaissance Tool",
    services: "Python, Socket API, Multi-Threading, Streamlit",
    duration: "3 Weeks",
    title: "Web Port Scanner",
    description: "High-speed multi-threaded network scanner with URL and IP normalization, intelligent timeout handling, banner grabbing, and live scan telemetry.",
    liveUrl: "https://port-scan.streamlit.app/",
    visualTitle: "Concurrent Network Reconnaissance",
    visualSubtitle: "Streamlining attack surface mapping and port enumeration for penetration testers and sysadmins.",
    challenge: "Synchronous port scanning against large target ranges is slow and often causes thread starvation or socket leaks on web servers.",
    approach: "Implemented non-blocking concurrent worker pools using Python's socket interface with auto-rate-limiting, robust IP sanitization, and an interactive Streamlit UI."
  },
  hellodr: {
    screenshot: "assets/tools/hellodr.png",
    category: "Full-Stack Web & Telehealth",
    scope: "Digital Healthcare Platform",
    services: "PHP, MySQL, JavaScript, Role-Based Access Control",
    duration: "Completed · Live",
    title: "HelloDr",
    description: "A secure virtual healthcare platform bridging patient-physician interactions, appointment scheduling, digital prescriptions, and health record management.",
    liveUrl: "https://kawshik-ornob8.github.io/Hello-Dr/",
    visualTitle: "Patient-Centric Telemedicine Portal",
    visualSubtitle: "Ensuring confidential, responsive, and seamless virtual doctor appointments.",
    challenge: "Designing intuitive flows for users with varying technical literacy while securing sensitive medical records and prescription documents.",
    approach: "Built role-based access control (RBAC) schemas, encrypted medical file storage, responsive consultation dashboards, and instant appointment notification dispatchers."
  },
  ecosense: {
    screenshot: "assets/tools/ecosense.png",
    category: "IoT & Hardware",
    scope: "Smart Environmental Telemetry",
    services: "ESP32, C++, ThingSpeak, MQTT Sensors",
    duration: "4 Weeks",
    title: "EcoSense Monitor",
    description: "Microcontroller-based telemetry system monitoring soil moisture, water levels, combustible gas, and motion with cloud telemetry via ThingSpeak and automated threshold alerts.",
    liveUrl: "https://kawshik.dev/IoT-Environmental-Monitoring-System/",
    visualTitle: "Multi-Sensor Environmental Telemetry",
    visualSubtitle: "Real-time edge sensing and cloud alerting for agricultural and home safety applications.",
    challenge: "Unstable sensor readings due to analog noise, power fluctuations, and edge-to-cloud connection drops in rural or outdoor deployments.",
    approach: "Implemented Kalman filtering algorithms on ESP32 firmware, sleep-cycle power optimization, and resilient ThingSpeak MQTT payload retries."
  },
  euzaar: {
    screenshot: "assets/tools/euzaar.png",
    category: "Full-Stack Web",
    scope: "Multi-Vendor E-Commerce",
    services: "PHP, MySQL, JavaScript, Payment Gateways",
    duration: "6 Weeks",
    title: "Euzaar",
    description: "A scalable multi-vendor e-commerce marketplace engineered around smooth buyer-seller journeys, vendor storefronts, real-time inventory management, and payment checkout.",
    liveUrl: "https://kawshik.dev/EUZAAR/",
    visualTitle: "Multi-Vendor Commerce Infrastructure",
    visualSubtitle: "Robust transaction flows, automated commission calculations, and real-time inventory sync.",
    challenge: "Preventing race conditions during simultaneous inventory purchases and maintaining clean isolation between distinct vendor storefronts.",
    approach: "Implemented ACID-compliant transactional database locking in MySQL, responsive customer portals, and a centralized admin analytics console."
  },
  kimg: {
    screenshot: "assets/tools/kimg.png",
    category: "Vibe Coding & Media Tools",
    scope: "Client-Side Image Engine",
    services: "HTML5 Canvas, File System API, WebP/HEIC Transcoding",
    duration: "Live Product",
    title: "K-Img Converter",
    description: "A fast, free in-browser image optimization and conversion suite supporting JPG, PNG, WEBP, HEIC, and vector formats with zero file uploads and complete client-side privacy.",
    liveUrl: "https://kimg.kawshik.dev/",
    visualTitle: "In-Browser Image Processing",
    visualSubtitle: "Zero cloud uploads. Zero bandwidth latency. 100% device-level pixel transformation.",
    challenge: "Most online image converters require sending private photos to remote servers, causing privacy liabilities and slow upload/download bottlenecks.",
    approach: "Utilized HTML5 OffscreenCanvas, Web Workers, and WebAssembly decoders to perform multi-format transcoding directly inside the client's web browser."
  },
  spellstrike: {
    screenshot: "assets/tools/spellstrike.png",
    category: "Vibe Coding & EdTech Game",
    scope: "Gamified IELTS Audio Trainer",
    services: "Web Audio API, Speech Synthesis, Realtime Leaderboard, CSS Animation",
    duration: "Live Product",
    title: "SpellStrike",
    description: "A fast-paced IELTS spelling battle game where players listen to authentic pronunciations, type under countdown pressure, and compete against global learners on real-time leaderboards.",
    liveUrl: "https://spellstrike.kawshik.dev/",
    visualTitle: "Auditory Spelling Battle Engine",
    visualSubtitle: "Combining Web Audio synthesis with reactive game loops for rapid vocabulary acquisition.",
    challenge: "Traditional IELTS spelling practice is monotonous, leading to low retention of commonly misspelled academic words.",
    approach: "Built an arcade-style auditory loop with progressive difficulty curves, streak multipliers, and instant phonetic error analysis."
  },
  spelldao: {
    screenshot: "assets/tools/spelldao.png",
    category: "Vibe Coding & Web3 Experience",
    scope: "Developer Spelling Drill",
    services: "Web3 Aesthetic UI, Phonetics Engine, Audio Feedback",
    duration: "Live Product",
    title: "SPELLDAO",
    description: "A professional Web3-styled spelling mastery drill application designed for developers and competitive spellers to achieve English phonetic and lexical precision.",
    liveUrl: "https://spelldao.kawshik.dev/",
    visualTitle: "Cyberpunk Phonetic Mastery",
    visualSubtitle: "Precision drills presented in a high-contrast terminal and decentralized aesthetic.",
    challenge: "Creating an engaging spelling environment tailored to technical users and developers who prefer keyboard-first, distraction-free interfaces.",
    approach: "Designed a keyboard-first navigation model with instant auditory cues, haptic-style micro-interactions, and high-frequency word frequency lists."
  },
  aioqr: {
    screenshot: "assets/tools/aioqr.png",
    category: "Vibe Coding & Branding Utilities",
    scope: "Vector QR Code Studio",
    services: "SVG Vector Generator, Canvas Stenciling, Multi-Format Export",
    duration: "Live Product",
    title: "Premium QR Code Studio",
    description: "A versatile QR generator for URLs, WiFi configurations, vCards, and SMS with real-time gradient styling, custom logo embedding, and crisp vector SVG/PNG export.",
    liveUrl: "https://qr.aio.bd/",
    visualTitle: "Vector QR Generation Studio",
    visualSubtitle: "Sub-millisecond matrix calculation with custom logo stencils and lossless SVG output.",
    challenge: "Generating scannable QR codes that maintain strict Reed-Solomon error correction even after custom logos and gradients are placed over data modules.",
    approach: "Implemented high-level error correction level H (30% redundancy) with automatic contrast validation to guarantee instant scannability on all mobile camera sensors."
  },
  deadhead: {
    screenshot: "assets/tools/deadhead-ecommerce.png",
    category: "Full-Stack Web & Django",
    scope: "Production E-Commerce Platform",
    services: "Django, Python, Bootstrap, SQLite, JavaScript, HTML5/CSS3",
    duration: "Completed · Open Source",
    title: "DeadHead's E-Commerce",
    description: "A full-stack responsive e-commerce web application engineered with Django framework and SQLite. Features user authentication, complete CRUD product catalog, shopping cart, order checkout, and mobile-friendly responsive layout.",
    liveUrl: "https://github.com/kawshik-ornob8/DeadHead-s-Ecommerce-Website",
    visualTitle: "Django MVC E-Commerce Architecture",
    visualSubtitle: "Clean full-stack separation of models, views, templates, and persistent SQLite database state.",
    challenge: "Building a cohesive e-commerce workflow with reliable product CRUD operations, relational schema modeling, and responsive layout across diverse screen resolutions.",
    approach: "Leveraged Django's robust ORM and authentication system, integrated Bootstrap grid layouts for mobile responsiveness, and implemented structured CRUD views with secure session state."
  },
  kmcash: {
    screenshot: "assets/tools/kmcash.png",
    category: "Fintech & Mobile UI/UX",
    scope: "Digital Wallet & Money Transfer App",
    services: "Adobe XD, Mobile UI/UX Design, FinTech Architecture, User Journey Mapping",
    duration: "Completed · Prototype",
    title: "KMCash",
    description: "A user-friendly online money transfer and digital wallet application designed for instant peer-to-peer transfers, utility bill payments (electricity, gas, transit, tickets), multi-card management, and transaction ledgers.",
    liveUrl: "https://xd.adobe.com/view/704c264d-87e8-4fcc-975d-05479ea881e9-251f/",
    visualTitle: "High-Fidelity FinTech Design Architecture",
    visualSubtitle: "Streamlined financial transactions, security-first authentication flows, and multi-service utility management.",
    challenge: "Designing a frictionless mobile wallet experience that clearly separates personal accounts, card management, and high-frequency bill payments without visual clutter.",
    approach: "Constructed comprehensive high-fidelity design systems and interactive prototypes in Adobe XD, featuring PIN reset recovery workflows, recent transaction summaries, and contactless card toggles."
  }
};

const customBrandIcons = {
  github: '<svg class="w-full h-full fill-current" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>',
  linkedin: '<svg class="w-full h-full fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28z"/></svg>'
};

function renderCustomBrandIcons() {
  document.querySelectorAll('[data-lucide="github"]').forEach(el => {
    el.innerHTML = customBrandIcons.github;
  });
  document.querySelectorAll('[data-lucide="linkedin"]').forEach(el => {
    el.innerHTML = customBrandIcons.linkedin;
  });
}

let currentCaseStudyKey = 'aio';

// DOM Ready
document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) {
    lucide.createIcons();
  }
  renderCustomBrandIcons();
  
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Setup motion animations
  setupHeroParallax();
  setupExperienceHover();
  setupScrollReveal();
});

// ==================== MOBILE NAVIGATION TOGGLE ====================
function toggleMobileMenu() {
  const menu = document.getElementById("mobile-menu");
  const iconBars = document.getElementById("menu-icon-bars");
  const iconClose = document.getElementById("menu-icon-close");

  if (!menu) return;

  const isOpen = menu.classList.contains("open");
  if (isOpen) {
    menu.classList.remove("open");
    iconBars.classList.remove("hidden");
    iconClose.classList.add("hidden");
  } else {
    menu.classList.add("open");
    iconBars.classList.add("hidden");
    iconClose.classList.remove("hidden");
  }

  if (window.lucide) {
    lucide.createIcons();
  }
  renderCustomBrandIcons();
}

// Mobile photo tap reveal color
function toggleMobilePhotoColor(container) {
  const colorImg = container.querySelector(".mobile-color-img");
  if (!colorImg) return;
  const isColor = colorImg.classList.contains("opacity-100");
  if (isColor) {
    colorImg.classList.remove("opacity-100");
    colorImg.classList.add("opacity-0");
  } else {
    colorImg.classList.remove("opacity-0");
    colorImg.classList.add("opacity-100");
  }
}

// ==================== MOTION ANIMATION: 3D HERO PARALLAX (Desktop) ====================
function setupHeroParallax() {
  const heroStage = document.getElementById("hero-stage");
  const portraitInner = document.getElementById("hero-portrait");

  if (!heroStage || !portraitInner) return;

  // Only apply 3D tilt on devices with mouse pointer
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let bounds = heroStage.getBoundingClientRect();
    window.addEventListener("resize", () => {
      bounds = heroStage.getBoundingClientRect();
    });

    heroStage.addEventListener("mousemove", (e) => {
      const mouseX = e.clientX - bounds.left;
      const mouseY = e.clientY - bounds.top;

      // Normalize between -1 and 1
      const xPct = (mouseX / bounds.width - 0.5) * 2;
      const yPct = (mouseY / bounds.height - 0.5) * 2;

      // Max 8 deg rotation, 10px translation
      const rotY = xPct * 8;
      const rotX = -yPct * 6;
      const transX = xPct * 7;

      portraitInner.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateX(${transX}px) translateZ(12px)`;
    });

    heroStage.addEventListener("mouseleave", () => {
      portraitInner.style.transition = "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)";
      portraitInner.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateX(0px) translateZ(0px)";

      setTimeout(() => {
        portraitInner.style.transition = "transform 0.15s ease-out";
      }, 600);
    });
  }
}

// ==================== MOTION ANIMATION: SCROLL REVEAL & PARALLAX SUITE ====================
function setupScrollReveal() {
  // 1. Observe Section-level reveals
  const sections = document.querySelectorAll(".reveal-on-scroll");
  if (sections.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          sectionObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: "0px 0px -40px 0px"
    });
    sections.forEach(el => sectionObserver.observe(el));
  }

  // 2. Observe Item-level staggered reveals (cards, rows, badges)
  const items = document.querySelectorAll(".reveal-item");
  if (items.length) {
    items.forEach((item, idx) => {
      if (!item.style.transitionDelay) {
        const delay = (idx % 4) * 85;
        item.style.transitionDelay = `${delay}ms`;
      }
    });

    const itemObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          itemObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: "0px 0px -30px 0px"
    });
    items.forEach(el => itemObserver.observe(el));
  }

  // 3. Setup unified smooth scroll controller
  setupScrollController();
}

function setupScrollController() {
  const progressBar = document.getElementById("scroll-progress-bar");
  const siteHeader = document.getElementById("site-header");
  const watermarks = document.querySelectorAll(".watermark-text");
  const navLinks = document.querySelectorAll("nav a[data-section]");
  const sections = document.querySelectorAll("section[id]");

  let ticking = false;

  function onScroll() {
    const scrollY = window.scrollY;
    const winHeight = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight - winHeight;

    // Top Progress Bar
    if (progressBar && docHeight > 0) {
      const progress = Math.min(100, Math.max(0, (scrollY / docHeight) * 100));
      progressBar.style.width = `${progress}%`;
    }

    // Header Compact Glassmorphism
    if (siteHeader) {
      if (scrollY > 40) {
        siteHeader.classList.add("header-scrolled");
      } else {
        siteHeader.classList.remove("header-scrolled");
      }
    }

    // Watermark Motion Parallax
    if (watermarks.length && window.innerWidth >= 768) {
      watermarks.forEach(wm => {
        const parent = wm.parentElement;
        if (!parent) return;
        const rect = parent.getBoundingClientRect();
        if (rect.top < winHeight && rect.bottom > 0) {
          const delta = (rect.top - winHeight / 2) * 0.08;
          wm.style.transform = `translateY(${delta}px)`;
        }
      });
    }

    // ScrollSpy Active Link Tracking
    if (navLinks.length && sections.length) {
      let currentSectionId = '';
      sections.forEach(sec => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 160 && rect.bottom >= 160) {
          currentSectionId = sec.getAttribute("id");
        }
      });

      if (currentSectionId) {
        navLinks.forEach(link => {
          if (link.getAttribute("data-section") === currentSectionId) {
            link.classList.add("nav-link-active");
          } else {
            link.classList.remove("nav-link-active");
          }
        });
      }
    }

    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });

  // Initial trigger
  onScroll();
}

// ==================== EXPERIENCE HOVER PREVIEW ====================
function setupExperienceHover() {
  const expCard = document.getElementById("exp-preview-card");
  const expTitle = document.getElementById("exp-preview-title");
  const expDesc = document.getElementById("exp-preview-desc");
  const expBadge = document.getElementById("exp-preview-badge");
  const rows = document.querySelectorAll(".exp-row");

  if (!expCard || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  rows.forEach(row => {
    row.addEventListener("mouseenter", (e) => {
      const title = row.getAttribute("data-preview-title");
      const desc = row.getAttribute("data-preview-desc");
      const badge = row.getAttribute("data-preview-badge");

      expTitle.textContent = title;
      expDesc.textContent = desc;
      expBadge.textContent = badge;

      expCard.classList.add("active");
    });

    row.addEventListener("mousemove", (e) => {
      expCard.style.left = `${e.clientX + 140}px`;
      expCard.style.top = `${e.clientY}px`;
    });

    row.addEventListener("mouseleave", () => {
      expCard.classList.remove("active");
    });
  });
}

// ==================== CATEGORY FILTER FOR PROJECTS ====================
function filterProjects(filter) {
  const cards = document.querySelectorAll(".project-card");
  const buttons = document.querySelectorAll(".filter-btn");

  buttons.forEach(btn => {
    if (btn.getAttribute("data-filter") === filter) {
      btn.classList.add("bg-gray-900", "text-white");
      btn.classList.remove("bg-white", "text-gray-600", "border-gray-200");
    } else {
      btn.classList.remove("bg-gray-900", "text-white");
      btn.classList.add("bg-white", "text-gray-600", "border-gray-200");
    }
  });

  cards.forEach(card => {
    const category = card.getAttribute("data-category") || "";
    const catList = category.toLowerCase().split(/\s+/);
    if (filter === "all" || catList.includes(filter.toLowerCase())) {
      card.style.display = "flex";
      card.classList.add("is-visible");
      card.style.opacity = "0";
      card.style.transform = "translateY(15px)";
      setTimeout(() => {
        card.style.transition = "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)";
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
      }, 50);
    } else {
      card.style.display = "none";
    }
  });
}

// ==================== CYBERSECURITY CONSOLE CONTROLLER ====================
const securityConsoleTabs = {
  appsec: {
    cmd: "pentest --target webapp --standards OWASP-Top10",
    lines: [
      "[✓] Attack Surface Mapped: 42 routes, 14 API endpoints",
      "[✓] Auth Token Validation: Secure HttpOnly + SameSite=Strict",
      "[✓] Injection Audit: SQLi (PASS), XSS (CSP Level 3 PASS)",
      "[✓] Access Controls: IDOR protected via UUID + RBAC verification",
      ">> RESULT: 0 Critical Vulnerabilities · System Hardened"
    ]
  },
  recon: {
    cmd: "nmap -sV -sC -T4 target.infra -p 22,80,443,8080",
    lines: [
      "PORT 22/tcp   OPEN  OpenSSH 9.6 (Ed25519 key auth only)",
      "PORT 80/tcp   OPEN  HTTP (301 Moved Permanently -> 443)",
      "PORT 443/tcp  OPEN  TLS 1.3 (Strict-Transport-Security: 31536000)",
      "PORT 8080/tcp FILTERED Drop by stateful firewall rule #14",
      ">> RECON STATUS: Clean perimeter. Zero exposed debug ports."
    ]
  },
  ai: {
    cmd: "ai-sec audit --model BanglaT5 --pipeline rag",
    lines: [
      "[✓] Prompt Injection: Indirect delimiters sanitization active",
      "[✓] Supply Chain: Package signature verified (Zero hallucinated npm)",
      "[✓] Vector Store RLS: Multi-tenant pgvector row isolation active",
      "[✓] Output Guardrails: Model output sanitization verified",
      ">> AI DEFENSE: Safe from prompt leaking & agent hijack"
    ]
  },
  zerotrust: {
    cmd: "session-guard --audit identity --defense anti-stealer",
    lines: [
      "[✓] 2FA Posture: Hardware FIDO2 WebAuthn enforced",
      "[✓] Cookie Binding: Client TLS token binding enabled",
      "[✓] Device Fingerprint: Anomaly score < 0.02 (Legitimate)",
      "[✓] Revocation Hook: Active kill-switch on IP geo-drift",
      ">> IDENTITY: Infostealer-proof session architecture"
    ]
  }
};

function switchSecurityTab(tabKey, btnElement) {
  const data = securityConsoleTabs[tabKey];
  if (!data) return;

  const allBtns = document.querySelectorAll(".sec-tab-btn");
  allBtns.forEach(b => {
    b.classList.remove("bg-emerald-500/20", "text-emerald-400", "border-emerald-500/40");
    b.classList.add("bg-white/5", "text-gray-400", "border-white/10");
  });
  if (btnElement) {
    btnElement.classList.add("bg-emerald-500/20", "text-emerald-400", "border-emerald-500/40");
    btnElement.classList.remove("bg-white/5", "text-gray-400", "border-white/10");
  }

  const cmdEl = document.getElementById("sec-cmd-text");
  const outputEl = document.getElementById("sec-output-lines");
  if (cmdEl) cmdEl.textContent = data.cmd;
  if (outputEl) {
    outputEl.innerHTML = data.lines.map((line) => {
      const isResult = line.startsWith(">>");
      const isCheck = line.startsWith("[✓]");
      const colorClass = isResult ? "text-emerald-300 font-bold" : (isCheck ? "text-cyan-300" : "text-gray-300");
      return `<p class="${colorClass} leading-relaxed">${line}</p>`;
    }).join("");
  }
}

// ==================== SERVICE ACCORDION TOGGLE ====================
function toggleService(element) {
  const isOpen = element.classList.contains("open");
  const allServices = document.querySelectorAll(".service-item");
  
  // Close all
  allServices.forEach(item => {
    item.classList.remove("open");
  });

  // If clicked one wasn't open, open it
  if (!isOpen) {
    element.classList.add("open");
  }

  // Refresh icons
  if (window.lucide) {
    lucide.createIcons();
  }
  renderCustomBrandIcons();
}

// ==================== CASE STUDY CONTROLLER ====================
function openCaseStudy(key) {
  const data = caseStudies[key];
  if (!data) return;

  currentCaseStudyKey = key;

  document.getElementById("cs-category").textContent = data.category;
  document.getElementById("cs-scope").textContent = data.scope;
  document.getElementById("cs-services").textContent = data.services;
  document.getElementById("cs-duration").textContent = data.duration;
  document.getElementById("cs-title").textContent = data.title;
  document.getElementById("cs-description").textContent = data.description;
  document.getElementById("cs-live-btn").setAttribute("href", data.liveUrl);
  document.getElementById("cs-visual-title").textContent = data.visualTitle;
  document.getElementById("cs-visual-subtitle").textContent = data.visualSubtitle;
  document.getElementById("cs-challenge").textContent = data.challenge;
  document.getElementById("cs-approach").textContent = data.approach;

  const imgEl = document.getElementById("cs-visual-img");
  const overlayEl = document.getElementById("cs-visual-overlay");
  if (imgEl) {
    if (data.screenshot) {
      imgEl.src = data.screenshot;
      imgEl.classList.remove("hidden");
      if (overlayEl) overlayEl.classList.remove("hidden");
    } else {
      imgEl.src = "";
      imgEl.classList.add("hidden");
      if (overlayEl) overlayEl.classList.add("hidden");
    }
  }

  const view = document.getElementById("case-study-view");
  view.classList.remove("hidden-view");
  view.classList.add("active-view");
  view.scrollTop = 0;
  document.body.style.overflow = "hidden";

  if (window.lucide) {
    lucide.createIcons();
  }
  renderCustomBrandIcons();
}

function closeCaseStudy() {
  const view = document.getElementById("case-study-view");
  view.classList.add("hidden-view");
  view.classList.remove("active-view");
  document.body.style.overflow = "auto";
}

function switchCaseStudy() {
  const keys = Object.keys(caseStudies);
  const nextIndex = (keys.indexOf(currentCaseStudyKey) + 1) % keys.length;
  openCaseStudy(keys[nextIndex]);
}

// ==================== CLIPBOARD & TOAST ====================
function copyEmail(targetEmail) {
  const email = targetEmail || "kawshik@aio.bd";
  navigator.clipboard.writeText(email).then(() => {
    showToast(`Copied ${email} to clipboard!`);
  }).catch(() => {
    showToast(`Email: ${email}`);
  });
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove("opacity-0", "pointer-events-none", "translate-y-3");
  toast.classList.add("opacity-100", "translate-y-0");

  setTimeout(() => {
    toast.classList.add("opacity-0", "pointer-events-none", "translate-y-3");
    toast.classList.remove("opacity-100", "translate-y-0");
  }, 2600);
}

// ==================== CERTIFICATE LIGHTBOX CONTROLLER ====================
function openCertificateModal(imageSrc, title) {
  const modal = document.getElementById("cert-modal");
  const img = document.getElementById("cert-modal-img");
  const titleEl = document.getElementById("cert-modal-title");
  const downloadLink = document.getElementById("cert-modal-download");

  if (!modal || !img) return;

  img.src = imageSrc;
  if (titleEl) titleEl.textContent = title;
  if (downloadLink) downloadLink.setAttribute("href", imageSrc);

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.style.overflow = "hidden";

  if (window.lucide) {
    lucide.createIcons();
  }
  renderCustomBrandIcons();
}

function closeCertificateModal() {
  const modal = document.getElementById("cert-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.style.overflow = "auto";
}

// Global ESC key listener to close modals
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeCertificateModal();
    closeCaseStudy();
  }
});
