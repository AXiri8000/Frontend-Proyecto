// src/js/admin/servicios.validator.js
export const ServiciosValidator = {
  validarCreacion(data) {
    const errs = [];

    if (!data.id_cliente) errs.push("El ID del cliente es requerido.");
    if (!data.tipo_servicio) errs.push("El tipo de servicio es requerido.");

    if (!data.ubicacion_origen || data.ubicacion_origen.length > 200)
      errs.push("La ubicación origen es requerida y no puede exceder 200 caracteres.");

    if (!data.ubicacion_destino || data.ubicacion_destino.length > 200)
      errs.push("La ubicación destino es requerida y no puede exceder 200 caracteres.");

    return errs;
  },

  validarAsignacion(data) {
    const errs = [];
    if (!data.id_servicio) errs.push("ID del servicio requerido.");
    if (!data.id_camion) errs.push("ID del camión requerido.");
    if (!data.id_usuario_asigno) errs.push("ID del usuario que asigna requerido.");
    return errs;
  }
};