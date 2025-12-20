import { http } from "../utils/http.js";

const BASE_URL = "http://localhost:3000/api/v1/alertas";

export const AlertasService = {
    listar() {
        return http(BASE_URL, "GET");
    },

    obtener(id) {
        return http(`${BASE_URL}/${id}`, "GET");
    },

    crear(data) {
        return http(BASE_URL, "POST", data);
    },

    actualizarEstado(id, data) {
        return http(`${BASE_URL}/${id}/estado`, "PATCH", data);
    },

    eliminar(id) {
        return http(`${BASE_URL}/${id}`, "DELETE");
    }
};