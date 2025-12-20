// src/js/admin/usuarios.service.js
import { http } from "../utils/http.js";

const BASE = "http://localhost:3000/api/v1/users";

export const UsuariosService = {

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

  desactivar(id) {
    return http(`${BASE}/${id}`, "DELETE");
  },

  activar(id) {
    return http(`${BASE}/${id}/activate`, "PUT");
  },

  cambiarRol(id, id_rol) {
    return http(`${BASE}/${id}/role`, "PUT", { id_rol });
  },

  desbloquear(id) {
    return http(`${BASE}/${id}/unlock`, "PUT");
  }

};