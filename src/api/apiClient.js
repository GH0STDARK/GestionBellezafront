import { API_URL } from "./config";

async function request(method, url, data = null, auth = false) {
  const headers = {
    "Accept": "application/json",
    "Content-Type": "application/json"  // <-- esta ES la correcta para POST/PUT reales
  };

  // Token si la ruta requiere auth
  if (auth) {
    const token = localStorage.getItem("token");
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
  }

  const options = {
    method,
    headers
  };

  // Solo agregar body cuando hay data y método lo permite
  if (data && method !== "GET" && method !== "DELETE") {
    options.body = JSON.stringify(data);
  }

  console.log("📡 FETCH →", API_URL + url);
  console.log("📦 OPTIONS →", options);

  const res = await fetch(API_URL + url, options);

  // Manejo de errores
  if (!res.ok) {
    const errText = await res.text();
    console.error(`❌ ERROR API ${method} ${url}:`, res.status, errText);
    throw new Error(`API error ${res.status}: ${errText}`);
  }

  // Evitar error si la respuesta está vacía
  const contentType = res.headers.get("content-type") || "";
  if (!contentType.includes("application")) return {};

  try {
    return await res.json();
  } catch {
    return {};
  }
}

// Métodos exportados
export const apiGet = (url, auth = false) => request("GET", url, null, auth);
export const apiPost = (url, data, auth = false) => request("POST", url, data, auth);
export const apiPut = (url, data, auth = false) => request("PUT", url, data, auth);
export const apiDelete = (url, auth = false) => request("DELETE", url, null, auth);

export default { apiGet, apiPost, apiPut, apiDelete };
