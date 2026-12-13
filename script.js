(() => {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const label = toggleBtn?.querySelector(".theme-label");
  const heroImg = document.querySelector(".hero-character");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const saved = localStorage.getItem("eclipsora-theme");
  if (saved === "light" || saved === "dark") {
    root.setAttribute("data-theme", saved);
  }

  const syncThemeUI = () => {
    const isLight = root.getAttribute("data-theme") === "light";
    if (label) {
      label.textContent = isLight ? "Light" : "Dark";
    }
    if (heroImg) {
      heroImg.src = isLight ? "assets/hero-character-light.png" : "assets/hero-character.png";
    }
  };

  syncThemeUI();

  toggleBtn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    localStorage.setItem("eclipsora-theme", next);
    syncThemeUI();
  });
})();
