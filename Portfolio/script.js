const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section");
const scrollLinks = document.querySelectorAll('a[href^="#"]');
const yearSpan = document.getElementById("year");

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear().toString();
}

scrollLinks.forEach(link => {
  link.addEventListener("click", event => {
    const targetId = link.getAttribute("href");
    if (!targetId || !targetId.startsWith("#")) return;
    const section = document.querySelector(targetId);
    if (!section) return;
    event.preventDefault();
    const rect = section.getBoundingClientRect();
    const offset = window.pageYOffset + rect.top - 96;
    window.scrollTo({ top: offset, behavior: "smooth" });
  });
});

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      const id = entry.target.getAttribute("id");
      if (!id) return;
      const link = document.querySelector(`.nav-link[href="#${id}"]`);
      if (!link) return;
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove("active"));
        link.classList.add("active");
        entry.target.classList.add("in-view");
      }
    });
  },
  {
    threshold: 0.4,
  }
);

sections.forEach(section => observer.observe(section));
