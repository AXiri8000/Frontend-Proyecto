export const MantenimientosValidator = {
  validarCreacion: (payload) => {
    const errs = [];
    if (!payload.id_camion) errs.push("Vehículo requerido");
    if (!payload.id_tipo_mantenimiento) errs.push("Tipo de mantenimiento requerido");
    if (!payload.fecha_realizado) errs.push("Fecha realizado requerida");
    if (payload.kilometraje_realizado == null) errs.push("Kilometraje realizado requerido");
    return errs;
  },

  validarCerrar: (payload) => {
    const errs = [];
    if (payload.kilometraje_final == null) errs.push("Kilometraje final requerido");
    if (payload.costo_total == null) errs.push("Costo total requerido");
    if (!payload.id_usuario) errs.push("ID usuario es requerido");
    return errs;
  },

  validarTipo: (payload) => {
    const errs = [];
    if (!payload.nombre || payload.nombre.length < 3) errs.push("Nombre mínimo 3 caracteres");
    return errs;
  }
};