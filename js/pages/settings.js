// Displays the current browser-only demo profile.
import {
  getCurrentUser,
  getUserInitials,
  requireAuth,
} from "../state/auth.js";

const init = () => {
  requireAuth();

  const user = getCurrentUser();

  if (!user) {
    window.location.href = "login.html";
    return;
  }

  document.getElementById("profile-name").textContent = user.name;
  document.getElementById("profile-email").textContent = user.email;
  document.getElementById("profile-initials").textContent =
    getUserInitials(user);
};

init();
