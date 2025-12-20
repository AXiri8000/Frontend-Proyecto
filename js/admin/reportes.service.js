// src/js/admin/reportes.service.js
import { http } from "../utils/http.js";

const BASE = "http://localhost:3000/api/v1/reportes";

export const ReportesService = {
  listar(tipo, filtros = {}) {
    const query = new URLSearchParams(filtros).toString();
    return http(`${BASE}/${tipo}?${query}`, "GET");
  },

  exportar(tipo, filtros = {}) {
    const query = new URLSearchParams(filtros).toString();
    return http(`${BASE}/${tipo}/export?${query}`, "GET");
  }
};