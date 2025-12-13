// src/js/admin/permisos.validator.js
export const PermisosValidator = {
  validarCreacion(data) {
    const errs = [];
    if (!data.modulo || data.modulo.length === 0) errs.push("El módulo es requerido.");
    else if (data.modulo.length > 50) errs.push("El módulo no puede exceder 50 caracteres.");

    const acciones = ["Crear", "Leer", "Actualizar", "Eliminar"];
    if (!acciones.includes(data.accion)) errs.push("La acción debe ser: Crear, Leer, Actualizar o Eliminar.");

    if (data.descripcion && data.descripcion.length > 200) errs.push("La descripción no puede exceder 200 caracteres.");

    return errs;
  },

  validarActualizacion(data) {
    const errs = [];
    if (data.modulo !== undefined && data.modulo.length > 50) errs.push("El módulo no puede exceder 50 caracteres.");
    const acciones = ["Crear", "Leer", "Actualizar", "Eliminar"];
    if (data.accion !== undefined && !acciones.includes(data.accion)) errs.push("Acción inválida.");
    if (data.descripcion !== undefined && data.descripcion.length > 200) errs.push("La descripción no puede exceder 200 caracteres.");
    return errs;
  }
};