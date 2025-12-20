// js/tecnico/reportes.service,js
import { http } from '../utils/http.js';
const BASE = 'http://localhost:3000/api/v1/reportes';

export async function getCostosMantenimiento(filters = {}) {
  const q = new URLSearchParams(filters).toString();
  return http(`${BASE}/costos-mantenimiento?${q}`, 'GET');
}

export async function getInventarioUtilizado(filters = {}) {
  const q = new URLSearchParams(filters).toString();
  return http(`${BASE}/inventario-utilizado?${q}`, 'GET');
}