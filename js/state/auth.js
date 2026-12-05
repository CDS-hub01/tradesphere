// Browser-only demo identity. This is not secure authentication.
const AUTH_KEY = "tradesphere_logged_in";
const USERS_KEY = "tradesphere_demo_users";
const CURRENT_USER_KEY = "tradesphere_current_user";

const normalizeEmail = (email) =>
  String(email || "").trim().toLowerCase();

const readUsers = () => {
  try {
    const storedUsers = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    return Array.isArray(storedUsers) ? storedUsers : [];
  } catch {
    return [];
  }
};

const writeUsers = (users) => {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return true;
  } catch {
    return false;
  }
};

export const isLoggedIn = () => {
  try {
    return localStorage.getItem(AUTH_KEY) === "true";
  } catch {
    return false;
  }
};

export const getDemoUserByEmail = (email) =>
  readUsers().find(
    (user) => normalizeEmail(user.email) === normalizeEmail(email),
  ) || null;

export const createDemoUser = ({ name, email }) => {
  const cleanName = String(name || "").trim();
  const cleanEmail = normalizeEmail(email);

  if (!cleanName || !cleanEmail || getDemoUserByEmail(cleanEmail)) {
    return null;
  }

  const user = {
    id: cleanEmail,
    name: cleanName,
    email: cleanEmail,
    createdAt: new Date().toISOString(),
  };

  return writeUsers([...readUsers(), user]) ? user : null;
};

export const getCurrentUser = () => {
  if (!isLoggedIn()) return null;

  try {
    const email = localStorage.getItem(CURRENT_USER_KEY);
    return getDemoUserByEmail(email);
  } catch {
    return null;
  }
};

export const getUserInitials = (user = getCurrentUser()) => {
  if (!user?.name) return "U";

  const nameParts = user.name.trim().split(/\s+/).filter(Boolean);
  const initials =
    nameParts.length > 1
      ? nameParts[0][0] + nameParts[nameParts.length - 1][0]
      : nameParts[0][0];

  return initials.toUpperCase();
};

export const login = (user) => {
  try {
    const savedUser = user?.email
      ? getDemoUserByEmail(user.email)
      : null;

    if (!savedUser) return false;

    localStorage.setItem(CURRENT_USER_KEY, savedUser.email);
    localStorage.setItem(AUTH_KEY, "true");
    return true;
  } catch {
    return false;
  }
};

export const logout = () => {
  try {
    localStorage.removeItem(AUTH_KEY);
    localStorage.removeItem(CURRENT_USER_KEY);
  } catch {
    // Storage may be unavailable in private or restricted browser contexts.
  }
};

export const requireAuth = () => {
  if (!isLoggedIn()) {
    window.location.href = "login.html";
  }
};
