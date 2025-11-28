import { apiGet, apiPost, apiPut, apiDelete } from "./apiClient";

export function getServiciosApi() {
  return apiGet("/Servicio", true);
}

export function getServicioApi(id) {
  return apiGet(`/Servicio/${id}`, true);
}

export function createServicioApi(data) {
  return apiPost("/Servicio", data, true);
}

export function updateServicioApi(id, data) {
  return apiPut(`/Servicio/${id}`, data, true);
}

export function deleteServicioApi(id) {
  return apiDelete(`/Servicio/${id}`, true);
}
