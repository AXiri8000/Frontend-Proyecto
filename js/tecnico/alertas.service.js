// js/tecnico/alertas.service.js
import { http } from '../utils/http.js';
const BASE = 'http://localhost:3000/api/v1/alertas';

export async function listarAlertas(filters = {}) {
  const q = new URLSearchParams(filters).toString();
  return http(`${BASE}?${q}`, 'GET');
}

export async function obtenerAlerta(id) {
  return http(`${BASE}/${id}`, 'GET');
}