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
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);

  // Hero entrance — Linear-style per-span stagger
  gsap.from(document.querySelectorAll('.hero h1 > span'), {
    opacity: 0,
    y: 26,
    duration: 0.72,
    ease: 'power3.out',
    stagger: 0.07,
    delay: 0.08,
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
      duration: 0.75,
      ease: 'power3.out',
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

if (heroCycleEl) {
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

setInterval(restartActiveServiceAnimation, 5500);

