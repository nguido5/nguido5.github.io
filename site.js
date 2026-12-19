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

// Without dialog support the links still take visitors to the address in the footer.
const emailLink = document.querySelector("footer .email");
if (emailLink && typeof HTMLDialogElement !== "undefined" && HTMLDialogElement.prototype.showModal) {
  const panel = document.createElement("dialog");
  panel.className = "contact-panel";
  panel.setAttribute("aria-labelledby", "contact-title");
  panel.innerHTML = `
    <form method="dialog"><button aria-label="Close" autofocus>×</button></form>
    <h2 id="contact-title">Get in touch</h2>
    <p class="address"></p>
    <button class="button" type="button">Copy email address</button>
    <p role="status"></p>
    <div><a class="gmail" target="_blank" rel="noopener">Open Gmail ↗</a>
    <a class="mail-app">Open email app ↗</a></div>`;
  document.body.append(panel);

  const address = panel.querySelector(".address");
  const status = panel.querySelector('[role="status"]');
  const email = emailLink.getAttribute("href").slice("mailto:".length);
  address.textContent = email;
  panel.querySelector(".mail-app").href = emailLink.href;
  panel.querySelector(".gmail").href =
    "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(email);

  for (const link of document.querySelectorAll('a[href="#contact"], footer .email')) {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      status.textContent = "";
      panel.showModal();
    });
  }
  panel.addEventListener("click", event => {
    if (event.target !== panel) return;
    const rect = panel.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) panel.close();
  });
  panel.querySelector(".button").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      status.textContent = "Email address copied.";
    } catch {
      if (!panel.open) return;
      window.getSelection().selectAllChildren(address);
      status.textContent = "Use your device’s Copy command to copy the selected address.";
    }
  });
}
