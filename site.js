const filters = document.querySelector(".filters");
if (filters) {
  const buttons = filters.querySelectorAll("button");
  const projects = document.querySelectorAll("[data-area]");
  for (const button of buttons) {
    button.addEventListener("click", () => {
      const area = button.textContent;
      for (const item of buttons) item.setAttribute("aria-pressed", item === button);
      for (const project of projects) {
        project.hidden = area !== "All" && !project.dataset.area.split(" ").includes(area);
      }
    });
  }
  filters.hidden = false;
}

const contents = document.querySelectorAll("aside nav a");
if (contents.length && "IntersectionObserver" in window) {
  const tracker = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      for (const link of contents) {
        if (link.hash === "#" + entry.target.id) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    }
  }, { rootMargin: "0px 0px -75% 0px" });
  document.querySelectorAll(".stories article").forEach(article => tracker.observe(article));
}
