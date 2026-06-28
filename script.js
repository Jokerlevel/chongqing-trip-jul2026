const links = Array.from(document.querySelectorAll(".nav-links a"));
const sections = links
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const activateLink = () => {
  const offset = window.scrollY + 140;
  let current = sections[0]?.id;

  for (const section of sections) {
    if (section.offsetTop <= offset) current = section.id;
  }

  links.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
};

const topButton = document.querySelector(".to-top");

const handleScroll = () => {
  activateLink();
  topButton.classList.toggle("visible", window.scrollY > 700);
};

topButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".section, .day-card, .spot-card, .tip").forEach((node) => {
  node.classList.add("reveal");
  revealObserver.observe(node);
});

window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();
