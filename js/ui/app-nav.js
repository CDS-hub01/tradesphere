// app-nav.js
// Handles the sidebar drawer for the logged-in app pages (Dashboard,
// Trade, History). Uses the overlay pattern, unlike the public site's
// click-outside-to-close hamburger in nav.js, since this is the "web
// app" section where an overlay is the expected, standard behavior.
// Also wires up the sidebar's Log out link.

import { logout } from "../state/auth.js";

const initSidebar = () => {
  const toggleButton = document.getElementById("sidebar-toggle");
  const sidebar = document.getElementById("app-sidebar");
  const overlay = document.getElementById("sidebar-overlay");

  if (!toggleButton || !sidebar || !overlay) {
    return;
  }

  const openSidebar = () => {
    sidebar.classList.add("is-open");
    overlay.classList.add("is-open");
  };

  const closeSidebar = () => {
    sidebar.classList.remove("is-open");
    overlay.classList.remove("is-open");
  };

  toggleButton.addEventListener("click", () => {
    sidebar.classList.contains("is-open") ? closeSidebar() : openSidebar();
  });

  overlay.addEventListener("click", closeSidebar);

  const navLinks = sidebar.querySelectorAll(".app-nav__link");

  navLinks.forEach((link) => {
    link.addEventListener("click", closeSidebar);
  });
};

// Wires up the sidebar's "Log out" link: clears the logged-in flag,
// then redirects to login.html rather than the public homepage, since
// someone logging out should land somewhere they can log back in easily.
const initLogoutLink = () => {
  const logoutLink = document.getElementById("logout-link");

  if (!logoutLink) {
    return;
  }

  logoutLink.addEventListener("click", (event) => {
    event.preventDefault();

    logout();
    window.location.href = "login.html";
  });
};

initSidebar();
initLogoutLink();
