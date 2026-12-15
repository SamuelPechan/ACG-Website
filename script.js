const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

function closeMenu() {
  if (!menuButton || !siteNav) return;
  siteNav.classList.remove("is-open");
  document.body.classList.remove("menu-open");
  menuButton.setAttribute("aria-expanded", "false");
}

if (menuButton && siteNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    document.body.classList.toggle("menu-open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  window.addEventListener("resize", () => {
    if (window.innerWidth > 800) closeMenu();
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const contactEmail = "acgconsultingla@gmail.com";

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const subject = encodeURIComponent(`ACG inquiry from ${name || "website visitor"}`);
    const messageDetails = message || "No additional details were provided. Please follow up to learn what this person would like to automate or improve.";
    const body = encodeURIComponent([
      "Hi ACG,",
      "",
      "I’m reaching out through the ACG website.",
      `Name: ${name || "Not provided"}`,
      `Email: ${email || "Not provided"}`,
      "",
      "What keeps taking time:",
      messageDetails,
      "",
      "I’d like to explore whether an AI chatbot, assistant, or workflow improvement could help my business.",
    ].join("\n"));

    if (formStatus) formStatus.textContent = "Opening your email app…";
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  });
}
