const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section");
const yearSpan = document.getElementById("year");
const currentPage = document.body.getAttribute("data-page");
const homeParticles = document.getElementById("homeParticles");
const skillsParticles = document.getElementById("skillsParticles");
const projectsParticles = document.getElementById("projectsParticles");
const publicationParticles = document.getElementById("publicationParticles");
const positionsParticles = document.getElementById("positionsParticles");
const experienceParticles = document.getElementById("experienceParticles");
const contactParticles = document.getElementById("contactParticles");

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear().toString();
}

if (currentPage) {
  navLinks.forEach(link => {
    const isActive = link.getAttribute("data-page") === currentPage;
    link.classList.toggle("active", isActive);
  });
}

const setupParticleField = (container, className, particleCount) => {
  if (!container) {
    return;
  }

  for (let index = 0; index < particleCount; index += 1) {
    const particle = document.createElement("span");
    const size = `${Math.floor(Math.random() * 4) + 2}px`;
    const duration = `${Math.floor(Math.random() * 10) + 10}s`;
    const delay = `${Math.floor(Math.random() * 12) * -1}s`;
    const x = `${Math.floor(Math.random() * 100)}%`;
    const y = `${Math.floor(Math.random() * 100)}%`;
    const glow = Math.random() > 0.5 ? "rgba(255, 140, 61, 0.65)" : "rgba(112, 76, 255, 0.65)";

    particle.className = className;
    particle.style.setProperty("--size", size);
    particle.style.setProperty("--duration", duration);
    particle.style.setProperty("--x", x);
    particle.style.setProperty("--y", y);
    particle.style.setProperty("--glow", glow);
    particle.style.animationDelay = delay;

    container.appendChild(particle);
  }
};

const bindMouseGlow = () => {
  let mouseFrame = 0;

  const updateMouseGlow = event => {
    if (mouseFrame) {
      return;
    }

    mouseFrame = window.requestAnimationFrame(() => {
      document.documentElement.style.setProperty("--mouse-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--mouse-y", `${event.clientY}px`);
      mouseFrame = 0;
    });
  };

  window.addEventListener("pointermove", updateMouseGlow, { passive: true });
};

const observer = new IntersectionObserver((entries, instance) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
      instance.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

sections.forEach(section => {
  if (!section.classList.contains("in-view")) {
    observer.observe(section);
  }
});

if (currentPage === "home") {
  document.body.classList.add("home-ready");
  setupParticleField(homeParticles, "home-particle", 26);
  bindMouseGlow();
}

if (currentPage === "skills") {
  setupParticleField(skillsParticles, "skills-particle", 24);
  bindMouseGlow();
}

if (currentPage === "projects") {
  setupParticleField(projectsParticles, "projects-particle", 34);
  bindMouseGlow();
}

if (currentPage === "publication") {
  setupParticleField(publicationParticles, "publication-particle", 38);
  bindMouseGlow();
}

if (currentPage === "positions") {
  setupParticleField(positionsParticles, "positions-particle", 38);
  bindMouseGlow();
}

if (currentPage === "experience") {
  setupParticleField(experienceParticles, "experience-particle", 40);
  bindMouseGlow();
}

if (currentPage === "contact") {
  setupParticleField(contactParticles, "contact-particle", 36);
  bindMouseGlow();
}

// Flipcard Animation
const flipcards = document.querySelectorAll(".flipcard");

flipcards.forEach(card => {
  card.addEventListener("click", function() {
    this.classList.toggle("flipped");
  });
});
