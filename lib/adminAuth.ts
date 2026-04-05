export const ADMIN_AUTH_KEY = "backoffice-admin-authenticated";

export function isAdminAuthenticated() {
  return typeof window !== "undefined" && localStorage.getItem(ADMIN_AUTH_KEY) === "true";
}

export function setAdminAuthenticated() {
  if (typeof window !== "undefined") {
    localStorage.setItem(ADMIN_AUTH_KEY, "true");
  }
}

export function clearAdminAuthenticated() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(ADMIN_AUTH_KEY);
  }
}
