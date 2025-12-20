// js/tecnico/mantenimientos.service,js
import { http } from '../utils/http.js';
const BASE = 'http://localhost:3000/api/v1/mantenimientos';

export async function listarMantenimientos(filters = {}) {
  const q = new URLSearchParams(filters).toString();
  return http(`${BASE}?${q}`, 'GET');
}

export async function obtenerMantenimiento(id) {
  return http(`${BASE}/${id}`, 'GET');
}

export async function crearMantenimiento(payload) {
  return http(BASE, 'POST', payload);
}

export async function actualizarMantenimiento(id, payload) {
  return http(`${BASE}/${id}`, 'PUT', payload);
}

export async function listarTiposMantenimiento() {
  return http(`${BASE}/tipos`, 'GET');
}