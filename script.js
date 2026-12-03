// Archana's portfolio interactions — written with beginner-friendly vanilla JavaScript.

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Typing animation in the hero section
const typingText = document.getElementById("typingText");
const phrases = ["BCA student", "curious learner", "future problem solver", "data enthusiast"];
let phraseIndex = 0;
let characterIndex = 0;
let deleting = false;
function typeWords() {
  const currentPhrase = phrases[phraseIndex];
  typingText.textContent = currentPhrase.substring(0, characterIndex);
  if (!deleting && characterIndex < currentPhrase.length) {
    characterIndex++;
    setTimeout(typeWords, 85);
  } else if (deleting && characterIndex > 0) {
    characterIndex--;
    setTimeout(typeWords, 45);
  } else {
    deleting = !deleting;
    if (!deleting) phraseIndex = (phraseIndex + 1) % phrases.length;
    setTimeout(typeWords, 850);
  }
}
typeWords();

// Reveal sections as they enter the screen
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(item => revealObserver.observe(item));

// Highlight the navigation item for the section currently in view
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-link");
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(item => {
        item.classList.toggle("active", item.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => sectionObserver.observe(section));

// Dark / light theme toggle. The default theme is dark.
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const lightMode = document.body.classList.contains("light-theme");
  themeToggle.textContent = lightMode ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", lightMode ? "Switch to dark mode" : "Switch to light mode");
});

// Back-to-top button
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 450);
});
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Certificate preview. Add the image file to assets/certificates and update data-certificate.
const certificateModal = document.getElementById("certificateModal");
const modalPreview = document.getElementById("modalPreview");
document.querySelectorAll(".certificate-button").forEach(button => {
  button.addEventListener("click", () => {
    const imagePath = button.dataset.certificate;
    modalPreview.innerHTML = `<p>Certificate preview: <strong>${imagePath}</strong></p><p class="form-note">If you have added this image, it should appear below.</p><img src="${imagePath}" alt="Certificate preview" onerror="this.style.display='none';">`;
    certificateModal.classList.add("open");
    certificateModal.setAttribute("aria-hidden", "false");
  });
});
function closeCertificateModal() {
  certificateModal.classList.remove("open");
  certificateModal.setAttribute("aria-hidden", "true");
}
document.getElementById("modalClose").addEventListener("click", closeCertificateModal);
certificateModal.addEventListener("click", event => {
  if (event.target === certificateModal) closeCertificateModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeCertificateModal();
});

// Contact form validation only. There is no backend, so this does not send a message.
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");
contactForm.addEventListener("submit", event => {
  event.preventDefault();
  const fields = [...contactForm.querySelectorAll("input, textarea")];
  let valid = true;
  fields.forEach(field => {
    field.classList.remove("invalid");
    if (!field.value.trim()) {
      field.classList.add("invalid");
      valid = false;
    }
    if (field.type === "email" && field.value.trim()) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(field.value.trim())) {
        field.classList.add("invalid");
        valid = false;
      }
    }
  });
  if (valid) {
    formFeedback.textContent = "All fields look valid. This demo does not send messages—please email me directly.";
    formFeedback.style.color = "#75D69C";
  } else {
    formFeedback.textContent = "Please complete every field and enter a valid email address.";
    formFeedback.style.color = "#FF8A8A";
  }
});

// Current year in footer
document.getElementById("year").textContent = new Date().getFullYear();
