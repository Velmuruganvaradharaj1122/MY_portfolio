(() => {
  const key = "portfolio-theme";
  const root = document.documentElement;
  try {
    root.dataset.theme = localStorage.getItem(key) === "dark" ? "dark" : "light";
  } catch {
    root.dataset.theme = "light";
  }

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".theme-toggle");
    const showMode = () => {
      button.textContent = root.dataset.theme === "dark" ? "Light mode" : "Dark mode";
    };
    showMode();
    button.hidden = false;
    button.addEventListener("click", () => {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      showMode();
      try {
        localStorage.setItem(key, root.dataset.theme);
      } catch {
        // The current page still switches when storage is unavailable.
      }
    });
  });
})();
