// js/admin/combustibles.service.js
import { http } from "../utils/http.js";

const BASE_URL = "http://localhost:3000/api/combustible";

export const CombustiblesService = {
    
    listar(params = {}) {
        return http(`${BASE_URL}?${new URLSearchParams(params)}`, "GET");
    },

    obtenerPorId(id) {
        return http(`${BASE_URL}/${id}`, "GET");
    },

    crear(data) {
        return http(BASE_URL, "POST", data);
    },

    actualizar(id, data) {
        return http(`${BASE_URL}/${id}`, "PUT", data);
    },

    eliminar(id) {
        return http(`${BASE_URL}/${id}`, "DELETE");
    }
};