// js/cliente/cliente.service.js
import { http } from "../utils/http.js";

const API_URL = "http://localhost:3000/api/v1/clientes";

// Solicituda para obtener la información del cliente según su ID
export function getCliente(id) {
    return http(`${API_URL}/${id}`, "GET");
}

// Solicitud para actualizar informcaión del cliente
export function updateCliente(id, data) {
    return http(`${API_URL}/${id}`, "PUT", data);
}