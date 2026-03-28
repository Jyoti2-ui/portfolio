const skillNodes = document.querySelectorAll(".skill-node");
const skillReadout = document.getElementById("skill-readout");
const navLinks = document.querySelectorAll(".site-nav a");
const revealTargets = document.querySelectorAll(".hero-copy, .hero-panel, .section-grid, .glass-card, .project-card");

skillNodes.forEach((node) => {
  node.addEventListener("mouseenter", () => setActiveSkill(node));
  node.addEventListener("focus", () => setActiveSkill(node));
  node.addEventListener("click", () => setActiveSkill(node));
});

function setActiveSkill(node) {
  skillNodes.forEach((item) => item.classList.remove("active"));
  node.classList.add("active");
  skillReadout.textContent = node.dataset.skill;
}

revealTargets.forEach((item) => item.classList.add("reveal"));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.16
  }
);

revealTargets.forEach((item) => revealObserver.observe(item));

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const id = entry.target.getAttribute("id");
      const matchingLink = document.querySelector(`.site-nav a[href="#${id}"]`);

      if (!matchingLink) {
        return;
      }

      if (entry.isIntersecting) {
        navLinks.forEach((link) => link.classList.remove("is-active"));
        matchingLink.classList.add("is-active");
      }
    });
  },
  {
    threshold: 0.45
  }
);

document.querySelectorAll("section[id]").forEach((section) => sectionObserver.observe(section));

const ambients = document.querySelectorAll(".ambient");

window.addEventListener("pointermove", (event) => {
  const x = event.clientX / window.innerWidth;
  const y = event.clientY / window.innerHeight;

  ambients.forEach((ambient, index) => {
    const driftX = (x - 0.5) * (18 + index * 8);
    const driftY = (y - 0.5) * (14 + index * 6);
    ambient.style.transform = `translate(${driftX}px, ${driftY}px)`;
  });
});