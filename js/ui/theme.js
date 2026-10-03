// theme.js
// Handles dark/light mode.

const THEME_STORAGE_KEY = "tradesphere_theme";

export const getStoredTheme = () => {
  const stored = localStorage.getItem(THEME_STORAGE_KEY);

  if (stored) {
    return stored;
  }

  const prefersLight = window.matchMedia(
    "(prefers-color-scheme: light)",
  ).matches;

  return prefersLight ? "light" : "dark";
};

export const applyTheme = (theme) => {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_STORAGE_KEY, theme);
};

export const initThemeToggle = () => {
  applyTheme(getStoredTheme());

  const toggleButton = document.getElementById("theme-toggle");

  if (!toggleButton) {
    return;
  }

  toggleButton.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);
  });
};

initThemeToggle();
