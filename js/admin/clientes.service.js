// js/admin/clientes.service.js
import { http } from "../utils/http.js";

const BASE_URL = "http://localhost:3000/api/v1/clientes";

export const ClientesService = {
  listar(filters = {}) {
    const query = new URLSearchParams(filters).toString();
    return http(`${BASE_URL}?${query}`, "GET");
  },

  obtener(id) {
    return http(`${BASE_URL}/${id}`, "GET");
  },

  crear(data) {
    return http(BASE_URL, "POST", data);
  },

  actualizar(id, data) {
    return http(`${BASE_URL}/${id}`, "PUT", data);
  },

  desactivar(id) {
    return http(`${BASE_URL}/${id}`, "DELETE");
  },

  activar(id) {
    return http(`${BASE_URL}/${id}/activar`, "PATCH");
  }
};