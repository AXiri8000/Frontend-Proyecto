// js/admin/evaluaciones.service.js
import { http } from "../utils/http.js";

const BASE_URL = "http://localhost:3000/api/v1/evaluaciones";

export const EvaluacionesService = {
  listar(params = {}) {
    const qs = new URLSearchParams(params).toString();
    return http(`${BASE_URL}?${qs}`, "GET");
  },

  obtener(id) {
    return http(`${BASE_URL}/${id}`, "GET");
  },

  crear(data) {
    return http(BASE_URL, "POST", data);
  },
};