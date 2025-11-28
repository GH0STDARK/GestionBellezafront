// src/api/pagosApi.js
import { apiGet, apiPost, apiPut, apiDelete } from "./apiClient";

// Obtener todos los pagos
export function getPagosApi() {
  return apiGet("/Pago", true);
}

// Obtener un pago por id
export function getPagoApi(id) {
  return apiGet(`/Pago/${id}`, true);
}

// Crear un nuevo pago
export function createPagoApi(data) {
  return apiPost("/Pago", data, true);
}

// Actualizar un pago
export function updatePagoApi(id, data) {
  return apiPut(`/Pago/${id}`, data, true);
}

// Eliminar un pago
export function deletePagoApi(id) {
  return apiDelete(`/Pago/${id}`, true);
}

// Obtener pagos por cita (asumiendo endpoint /Pago/cita/{idCita})
export function getPagosPorCitaApi(idCita) {
  return apiGet(`/Pago/cita/${idCita}`, true);
}
