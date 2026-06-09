const segments = document.querySelectorAll(".segment");
const panels = document.querySelectorAll(".day-panel");
const bottomLinks = document.querySelectorAll(".bottom-nav a");
const checklistInputs = document.querySelectorAll(".checklist input");

segments.forEach((segment) => {
  segment.addEventListener("click", () => {
    const targetId = segment.dataset.day;

    segments.forEach((item) => {
      const isActive = item === segment;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-selected", String(isActive));
    });

    panels.forEach((panel) => {
      const isActive = panel.id === targetId;
      panel.classList.toggle("active", isActive);
      panel.hidden = !isActive;
    });
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;

    bottomLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${visible.target.id}`);
    });
  },
  {
    rootMargin: "-45% 0px -40% 0px",
    threshold: [0.1, 0.35, 0.6],
  }
);

["route", "places", "food", "checklist"].forEach((id) => {
  const section = document.getElementById(id);
  if (section) observer.observe(section);
});

const savedChecklist = JSON.parse(localStorage.getItem("luoyangChecklist") || "[]");

checklistInputs.forEach((input, index) => {
  input.checked = Boolean(savedChecklist[index]);
  input.addEventListener("change", () => {
    const state = Array.from(checklistInputs).map((item) => item.checked);
    localStorage.setItem("luoyangChecklist", JSON.stringify(state));
  });
});
