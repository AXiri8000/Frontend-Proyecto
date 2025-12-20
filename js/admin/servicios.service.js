// src/js/admin/servicios.service.js
import { http } from "../utils/http.js";

const BASE = "http://localhost:3000/api/v1/servicios";

export const ServiciosService = {
  listar(filters = {}) {
    const query = new URLSearchParams(filters).toString();
    return http(`${BASE}?${query}`, "GET");
  },

  obtener(id) {
    return http(`${BASE}/${id}`, "GET");
  },

  crear(data) {
    return http(BASE, "POST", data);
  },

  actualizar(id, data) {
    return http(`${BASE}/${id}`, "PUT", data);
  },

  eliminar(id) {
    return http(`${BASE}/${id}`, "DELETE");
  },

  asignar(data) {
    return http(`${BASE}/asignar`, "POST", data);
  },

  iniciar(id) {
    return http(`${BASE}/${id}/iniciar`, "PUT");
  },

  completar(id, data = {}) {
    return http(`${BASE}/${id}/completar`, "PUT", data);
  }
};