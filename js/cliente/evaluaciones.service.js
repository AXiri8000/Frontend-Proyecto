// js/cliente/evaluaciones.service.js
const API_BASE = "http://localhost:3000/api/v1/evaluaciones";

export const EvaluacionesService = {
  async listarEvaluacionesCliente() {
    const response = await fetch(`${API_BASE}/mis-evaluaciones`, {
      method: "GET",
      credentials: "include"
    });

    return await response.json();
  },

  async crearEvaluacion(data) {
    const response = await fetch(`${API_BASE}`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    return await response.json();
  },

  async listarServiciosPendientesEvaluar() {
    const response = await fetch(`${API_BASE}/pendientes`, {
      method: "GET",
      credentials: "include"
    });

    return await response.json();
  }
};