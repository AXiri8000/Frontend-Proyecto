// src/js/admin/roles.validator.js
export const RolesValidator = {

  validarCreacion(data) {
    const errs = [];
    if (!data.nombre_rol || data.nombre_rol.length < 3)
      errs.push("Nombre del rol inválido (mínimo 3 caracteres).");
    return errs;
  },

  validarEdicion(data) {
    const errs = [];
    if (!data.nombre_rol || data.nombre_rol.length < 3)
      errs.push("Nombre del rol inválido (mínimo 3 caracteres).");
    return errs;
  }

};