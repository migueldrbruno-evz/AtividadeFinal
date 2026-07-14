
const projects = [
  { name: "Prontojá", desc: "Site sobre delivery", url: "prontoj.vercel.app" },
  { name: "Atividade de bootstrap", desc: "Um site de noticia com foco em usar bootstrap", url: "atividade-bootstrap-2-seven.vercel.app" },
];

const grid = document.getElementById("projectGrid");
const cards = [];
projects.forEach((p, i) => {
  const a = document.createElement("a");
  a.className = "project-card";
  a.href = p.url;
  a.target = "_blank";
  a.rel = "noopener";
  a.style.transitionDelay = (i * 70) + "ms";
  a.innerHTML = `
    <div class="project-thumb">
      <div class="chrome"><span></span><span></span><span></span></div>
      <div class="letter">${p.name.charAt(p.name.length - 1)}</div>
    </div>
    <div class="project-body">
      <div class="project-index">REF. ${String(i + 1).padStart(2, "0")}</div>
      <div class="project-name">${p.name}</div>
      <div class="project-desc">${p.desc}</div>
    </div>
  `;
  grid.appendChild(a);
  cards.push(a);
});

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


const sidebar = document.querySelector(".sidebar");
requestAnimationFrame(() => sidebar.classList.add("intro-ready"));


const navLinks = document.querySelectorAll("#jumpNav a");
const sections = [...navLinks].map(l => document.querySelector(l.getAttribute("href")));

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = "#" + entry.target.id;
      navLinks.forEach(l => l.classList.toggle("active", l.getAttribute("href") === id));
    }
  });
}, { rootMargin: "-40% 0px -50% 0px" });

sections.forEach(s => s && navObserver.observe(s));


const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");

      
      if (entry.target.id === "idiomas") {
        entry.target.querySelectorAll(".gauge").forEach(g => g.classList.add("filled"));
      }
      
      if (entry.target.id === "portfolio") {
        cards.forEach(c => c.classList.add("in-view"));
      }

      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: prefersReducedMotion ? 0 : 0.15 });

document.querySelectorAll(".reveal").forEach(s => revealObserver.observe(s));


const progressBar = document.getElementById("progressBar");

function updateProgress(){
  if (!progressBar) return;
  const scrolled = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? (scrolled / max) * 100 : 0;
  progressBar.style.width = pct + "%";
}
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();