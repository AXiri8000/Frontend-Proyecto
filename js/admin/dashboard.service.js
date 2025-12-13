// src/js/admin/dashboard.service.js
import { http } from "../utils/http.js";

const BASE = "http://localhost:3000/api/dashboard";

export const DashboardService = {

  resumenFlota() {
    return http(`${BASE}/resumen-flota`, "GET");
  },

  ingresosMensuales({ año }) {
    return http(`${BASE}/ingresos-mensuales?año=${año}`, "GET");
  },

  ingresosPorCliente({ año }) {
    return http(`${BASE}/ingresos-por-cliente?año=${año}`, "GET");
  },

  consumoCombustible({ mes, año }) {
    const query = new URLSearchParams({ mes, año }).toString();
    return http(`${BASE}/consumo-combustible?${query}`, "GET");
  },

  usoFlota({ mes, año }) {
    const query = new URLSearchParams({ mes, año }).toString();
    return http(`${BASE}/uso-flota?${query}`, "GET");
  },

  serviciosRecientes(limit = 5) {
    return http(`${BASE}/servicios-recientes?limit=${limit}`, "GET");
  },

  alertasRecientes(limit = 5) {
    return http(`${BASE}/alertas-recientes?limit=${limit}`, "GET");
  }
};