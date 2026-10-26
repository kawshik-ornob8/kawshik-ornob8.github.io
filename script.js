// ==========================================================================
// KAWSHIK AHMED ORNOB — BESPOKE LUXURY EDITORIAL JAVASCRIPT
// Kawshik Ahmed Ornob Portfolio Interaction Suite (kawshik.dev)
// ==========================================================================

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

let currentCaseStudyKey = 'aio';

// Custom Brand SVGs
const customBrandIcons = {
  github: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>',
  linkedin: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>'
};

function renderCustomBrandIcons() {
  document.querySelectorAll('[data-lucide="github"]').forEach(el => {
    el.innerHTML = customBrandIcons.github;
  });
  document.querySelectorAll('[data-lucide="linkedin"]').forEach(el => {
    el.innerHTML = customBrandIcons.linkedin;
  });
}

// ==================== LIVE DHAKA CLOCK ====================
function updateDhakaClock() {
  const clockEl = document.getElementById("dhaka-clock");
  const footerClockEl = document.getElementById("footer-dhaka-clock");
  if (!clockEl && !footerClockEl) return;

  const now = new Date();
  // Dhaka is UTC+6
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
  const dhakaTime = new Date(utc + (3600000 * 6));
  
  let hours = dhakaTime.getHours();
  const minutes = String(dhakaTime.getMinutes()).padStart(2, '0');
  const seconds = String(dhakaTime.getSeconds()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12;
  const strHours = String(hours).padStart(2, '0');
  
  const timeString = `${strHours}:${minutes}:${seconds} ${ampm} BST · UTC+6`;

  if (clockEl) {
    clockEl.textContent = `DHAKA, BD ${timeString}`;
  }
  if (footerClockEl) {
    footerClockEl.textContent = `DHAKA, BD ${timeString} (23.8103° N, 90.4125° E)`;
  }
}

// ==================== 3D HERO PARALLAX (Desktop) ====================
function setupHeroParallax() {
  const hero = document.getElementById("hero-stage");
  if (!hero) return;

  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let ticking = false;

    window.addEventListener("mousemove", (e) => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const cx = window.innerWidth / 2;
          const cy = window.innerHeight / 2;
          const dx = (e.clientX - cx) / cx; // -1 to 1
          const dy = (e.clientY - cy) / cy; // -1 to 1

          // Subtle parallax displacement
          const orbX = (dx * 35).toFixed(1) + "px";
          const orbY = (dy * 25).toFixed(1) + "px";
          const portraitX = (dx * 15).toFixed(1) + "px";
          const portraitY = (dy * 10).toFixed(1) + "px";
          const pointerX = ((e.clientX / window.innerWidth) * 100).toFixed(1) + "%";
          const pointerY = ((e.clientY / window.innerHeight) * 100).toFixed(1) + "%";

          document.documentElement.style.setProperty("--orb-x", orbX);
          document.documentElement.style.setProperty("--orb-y", orbY);
          document.documentElement.style.setProperty("--portrait-x", portraitX);
          document.documentElement.style.setProperty("--portrait-y", portraitY);
          document.documentElement.style.setProperty("--pointer-x", pointerX);
          document.documentElement.style.setProperty("--pointer-y", pointerY);

          ticking = false;
        });
        ticking = true;
      }
    });
  }
}

// ==================== SCROLL CONTROLLER & SCROLLSPY ====================
function setupScrollController() {
  const progressBar = document.getElementById("scroll-progress-bar");
  const navLinks = document.querySelectorAll(".site-nav__link[data-section]");
  const sections = Array.from(navLinks).map(link => {
    const secId = link.getAttribute("data-section");
    return {
      id: secId,
      link: link,
      el: document.getElementById(secId)
    };
  }).filter(item => item.el !== null);

  function onScroll() {
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = height > 0 ? (winScroll / height) * 100 : 0;

    if (progressBar) {
      progressBar.style.width = scrolled + "%";
    }

    // ScrollSpy active link detection
    const scrollPos = winScroll + 160;
    let activeFound = false;

    for (let i = sections.length - 1; i >= 0; i--) {
      const sec = sections[i];
      if (sec.el.offsetTop <= scrollPos) {
        navLinks.forEach(l => l.classList.remove("active"));
        sec.link.classList.add("active");
        activeFound = true;
        break;
      }
    }
    if (!activeFound && navLinks.length > 0 && winScroll < 300) {
      navLinks.forEach(l => l.classList.remove("active"));
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

// ==================== MOBILE MENU TOGGLE ====================
function toggleMobileMenu() {
  const drawer = document.getElementById("mobile-menu-drawer");
  const btn = document.getElementById("mobile-menu-toggle");
  if (!drawer) return;

  const isOpen = drawer.classList.contains("open");
  if (isOpen) {
    drawer.classList.remove("open");
  } else {
    drawer.classList.add("open");
  }
}

// ==================== PROJECT CATEGORY FILTER ====================
function filterProjects(category, btnElement) {
  // Update buttons
  const buttons = document.querySelectorAll("#project-filters .filter-btn");
  buttons.forEach(btn => btn.classList.remove("active"));
  if (btnElement) {
    btnElement.classList.add("active");
  }

  const cards = document.querySelectorAll(".project-card");
  cards.forEach(card => {
    const cardCat = card.getAttribute("data-category") || "";
    if (category === "all" || cardCat.includes(category)) {
      card.style.display = "flex";
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    } else {
      card.style.display = "none";
      card.style.opacity = "0";
    }
  });
}

// ==================== CAPABILITIES FILTER ====================
function filterCapabilities(discipline, btnElement) {
  const buttons = document.querySelectorAll("#capability-filters .filter-btn");
  buttons.forEach(btn => btn.classList.remove("active"));
  if (btnElement) {
    btnElement.classList.add("active");
  }

  const items = document.querySelectorAll(".capability-item");
  items.forEach(item => {
    const itemDisc = item.getAttribute("data-discipline") || "";
    if (discipline === "all" || itemDisc.includes(discipline)) {
      item.style.display = "block";
      item.style.opacity = "1";
    } else {
      item.style.display = "none";
      item.style.opacity = "0";
    }
  });
}

// ==================== SECURITY LAB TAB SWITCHER ====================
function switchSecurityTab(tabKey, btnElement) {
  const buttons = document.querySelectorAll("#security-tab-buttons button");
  buttons.forEach(b => b.classList.remove("active"));
  if (btnElement) {
    btnElement.classList.add("active");
  }

  const offensiveTab = document.getElementById("security-tab-offensive");
  const defensiveTab = document.getElementById("security-tab-defensive");

  if (tabKey === "offensive") {
    if (offensiveTab) offensiveTab.style.display = "grid";
    if (defensiveTab) defensiveTab.style.display = "none";
  } else {
    if (offensiveTab) offensiveTab.style.display = "none";
    if (defensiveTab) defensiveTab.style.display = "grid";
  }
}

// ==================== CASE STUDY MODAL SYSTEM ====================
function openCaseStudy(key) {
  const data = caseStudies[key];
  if (!data) return;

  currentCaseStudyKey = key;
  const modal = document.getElementById("case-study-modal");
  if (!modal) return;

  // Populate data
  document.getElementById("modal-category").textContent = data.category || "FLAGSHIP PROJECT";
  document.getElementById("modal-title").textContent = data.title;
  document.getElementById("modal-scope").textContent = data.scope || "";
  document.getElementById("modal-duration").textContent = data.duration || "Production · Live";
  document.getElementById("modal-services").textContent = data.services || "";
  document.getElementById("modal-description").textContent = data.description;
  
  const imgEl = document.getElementById("modal-screenshot");
  if (imgEl) {
    imgEl.src = data.screenshot;
    imgEl.alt = data.title;
  }

  document.getElementById("modal-visual-title").textContent = data.visualTitle || data.title;
  document.getElementById("modal-visual-subtitle").textContent = data.visualSubtitle || "";
  document.getElementById("modal-challenge").textContent = data.challenge || "";
  document.getElementById("modal-approach").textContent = data.approach || "";

  // Tech stack pills
  const techContainer = document.getElementById("modal-tech-stack");
  if (techContainer && data.techStack) {
    techContainer.innerHTML = data.techStack.map(t => `<span class="tag-pill">${t}</span>`).join("");
  }

  // Key Features
  const featuresContainer = document.getElementById("modal-features");
  if (featuresContainer && data.keyFeatures) {
    featuresContainer.innerHTML = data.keyFeatures.map(f => `
      <li class="flex items-start gap-2 text-sm text-[var(--sand)]">
        <span class="text-[var(--coral)] font-mono text-xs mt-1">✦</span>
        <span>${f}</span>
      </li>
    `).join("");
  }

  // Metrics
  const metricsContainer = document.getElementById("modal-metrics");
  if (metricsContainer && data.metrics) {
    metricsContainer.innerHTML = data.metrics.map(m => `
      <div class="card-glass p-3 text-center">
        <div class="font-display text-2xl font-bold text-[var(--cream)]">${m.value}</div>
        <div class="font-mono text-[10px] text-[var(--taupe)] uppercase tracking-wider">${m.label}</div>
      </div>
    `).join("");
  }

  // Live URL link
  const liveLink = document.getElementById("modal-live-url");
  if (liveLink) {
    if (data.liveUrl && data.liveUrl !== "#") {
      liveLink.href = data.liveUrl;
      liveLink.style.display = "inline-flex";
    } else {
      liveLink.style.display = "none";
    }
  }

  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCaseStudy() {
  const modal = document.getElementById("case-study-modal");
  if (!modal) return;
  modal.classList.remove("open");
  document.body.style.overflow = "";
}

// ==================== CERTIFICATE MODAL ====================
function openCertificateModal(imgSrc, title) {
  const modal = document.getElementById("cert-modal");
  const img = document.getElementById("cert-modal-image");
  const titleEl = document.getElementById("cert-modal-title");
  if (!modal || !img) return;

  img.src = imgSrc;
  if (titleEl) titleEl.textContent = title || "VERIFIED CREDENTIAL";
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCertificateModal() {
  const modal = document.getElementById("cert-modal");
  if (!modal) return;
  modal.classList.remove("open");
  document.body.style.overflow = "";
}

// ==================== COPY EMAIL & TOAST ====================
function copyEmail(email) {
  const target = email || 'contact@kawshik.dev';
  navigator.clipboard.writeText(target).then(() => {
    showToast("COPIED TO CLIPBOARD ✦");
  }).catch(() => {
    showToast("EMAIL: " + target);
  });
}

function showToast(message) {
  let toast = document.getElementById("toast-notification");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast-notification";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

// ==================== INITIALIZATION ====================
document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) {
    lucide.createIcons();
  }
  renderCustomBrandIcons();
  
  // Start clock
  updateDhakaClock();
  setInterval(updateDhakaClock, 1000);

  // Setup parallax & scroll
  setupHeroParallax();
  setupScrollController();

  // Keyboard accessibility
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCaseStudy();
      closeCertificateModal();
      const drawer = document.getElementById("mobile-menu-drawer");
      if (drawer) drawer.classList.remove("open");
    }
  });

  // Close modals on backdrop click
  const csModal = document.getElementById("case-study-modal");
  if (csModal) {
    csModal.addEventListener("click", (e) => {
      if (e.target === csModal) closeCaseStudy();
    });
  }
  const certModal = document.getElementById("cert-modal");
  if (certModal) {
    certModal.addEventListener("click", (e) => {
      if (e.target === certModal) closeCertificateModal();
    });
  }
});
