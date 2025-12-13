// js/cliente/historial.service.js
import { http } from "../utils/http.js";

const API_URL = "http://localhost:3000/api/v1/solicitudes";

export function obtenerSolicitudesPorCliente(id_cliente) {
    return http(`${API_URL}?id_cliente=${id_cliente}`, "GET");
}