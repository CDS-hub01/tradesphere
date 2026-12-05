// Controls the app sidebar, profile link, and demo logout.
import {
  getCurrentUser,
  getUserInitials,
  logout,
} from "../state/auth.js";

const initSidebar = () => {
  const toggle = document.getElementById("sidebar-toggle");
  const sidebar = document.getElementById("app-sidebar");
  const overlay = document.getElementById("sidebar-overlay");

  if (!toggle || !sidebar || !overlay) return;

  const closeSidebar = () => {
    sidebar.classList.remove("is-open");
    overlay.classList.remove("is-open");
  };

  const openSidebar = () => {
    sidebar.classList.add("is-open");
    overlay.classList.add("is-open");
  };

  toggle.addEventListener("click", () => {
    sidebar.classList.contains("is-open")
      ? closeSidebar()
      : openSidebar();
  });

  overlay.addEventListener("click", closeSidebar);

  sidebar.querySelectorAll(".app-nav__link").forEach((link) => {
    link.addEventListener("click", closeSidebar);
  });
};

const initProfile = () => {
  const avatar = document.querySelector(".app-user-avatar");
  const user = getCurrentUser();

  if (!avatar || !user) return;

  avatar.textContent = getUserInitials(user);
  avatar.title = user.name;

  let profileLink = avatar.closest("a");

  if (!profileLink) {
    profileLink = document.createElement("a");
    profileLink.className = "app-user-profile";
    profileLink.href = "settings.html";
    profileLink.title = "Open profile";

    avatar.replaceWith(profileLink);
    profileLink.append(avatar);
  }

  if (!profileLink.querySelector(".app-user-name")) {
    const name = document.createElement("span");
    name.className = "app-user-name";
    name.textContent = user.name;
    profileLink.append(name);
  }
};

const initLogout = () => {
  const logoutLink = document.getElementById("logout-link");

  logoutLink?.addEventListener("click", (event) => {
    event.preventDefault();
    logout();
    window.location.href = "login.html";
  });
};

initSidebar();
initProfile();
initLogout();
