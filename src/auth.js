// ==========================
// AUTH LOCAL
// ==========================

export function saveToken(token) {
  localStorage.setItem("token", token);
}

export function getToken() {
  return localStorage.getItem("token");
}

export function saveUser(user) {
  // user = { id, nombreCompleto, email, rol }
  localStorage.setItem("user", JSON.stringify(user));
}

export function getUser() {
  const u = localStorage.getItem("user");
  return u ? JSON.parse(u) : null;
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

export function isLogged() {
  return !!localStorage.getItem("token");
}
