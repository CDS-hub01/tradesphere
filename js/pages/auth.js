// auth.js
// Handles both login.html and signup.html, since they share the same
// shell. No real backend exists, so a "successful" submission just
// means the form was valid, then redirects straight into the dashboard.
// The Google button is a visual-only placeholder, honestly flagged via
// a toast, see the "Continue with Google" write-up for why.

import { showToast } from "../ui/toast.js";
import { login } from "../state/auth.js";

const initPasswordToggles = () => {
  const toggles = document.querySelectorAll(".password-toggle");

  toggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const targetId = toggle.dataset.target;
      const input = document.getElementById(targetId);

      if (!input) {
        return;
      }

      const isCurrentlyHidden = input.type === "password";

      input.type = isCurrentlyHidden ? "text" : "password";
      toggle.classList.toggle("is-visible", isCurrentlyHidden);
    });
  });
};

const initGoogleButton = () => {
  const googleBtn = document.getElementById("google-signin-btn");

  if (!googleBtn) {
    return;
  }

  googleBtn.addEventListener("click", () => {
    showToast(
      "Google sign-in isn't connected yet, this is a demo button.",
      "error",
    );
  });
};

const handleLoginSubmit = (event) => {
  event.preventDefault();

  const form = event.target;

  if (!form.checkValidity()) {
    showToast("Please fill in all required fields.", "error");
    return;
  }

  login();
  window.location.href = "dashboard.html";
};

const handleSignupSubmit = (event) => {
  event.preventDefault();

  const form = event.target;

  if (!form.checkValidity()) {
    showToast("Please fill in all required fields.", "error");
    return;
  }

  const password = document.getElementById("signup-password").value;
  const confirmPassword = document.getElementById("signup-confirm").value;

  if (password !== confirmPassword) {
    showToast("Passwords do not match.", "error");
    return;
  }

  login();
  window.location.href = "dashboard.html";
};

const init = () => {
  initPasswordToggles();
  initGoogleButton();

  const loginForm = document.getElementById("login-form");
  const signupForm = document.getElementById("signup-form");

  if (loginForm) {
    loginForm.addEventListener("submit", handleLoginSubmit);
  }

  if (signupForm) {
    signupForm.addEventListener("submit", handleSignupSubmit);
  }
};

init();
