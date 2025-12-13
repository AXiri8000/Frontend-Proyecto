// src/js/admin/usuarios.validator.js
export const UsuariosValidator = {

  validarCreacion(data) {
    const errs = [];

    if (!data.username || data.username.length < 4)
      errs.push("Username inválido (mínimo 4 caracteres).");

    if (!data.nombre_completo || data.nombre_completo.length < 3)
      errs.push("Nombre completo requerido.");

    if (!data.correo || !data.correo.includes("@"))
      errs.push("Correo inválido.");

    if (!data.password || data.password.length < 8)
      errs.push("La contraseña debe tener al menos 8 caracteres.");

    if (!data.id_rol)
      errs.push("Debe seleccionar un rol.");

    return errs;
  },

  validarEdicion(data) {
    const errs = [];

    if (!data.nombre_completo)
      errs.push("Nombre completo requerido.");

    if (!data.correo)
      errs.push("Correo requerido.");

    return errs;
  }

};