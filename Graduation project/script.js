const mobileToggle = document.getElementById("mobileToggle");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const currentPage = document.body.dataset.page;

function setActiveNavLink() {
  const navItems = document.querySelectorAll("[data-nav]");
  navItems.forEach((item) => {
    if (item.dataset.nav === currentPage) {
      item.classList.add("active");
    }
  });
}

function applyTheme(theme) {
  if (theme === "dark") {
    document.body.classList.add("dark");
    if (themeIcon) themeIcon.textContent = "☀️";
    return;
  }
  document.body.classList.remove("dark");
  if (themeIcon) themeIcon.textContent = "🌙";
}

if (mobileToggle && navLinks) {
  mobileToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme) {
  applyTheme(savedTheme);
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark");
    const nextTheme = isDark ? "dark" : "light";
    localStorage.setItem("portfolio-theme", nextTheme);
    applyTheme(nextTheme);
  });
}

const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}

setActiveNavLink();

// Scroll reveal animations
const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
if (!prefersReducedMotion) {
  const revealTargets = document.querySelectorAll(
    ".section-title, .lead, .card, .project-card, .hero-content"
  );

  revealTargets.forEach((el) => {
    el.classList.add("reveal");
    if (!el.getAttribute("data-reveal")) el.setAttribute("data-reveal", "up");
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { root: null, threshold: 0.15 }
  );

  revealTargets.forEach((el) => observer.observe(el));
}


// الاضافات الجديدة
// Contact form: send all submitted data via WhatsApp/SMS link
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameEl = document.getElementById("name");
    const emailEl = document.getElementById("email");
    const messageEl = document.getElementById("message");

    const name = nameEl?.value?.trim() || "";
    const email = emailEl?.value?.trim() || "";
    const message = messageEl?.value?.trim() || "";

    // Change this phone number if needed (keep digits; you can leave it as provided: 01203422161)
    const phone = "01203422161";

    // WhatsApp expects an international format without the leading 0.
    // This assumes the number is Egyptian (so 0xxxx becomes 20xxxx).
    const whatsappNumber = phone.replace(/\D/g, "").replace(/^0/, "20");

    const fullText = [
      "New contact form message:",
      `Name: ${name}`,
      `Email: ${email}`,
      `Message: ${message}`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(fullText)}`;
    const smsUrl = `sms:${phone}?body=${encodeURIComponent(fullText)}`;

    // Open WhatsApp by default; if you prefer SMS, replace whatsappUrl with smsUrl below.
    window.open(whatsappUrl, "_blank");
    // window.open(smsUrl, "_blank");
  });
}
