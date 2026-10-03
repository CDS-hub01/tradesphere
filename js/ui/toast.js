// toast.js
// Shows temporary, auto-dismissing notification messages.

const TOAST_DURATION = 4000;

const getToastContainer = () => {
  let container = document.getElementById("toast-container");

  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  return container;
};

export const showToast = (message, type = "success") => {
  const container = getToastContainer();

  const toast = document.createElement("div");
  toast.className = `toast toast--${type}`;
  toast.textContent = message;

  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add("is-visible");
  });

  setTimeout(() => {
    toast.classList.remove("is-visible");

    toast.addEventListener("transitionend", () => {
      toast.remove();
    });
  }, TOAST_DURATION);
};
