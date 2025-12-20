// js/tecnico/inventario.service.js
import { http } from '../utils/http.js';
const BASE = 'http://localhost:3000/api/v1/inventario';

export async function listarInventario(filters = {}) {
  const q = new URLSearchParams(filters).toString();
  return http(`${BASE}?${q}`, 'GET');
}

export async function obtenerItem(id) {
  return http(`${BASE}/${id}`, 'GET');
}

export async function actualizarItem(id, payload) {
  return http(`${BASE}/${id}`, 'PUT', payload);
}

export async function listarAsignaciones(filters = {}) {
  const q = new URLSearchParams(filters).toString();
  return http(`${BASE}/asignaciones?${q}`, 'GET');
}