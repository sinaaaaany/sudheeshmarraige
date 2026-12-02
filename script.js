/* ==========================================================================
   WEDDING INVITATION INTERACTIVE SCRIPT
   Vanilla JavaScript — Easy Customization + Smooth Interactions
   ========================================================================== */

/**
 * CUSTOMIZE YOUR WEDDING DETAILS HERE:
 * Updating values in WEDDING_CONFIG automatically updates matching text,
 * countdown target, and map link across the entire page.
 */
const WEDDING_CONFIG = {
  brideName: "Fida",
  groomName: "Sudheesh",
  monogram: "S & F",
  coupleShortNames: "Sudheesh & Fida",
  heroEyebrow: "Together With Our Families",

  // ISO format for the live countdown timer (YYYY-MM-DDTHH:MM:SS)
  weddingDateISO: "2026-12-10T16:30:00",
  weddingDateDisplay: "Thursday, December 10, 2026",
  weddingSeasonNote: "Nikah & Celebration Day",
  weddingTimeDisplay: "4:30 PM Onwards",
  weddingTimeNote: "Nikah ceremony begins at 5:00 PM",

  venueName: "Shifa Convention Center",
  venueAddress: "Perinthalmanna, Malappuram, Kerala",
  venueCity: "Perinthalmanna, Kerala",
  mapsUrl: "https://maps.google.com/?q=Shifa+Convention+Center+Perinthalmanna",

  // Event schedule details
  engagementDate: "Wednesday, December 9, 2026",
  engagementTime: "6:00 PM – 9:30 PM",
  engagementLocation: "Shifa Convention Center, Perinthalmanna",

  ceremonyDate: "Thursday, December 10, 2026",
  ceremonyTime: "4:30 PM – 6:00 PM",
  ceremonyLocation: "Shifa Convention Center, Perinthalmanna",

  receptionDate: "Thursday, December 10, 2026",
  receptionTime: "6:30 PM – 11:30 PM",
  receptionLocation: "Main Banquet Hall, Shifa Convention Center, Perinthalmanna",

  storyLead:
    "Two hearts brought together by Allah’s grace and our families’ heartfelt prayers.",
  storyParagraphOne:
    "With gratitude and joy, Sudheesh and Fida invite you to share in our Nikah as we begin our forever together.",
  footerClosing:
    "In love, gratitude, and heartfelt prayers—your presence and duas mean the world to us."
};

document.addEventListener("DOMContentLoaded", () => {
  applyWeddingConfig();
  initThemeToggle();
  initWeddingCurtain();
  initNavbar();
  initScrollReveal();
  initScrollFlorals();
  initCountdownTimer();
  initGalleryLightbox();
});

/* --------------------------------------------------------------------------
   0A. Floating Dark / Light Mode Toggle
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  const labelEl = document.getElementById("theme-toggle-label");
  if (!toggleBtn) return;

  const STORAGE_KEY = "wedding_theme";

  const applyTheme = (theme) => {
    const isDark = theme === "dark";
    if (isDark) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    toggleBtn.setAttribute("aria-pressed", String(isDark));
    toggleBtn.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
    if (labelEl) {
      labelEl.textContent = isDark ? "Light" : "Dark";
    }
  };

  let savedTheme = "light";
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "dark" || stored === "light") {
      savedTheme = stored;
    }
  } catch {
    // Ignore storage access errors
  }

  applyTheme(savedTheme);

  toggleBtn.addEventListener("click", () => {
    const isCurrentlyDark =
      document.documentElement.getAttribute("data-theme") === "dark";
    const nextTheme = isCurrentlyDark ? "light" : "dark";
    applyTheme(nextTheme);

    try {
      localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage access errors
    }
  });
}

/* --------------------------------------------------------------------------
   0. Opening Floral Curtain Animation (Tap to Open)
   -------------------------------------------------------------------------- */
function initWeddingCurtain() {
  const curtain = document.getElementById("wedding-curtain");
  const openBtn = document.getElementById("curtain-open-btn");
  if (!curtain) {
    document.body.classList.add("invitation-opened");
    return;
  }

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion) {
    curtain.hidden = true;
    document.body.classList.add("invitation-opened");
    return;
  }

  document.body.classList.add("no-scroll");
  let hasOpened = false;

  const openCurtain = () => {
    if (hasOpened) return;
    hasOpened = true;

    curtain.classList.add("is-opening");
    document.body.classList.add("invitation-opened");
    document.body.classList.remove("no-scroll");

    window.setTimeout(() => {
      curtain.hidden = true;
    }, 1950);
  };

  curtain.addEventListener("click", openCurtain);

  if (openBtn) {
    openBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      openCurtain();
    });
  }
}

/* --------------------------------------------------------------------------
   1. Apply Customizable Configuration
   -------------------------------------------------------------------------- */
function applyWeddingConfig() {
  document.title = `${WEDDING_CONFIG.coupleShortNames} — Wedding Invitation`;

  document.querySelectorAll("[data-config]").forEach((element) => {
    const key = element.getAttribute("data-config");
    if (key && WEDDING_CONFIG[key]) {
      element.textContent = WEDDING_CONFIG[key];
    }
  });

  document.querySelectorAll("[data-config-href]").forEach((element) => {
    const key = element.getAttribute("data-config-href");
    if (key && WEDDING_CONFIG[key]) {
      element.setAttribute("href", WEDDING_CONFIG[key]);
    }
  });
}

/* --------------------------------------------------------------------------
   2. Sticky Header & Mobile Drawer Menu
   -------------------------------------------------------------------------- */
function initNavbar() {
  const header = document.getElementById("site-header");
  const toggleBtn = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (!header || !toggleBtn || !navMenu) return;

  const updateHeaderState = () => {
    if (window.scrollY > 40) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  };

  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  const setMenuOpen = (isOpen) => {
    navMenu.classList.toggle("is-open", isOpen);
    toggleBtn.classList.toggle("is-active", isOpen);
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("no-scroll", isOpen);
  };

  toggleBtn.addEventListener("click", () => {
    const isCurrentlyOpen = navMenu.classList.contains("is-open");
    setMenuOpen(!isCurrentlyOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navMenu.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
      setMenuOpen(false);
    }
  });
}

/* --------------------------------------------------------------------------
   3. Scroll Reveal Animations (IntersectionObserver)
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const revealItems = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right, .reveal-floral"
  );
  if (!revealItems.length) return;

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.14,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealItems.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   3B. Scroll-Scattered Ambient Floral Parallax
   -------------------------------------------------------------------------- */
function initScrollFlorals() {
  const layer = document.getElementById("scroll-floral-layer");
  const blossoms = Array.from(document.querySelectorAll(".scroll-blossom"));
  if (!layer || !blossoms.length) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (prefersReducedMotion) return;

  let ticking = false;

  const updateFlorals = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    const footer = document.getElementById("footer");
    const nearFooter = footer
      ? footer.getBoundingClientRect().top < window.innerHeight * 0.6
      : false;

    layer.classList.toggle("is-active", scrollY > 140 && !nearFooter);

    blossoms.forEach((blossom) => {
      const speed = parseFloat(blossom.getAttribute("data-speed") || "-0.12");
      const baseRotate = parseFloat(blossom.getAttribute("data-rotate") || "15");
      const yOffset = ((scrollY * speed) % 180);
      const rotation = baseRotate + scrollY * 0.035;
      blossom.style.transform = `translate3d(0, ${yOffset.toFixed(1)}px, 0) rotate(${rotation.toFixed(1)}deg)`;
    });

    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateFlorals);
        ticking = true;
      }
    },
    { passive: true }
  );

  updateFlorals();
}

/* --------------------------------------------------------------------------
   4. Live Wedding Countdown Timer
   -------------------------------------------------------------------------- */
function initCountdownTimer() {
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minutesEl = document.getElementById("cd-minutes");
  const secondsEl = document.getElementById("cd-seconds");
  const statusEl = document.getElementById("countdown-status");

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  const targetTime = new Date(WEDDING_CONFIG.weddingDateISO).getTime();

  const pad = (num) => String(num).padStart(2, "0");

  const updateTimer = () => {
    const now = Date.now();
    const diff = targetTime - now;

    if (Number.isNaN(targetTime)) {
      if (statusEl) statusEl.textContent = "Awaiting the special date.";
      return;
    }

    if (diff <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      if (statusEl) {
        statusEl.textContent = "Today is our wedding day! Thank you for celebrating with us.";
      }
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);
  };

  updateTimer();
  setInterval(updateTimer, 1000);
}

/* --------------------------------------------------------------------------
   5. Photo Gallery Lightbox
   -------------------------------------------------------------------------- */
function initGalleryLightbox() {
  const triggers = Array.from(document.querySelectorAll(".gallery-trigger"));
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  const backdrop = document.getElementById("lightbox-backdrop");

  if (!triggers.length || !lightbox || !lightboxImg) return;

  let currentIndex = 0;
  let lastFocusedEl = null;

  const renderSlide = (index) => {
    const safeIndex = (index + triggers.length) % triggers.length;
    currentIndex = safeIndex;

    const trigger = triggers[safeIndex];
    const src = trigger.getAttribute("data-src") || "";
    const caption = trigger.getAttribute("data-caption") || "";
    const imgEl = trigger.querySelector("img");

    lightboxImg.src = src;
    lightboxImg.alt = imgEl ? imgEl.alt : caption;
    if (lightboxCaption) lightboxCaption.textContent = caption;
    if (lightboxCounter) {
      lightboxCounter.textContent = `${safeIndex + 1} / ${triggers.length}`;
    }
  };

  const openLightbox = (index) => {
    lastFocusedEl = document.activeElement;
    renderSlide(index);
    lightbox.hidden = false;
    document.body.classList.add("no-scroll");
    if (closeBtn) closeBtn.focus();
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.classList.remove("no-scroll");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  };

  triggers.forEach((trigger, index) => {
    trigger.addEventListener("click", () => openLightbox(index));
  });

  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if (backdrop) backdrop.addEventListener("click", closeLightbox);
  if (prevBtn) prevBtn.addEventListener("click", () => renderSlide(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => renderSlide(currentIndex + 1));

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;

    if (event.key === "Escape") {
      closeLightbox();
    } else if (event.key === "ArrowLeft") {
      renderSlide(currentIndex - 1);
    } else if (event.key === "ArrowRight") {
      renderSlide(currentIndex + 1);
    }
  });
}
