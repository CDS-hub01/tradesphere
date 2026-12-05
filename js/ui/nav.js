// Controls the public mobile menu and demo account links.
import { isLoggedIn, logout } from "../state/auth.js";

const initMobileNav = () => {
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("nav-menu");

  if (!toggle || !menu) return;

  toggle.addEventListener("click", (event) => {
    event.stopPropagation();
    menu.classList.toggle("is-open");
  });

  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target) && !toggle.contains(event.target)) {
      menu.classList.remove("is-open");
    }
  });
};

const initAccountLinks = () => {
  if (!isLoggedIn()) return;

  const loginLink = document.querySelector(".nav__actions .nav__login");
  const signupLink = document.querySelector(
    ".nav__actions > .btn--primary",
  );

  if (loginLink) {
    loginLink.href = "dashboard.html";
    loginLink.textContent = "Dashboard";
  }

  if (signupLink) {
    signupLink.href = "index.html";
    signupLink.textContent = "Log out";

    signupLink.addEventListener("click", (event) => {
      event.preventDefault();
      logout();
      window.location.href = "index.html";
    });
  }
};

initMobileNav();
initAccountLinks();
