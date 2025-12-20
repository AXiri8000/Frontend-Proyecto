// src/js/admin/inventario.service.js
import { http } from "../utils/http.js";

const BASE = "http://localhost:3000/api/v1/inventario";

export const InventarioService = {
    listar(filters = {}) {
        const query = new URLSearchParams(filters).toString();
        return http(`${BASE}?${query}`, "GET");
    },

    obtener(id) {
        return http(`${BASE}/${id}`, "GET");
    },

    crear(data) {
        return http(BASE, "POST", data);
    },

    actualizar(id, data) {
        return http(`${BASE}/${id}`, "PUT", data);
    },

    // ======================
    //  ASIGNACIONES
    // ======================

    listarAsignaciones(filters = {}) {
        const query = new URLSearchParams(filters).toString();
        return http(`${BASE}/asignacion?${query}`, "GET");
    },

    asignar(data) {
        return http(`${BASE}/asignacion`, "POST", data);
    },

    actualizarAsignacion(id, data) {
        return http(`${BASE}/asignacion/${id}`, "PUT", data);
    },

    eliminarAsignacion(id, data) {
        return http(`${BASE}/asignacion/${id}`, "DELETE", data);
    }
};