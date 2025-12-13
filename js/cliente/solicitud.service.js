// js/cliente/solicitud.service.js
import { http } from "../utils/http.js";

const API_URL = "http://localhost:3000/api/v1/solicitudes";

export function crearSolicitud(data) {
    return http(API_URL, "POST", data);
}