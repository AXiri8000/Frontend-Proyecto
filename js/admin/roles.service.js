// src/js/admin/roles.service.js
import { http } from "../utils/http.js";

const BASE = "http://localhost:3000/api/v1/roles";

export const RolesService = {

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

  asignarPermiso(id_rol, id_permiso) {
    return http(`${BASE}/${id_rol}/permisos`, "POST", { id_permiso });
  },

  eliminarPermiso(id_rol, id_permiso) {
    return http(`${BASE}/${id_rol}/permisos/${id_permiso}`, "DELETE");
  }

};