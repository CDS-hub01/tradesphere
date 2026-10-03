// auth.js
// Owns the "is this user logged in" state, stored in localStorage.
// The ONLY file that should read or write this flag directly.

const AUTH_STORAGE_KEY = "tradesphere_logged_in";

export const isLoggedIn = () => {
  return localStorage.getItem(AUTH_STORAGE_KEY) === "true";
};

export const login = () => {
  localStorage.setItem(AUTH_STORAGE_KEY, "true");
};

export const logout = () => {
  localStorage.removeItem(AUTH_STORAGE_KEY);
};

// Called at the very top of every app page's init(). If nobody's
// logged in, redirect to login.html immediately, before the rest
// of that page's code (fetching data, rendering) even runs.
export const requireAuth = () => {
  if (!isLoggedIn()) {
    window.location.href = "login.html";
  }
};
