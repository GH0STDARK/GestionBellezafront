import { apiGet, apiPost, apiPut, apiDelete } from "./apiClient";

// Obtener todos los usuarios
export function getUsuariosApi() {
  return apiGet("/Usuario", true);
}

// Obtener usuario por id
export function getUsuarioApi(id) {
  return apiGet(`/Usuario/${id}`, true);
}

// Crear usuario
export function createUsuarioApi(data) {
  return apiPost("/Usuario", data, true);
}

// Actualizar usuario
export function updateUsuarioApi(id, data) {
  return apiPut(`/Usuario/${id}`, data, true);
}

// Eliminar usuario
export function deleteUsuarioApi(id) {
  return apiDelete(`/Usuario/${id}`, true);
}
