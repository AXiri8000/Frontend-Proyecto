// js/cliente/reportes.service.js
import { http } from "../utils/http.js";

const API = "http://localhost:3000/api/v1/reportes";

export function obtenerEvaluaciones(params) {
    return http(`${API}/evaluaciones-chofer?${params}`, "GET");
}

export function obtenerSatisfaccion(params) {
    return http(`${API}/satisfaccion-cliente?${params}`, "GET");
}

export function obtenerTiempos(params) {
    return http(`${API}/tiempos-servicio?${params}`, "GET");
}