// Motion preferences — every effect below respects these
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const serviceData = {
  web: {
    kicker: "Outcome",
    title: "Fast, focused websites built to actually convert.",
    description: "Clean, fast websites and web apps designed to work well for your visitors and your team.",
    tags: ["Next.js", "UX Systems", "SEO", "Core Web Vitals"],
  },
  automation: {
    kicker: "Efficiency",
    title: "Automations that cut manual work without adding complexity.",
    description: "Practical workflows and AI-assisted processes that free up your team for the work that matters.",
    tags: ["n8n", "AI Workflows", "CRM Flows", "Ops Automation"],
  },
  chat: {
    kicker: "Responsiveness",
    title: "Conversations that qualify leads before you pick up the phone.",
    description: "Website chat and WhatsApp flows that move people toward the next step.",
    tags: ["WhatsApp", "Chatbots", "Lead Capture", "Support"],
  },
  growth: {
    kicker: "Momentum",
    title: "Better visibility and conversion from traffic you already have.",
    description: "Landing pages, search visibility, and conversion flows built on what is already working for you.",
    tags: ["SEO", "Landing Pages", "Analytics", "CRO"],
  },
};

const tabButtons = document.querySelectorAll(".tab-button");
const serviceKicker = document.getElementById("service-kicker");
const serviceTitle = document.getElementById("service-title");
const serviceDescription = document.getElementById("service-description");
const serviceTags = document.getElementById("service-tags");

function renderServiceTab(key) {
  const data = serviceData[key];
  if (!data) return;

  serviceKicker.textContent = data.kicker;
  serviceTitle.textContent = data.title;
  serviceDescription.textContent = data.description;
  serviceTags.innerHTML = "";

  data.tags.forEach((tag) => {
    const pill = document.createElement("span");
    pill.textContent = tag;
    serviceTags.appendChild(pill);
  });

  tabButtons.forEach((button) => {
    const active = button.dataset.tab === key;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-selected", active ? "true" : "false");
  });

  document.querySelectorAll(".service-svg").forEach((svg) => {
    svg.classList.toggle("is-active", svg.dataset.svg === key);
  });

  if (typeof gsap !== "undefined" && !prefersReducedMotion) {
    gsap.fromTo(
      ".service-content > *",
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.4, stagger: 0.05, ease: "power2.out", overwrite: true }
    );
  }
}

tabButtons.forEach((button) => {
  button.addEventListener("click", () => renderServiceTab(button.dataset.tab));
});

renderServiceTab("web");

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle?.addEventListener("click", () => {
  const nextState = !navLinks.classList.contains("is-open");
  navLinks.classList.toggle("is-open", nextState);
  menuToggle.setAttribute("aria-expanded", String(nextState));
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

function isValidUrl(value) {
  try {
    const normalized = value.startsWith("http://") || value.startsWith("https://")
      ? value
      : `https://${value}`;
    const url = new URL(normalized);
    return Boolean(url.hostname.includes("."));
  } catch {
    return false;
  }
}

function normalizeUrl(value) {
  return value.startsWith("http://") || value.startsWith("https://")
    ? value
    : `https://${value}`;
}

function validateRequiredText(value, minimum) {
  return value.trim().length >= minimum;
}

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function openMailto(subject, lines) {
  const body = lines.join("\n");
  const href = `mailto:contactus@nurosai.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = href;
}

function setFieldState(input, errorElement, message) {
  if (!input || !errorElement) return;
  errorElement.textContent = message;
  input.classList.toggle("is-invalid", Boolean(message));
}


const contactForm = document.getElementById("contact-form");
const contactSuccess = document.getElementById("contact-success");
const contactFields = {
  name: document.getElementById("contact-name"),
  email: document.getElementById("contact-email"),
  message: document.getElementById("contact-message"),
};

function setContactError(name, message) {
  const input = contactFields[name];
  const error = document.querySelector(`[data-contact-error-for="${name}"]`);
  setFieldState(input, error, message);
}

function validateContactForm() {
  let valid = true;

  if (!validateRequiredText(contactFields.name.value, 2)) {
    setContactError("name", "Please enter at least 2 characters.");
    valid = false;
  } else {
    setContactError("name", "");
  }

  if (!validateEmail(contactFields.email.value)) {
    setContactError("email", "Please enter a valid email address.");
    valid = false;
  } else {
    setContactError("email", "");
  }

  if (!validateRequiredText(contactFields.message.value, 20)) {
    setContactError("message", "Please add at least 20 characters so we have enough project context.");
    valid = false;
  } else {
    setContactError("message", "");
  }

  return valid;
}

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  contactSuccess.hidden = true;

  if (!validateContactForm()) return;

  window.setTimeout(() => {
    contactSuccess.hidden = false;
    openMailto("NUROS AI Project Enquiry", [
      "Hello NUROS AI,",
      "",
      "I would like to discuss a project.",
      "",
      `Name: ${contactFields.name.value.trim()}`,
      `Email: ${contactFields.email.value.trim()}`,
      "Project summary:",
      contactFields.message.value.trim(),
    ]);
  }, 250);
});

Object.values(contactFields).forEach((input) => {
  input?.addEventListener("blur", validateContactForm);
});

// --- GSAP premium scroll animations ---
if (!prefersReducedMotion && typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);

  // Hero entrance — Linear-style per-span stagger with blur-to-focus
  gsap.from(document.querySelectorAll('.hero h1 > span'), {
    opacity: 0,
    y: 26,
    filter: 'blur(8px)',
    duration: 0.72,
    ease: 'power3.out',
    stagger: 0.07,
    delay: 0.08,
    clearProps: 'filter',
  });
  gsap.from(['.hero .hero-copy', '.hero .hero-actions', '.hero .logo-strip'], {
    opacity: 0,
    y: 16,
    duration: 0.6,
    ease: 'power3.out',
    stagger: 0.12,
    delay: 0.38,
  });

  // Stagger reveal for all scroll-animated elements (process cards handled separately below)
  gsap.utils.toArray('.animate-on-scroll:not(.process-card)').forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      y: 28,
      scale: 0.98,
      filter: 'blur(6px)',
      duration: 0.75,
      ease: 'power3.out',
      clearProps: 'filter',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
      },
    });
  });

  // Process cards stagger with timeline progress line
  const processCards = gsap.utils.toArray('.process-card');
  if (processCards.length) {
    processCards.forEach((card, i) => {
      gsap.from(card, {
        opacity: 0,
        y: 24,
        scale: 0.96,
        duration: 0.55,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.process-grid',
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
        delay: i * 0.09,
      });
    });

    // Progress line draws across as you scroll through the section
    gsap.to('.process-connector-fill', {
      width: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: '.process-grid',
        start: 'top 72%',
        end: 'bottom 65%',
        scrub: 1.4,
      },
    });
  }

  // Metrics counter animation
  gsap.utils.toArray('.metric-number').forEach((el) => {
    const target = parseInt(el.dataset.target, 10);
    const obj = { val: 0 };
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter() {
        gsap.to(obj, {
          val: target,
          duration: 1.6,
          ease: 'power2.out',
          onUpdate() {
            el.textContent = Math.floor(obj.val);
          },
          onComplete() {
            el.textContent = target;
          },
        });
      },
    });
  });

} else {
  // Fallback: plain IntersectionObserver if GSAP fails to load
  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('is-visible');
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  setTimeout(() => {
    document.querySelectorAll('.animate-on-scroll').forEach(el => scrollObserver.observe(el));
  }, 100);
}

// --- Cursor-style button glow ---
document.querySelectorAll('.button-primary').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const r = btn.getBoundingClientRect();
    btn.style.setProperty('--glow-x', `${((e.clientX - r.left) / r.width) * 100}%`);
    btn.style.setProperty('--glow-y', `${((e.clientY - r.top) / r.height) * 100}%`);
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.removeProperty('--glow-x');
    btn.style.removeProperty('--glow-y');
  });
});

// --- Cycling hero headline ---
const cycleWords = ['Your Website.', 'Your Workflows.', 'Your Chatbot.', 'Your Growth.'];
let cycleIdx = 0;
const heroCycleEl = document.querySelector('.hero-cycle');

function cycleHeroWord() {
  if (!heroCycleEl) return;
  heroCycleEl.style.opacity = '0';
  heroCycleEl.style.transform = 'translateY(-10px)';
  setTimeout(() => {
    cycleIdx = (cycleIdx + 1) % cycleWords.length;
    heroCycleEl.textContent = cycleWords[cycleIdx];
    heroCycleEl.style.transition = 'none';
    heroCycleEl.style.transform = 'translateY(10px)';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      heroCycleEl.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      heroCycleEl.style.opacity = '1';
      heroCycleEl.style.transform = 'translateY(0)';
    }));
  }, 280);
}

if (heroCycleEl && !prefersReducedMotion) {
  heroCycleEl.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
  setInterval(cycleHeroWord, 2800);
}

// --- Continuous service SVG animation loop ---
function restartActiveServiceAnimation() {
  const activeSvg = document.querySelector('.service-svg.is-active');
  if (!activeSvg) return;
  activeSvg.classList.remove('is-active');
  void activeSvg.getBoundingClientRect();
  activeSvg.classList.add('is-active');
}

if (!prefersReducedMotion) {
  setInterval(restartActiveServiceAnimation, 5500);
}

/* =====================================================
   PREMIUM MOTION LAYER
   Neural particles, parallax, tilt, magnetic buttons,
   ripple, scroll-aware navbar, ambient cursor glow.
   All transform/opacity only — GPU-composited.
   ===================================================== */

// --- Scroll-aware navbar ---
(() => {
  const header = document.querySelector('.site-header');
  if (!header) return;
  let scrolled = false;
  const onScroll = () => {
    const next = window.scrollY > 12;
    if (next !== scrolled) {
      scrolled = next;
      header.classList.toggle('is-scrolled', next);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// --- Hero neural-network particle canvas ---
(() => {
  if (prefersReducedMotion) return;
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const canvas = document.createElement('canvas');
  canvas.className = 'hero-particles';
  canvas.setAttribute('aria-hidden', 'true');
  hero.prepend(canvas);
  const ctx = canvas.getContext('2d');

  const COUNT = window.innerWidth < 760 ? 20 : 42;
  const LINK_DIST = 120;
  const MOUSE_DIST = 160;
  let w = 0, h = 0, rafId = null, inView = true;
  let particles = [];
  const mouse = { x: -9999, y: -9999 };

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = hero.offsetWidth;
    h = hero.offsetHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawn() {
    particles = Array.from({ length: COUNT }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.24,
      vy: (Math.random() - 0.5) * 0.24,
      r: Math.random() * 1.5 + 0.8,
    }));
  }

  function step() {
    ctx.clearRect(0, 0, w, h);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
      if (p.y < -10) p.y = h + 10; else if (p.y > h + 10) p.y = -10;
    }

    // Connections between nearby particles
    for (let i = 0; i < particles.length; i++) {
      const a = particles[i];
      for (let j = i + 1; j < particles.length; j++) {
        const b = particles[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < LINK_DIST) {
          const alpha = (1 - dist / LINK_DIST) * 0.14;
          ctx.strokeStyle = `rgba(0, 106, 255, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
      // Glowing link to cursor
      const mdx = a.x - mouse.x, mdy = a.y - mouse.y;
      const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
      if (mdist < MOUSE_DIST) {
        const alpha = (1 - mdist / MOUSE_DIST) * 0.22;
        ctx.strokeStyle = `rgba(0, 194, 255, ${alpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }
    }

    for (const p of particles) {
      ctx.fillStyle = 'rgba(0, 106, 255, 0.35)';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    rafId = requestAnimationFrame(step);
  }

  function start() {
    if (rafId === null && inView && !document.hidden) rafId = requestAnimationFrame(step);
  }
  function stop() {
    if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
  }

  hero.addEventListener('mousemove', (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
  }, { passive: true });
  hero.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });

  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    inView ? start() : stop();
  }).observe(hero);

  document.addEventListener('visibilitychange', () => {
    document.hidden ? stop() : start();
  });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { resize(); spawn(); }, 150);
  });

  resize();
  spawn();
  start();
})();

// --- Hero mouse parallax (layered depth) ---
(() => {
  if (!isFinePointer || prefersReducedMotion) return;
  const hero = document.querySelector('.hero');
  const visual = document.querySelector('.hero-visual svg');
  const text = document.querySelector('.hero-text');
  if (!hero || !visual) return;

  let tx = 0, ty = 0, cx = 0, cy = 0, rafId = null;

  function loop() {
    cx += (tx - cx) * 0.07;
    cy += (ty - cy) * 0.07;
    visual.style.transform = `translate3d(${cx * 12}px, ${cy * 9}px, 0)`;
    if (text) text.style.transform = `translate3d(${cx * -5}px, ${cy * -3}px, 0)`;
    if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) {
      rafId = requestAnimationFrame(loop);
    } else {
      rafId = null;
    }
  }

  hero.addEventListener('mousemove', (e) => {
    const r = hero.getBoundingClientRect();
    tx = (e.clientX - r.left) / r.width - 0.5;
    ty = (e.clientY - r.top) / r.height - 0.5;
    if (rafId === null) rafId = requestAnimationFrame(loop);
  }, { passive: true });

  hero.addEventListener('mouseleave', () => {
    tx = 0; ty = 0;
    if (rafId === null) rafId = requestAnimationFrame(loop);
  });
})();

// --- 3D card tilt (process + founder cards) ---
(() => {
  if (!isFinePointer || prefersReducedMotion) return;
  document.querySelectorAll('.process-card, .founder-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform =
        `perspective(800px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 5).toFixed(2)}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

// --- Magnetic buttons (hero + nav CTA) ---
(() => {
  if (!isFinePointer || prefersReducedMotion) return;
  const MAX = 7, STRENGTH = 0.22;
  document.querySelectorAll('.hero-actions .button, .nav-links .button').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const x = Math.max(-MAX, Math.min(MAX, dx * STRENGTH));
      const y = Math.max(-MAX, Math.min(MAX, dy * STRENGTH));
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
})();

// --- Ripple click feedback on all buttons ---
document.querySelectorAll('.button').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    if (prefersReducedMotion) return;
    const r = btn.getBoundingClientRect();
    const size = Math.max(r.width, r.height);
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${(e.clientX || r.left + r.width / 2) - r.left - size / 2}px`;
    ripple.style.top = `${(e.clientY || r.top + r.height / 2) - r.top - size / 2}px`;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// --- Ambient cursor glow (desktop only) ---
(() => {
  if (!isFinePointer || prefersReducedMotion) return;
  const glow = document.createElement('div');
  glow.className = 'cursor-glow';
  glow.setAttribute('aria-hidden', 'true');
  document.body.appendChild(glow);

  let tx = 0, ty = 0, cx = 0, cy = 0, rafId = null, shown = false;

  function loop() {
    cx += (tx - cx) * 0.09;
    cy += (ty - cy) * 0.09;
    glow.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    if (Math.abs(tx - cx) > 0.3 || Math.abs(ty - cy) > 0.3) {
      rafId = requestAnimationFrame(loop);
    } else {
      rafId = null;
    }
  }

  window.addEventListener('mousemove', (e) => {
    tx = e.clientX;
    ty = e.clientY;
    if (!shown) { shown = true; glow.style.opacity = '1'; }
    if (rafId === null) rafId = requestAnimationFrame(loop);
  }, { passive: true });
})();

