import { apiGet, apiPost, apiPut, apiDelete } from "./apiClient";

export function getClientesApi() {
  return apiGet("/Cliente", true);
}

export function getClienteApi(id) {
  return apiGet(`/Cliente/${id}`, true);
}

export function createClienteApi(data) {
  return apiPost("/Cliente", data, true);
}

export function updateClienteApi(id, data) {
  return apiPut(`/Cliente/${id}`, data, true);
}

export function deleteClienteApi(id) {
  return apiDelete(`/Cliente/${id}`, true);
}
