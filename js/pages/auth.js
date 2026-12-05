// Demo signup and login. Passwords are checked only in memory.
import { showToast } from "../ui/toast.js";
import {
  createDemoUser,
  getDemoUserByEmail,
  login,
} from "../state/auth.js";

const normalizeEmail = (value) => String(value || "").trim().toLowerCase();

const initPasswordToggles = () => {
  document.querySelectorAll(".password-toggle").forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const input = document.getElementById(toggle.dataset.target);

      if (!input) return;

      const shouldReveal = input.type === "password";
      input.type = shouldReveal ? "text" : "password";
      toggle.classList.toggle("is-visible", shouldReveal);
    });
  });
};

const initGoogleButton = () => {
  const button = document.getElementById("google-signin-btn");

  button?.addEventListener("click", () => {
    showToast("Google sign-in is a visual demo and is not connected.", "error");
  });
};

const handleLogin = (event) => {
  event.preventDefault();

  const form = event.currentTarget;
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const email = normalizeEmail(
    document.getElementById("login-email").value,
  );

  // Demo login creates a local profile when this email is new.
  let user = getDemoUserByEmail(email);

  if (!user) {
    const name = email
      .split("@")[0]
      .replace(/[._-]+/g, " ")
      .replace(/\b\w/g, (character) => character.toUpperCase());

    user = createDemoUser({
      name: name || "TradeSphere User",
      email,
    });
  }

  if (!user || !login(user)) {
    showToast("Could not open the demo profile. Check browser storage.", "error");
    return;
  }

  window.location.href = "dashboard.html";
};

const handleSignup = (event) => {
  event.preventDefault();

  const form = event.currentTarget;
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const name = document.getElementById("signup-name").value.trim();
  const email = normalizeEmail(
    document.getElementById("signup-email").value,
  );
  const password = document.getElementById("signup-password").value;
  const confirmation = document.getElementById("signup-confirm").value;

  if (password !== confirmation) {
    showToast("Passwords do not match.", "error");
    return;
  }

  if (getDemoUserByEmail(email)) {
    showToast("A demo profile already exists for this email. Please log in.", "error");
    return;
  }

  const user = createDemoUser({ name, email });

  if (!user || !login(user)) {
    showToast("Could not create the demo profile. Check browser storage.", "error");
    return;
  }

  // Password values are never sent to storage.
  form.reset();
  window.location.href = "dashboard.html";
};

const init = () => {
  initPasswordToggles();
  initGoogleButton();

  document
    .getElementById("login-form")
    ?.addEventListener("submit", handleLogin);

  document
    .getElementById("signup-form")
    ?.addEventListener("submit", handleSignup);
};

init();
