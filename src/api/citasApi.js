import { apiGet, apiPost, apiPut, apiDelete } from "./apiClient";

// GET todas las citas
export function getCitasApi() {
  return apiGet("/Cita", true);
}

// GET cita por ID
export function getCitaApi(id) {
  return apiGet(`/Cita/${id}`, true);
}

// POST crear cita
export function createCitaApi(data) {
  return apiPost("/Cita", data, true);
}

// PUT actualizar estado
export function updateEstadoCitaApi(id, estado) {
  return apiPut(`/Cita/${id}/estado`, { estado }, true);
}

// DELETE cita
export function deleteCitaApi(id) {
  return apiDelete(`/Cita/${id}`, true);
}

// POST validar disponibilidad
export function validarDisponibilidadApi(data) {
  return apiPost("/Cita/validar-disponibilidad", data, true);
}
