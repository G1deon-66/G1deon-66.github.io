const themeToggle = document.querySelector(".theme-toggle");
const themeLabel = document.querySelector(".theme-toggle-label");
const themeIcon = document.querySelector(".theme-toggle-icon");
const currentYear = document.querySelector("#current-year");

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const darkThemeIsActive = theme === "dark";
  themeToggle.setAttribute("aria-pressed", String(darkThemeIsActive));
  themeToggle.setAttribute("aria-label", `Switch to ${darkThemeIsActive ? "light" : "dark"} theme`);
  themeLabel.textContent = darkThemeIsActive ? "Light theme" : "Dark theme";
  themeIcon.textContent = darkThemeIsActive ? "☼" : "◐";
}

// Prefer the visitor's saved choice, then follow the operating-system theme.
let savedTheme = null;
try {
  savedTheme = localStorage.getItem("portfolio-theme");
} catch {
  // The default theme still works when browser storage is unavailable.
}
const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
setTheme(savedTheme || preferredTheme);

themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(nextTheme);
  try {
    localStorage.setItem("portfolio-theme", nextTheme);
  } catch {
    // Keep the current session interactive when browser storage is unavailable.
  }
});

currentYear.textContent = String(new Date().getFullYear());
