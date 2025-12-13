// js/utils/auth.js
export function logout() {
  localStorage.clear();
  window.location.href = "../../panels/auth/login.html";
}

export function getUser() {
  return {
    id: localStorage.getItem("userId"),
    rol: localStorage.getItem("rol")
  };
}

export function isAuthenticated() {
  return !!localStorage.getItem("token");
}