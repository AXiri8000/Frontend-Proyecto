// src/js/admin/rutas.validator.js
export const RutasValidator = {
  
  validarCreacion(data) {
    const errs = [];

    if (!data.id_servicio) errs.push("El ID del servicio es obligatorio.");

    if (data.distancia_km !== undefined && data.distancia_km < 0)
      errs.push("La distancia no puede ser negativa.");

    if (data.tiempo_estimado_minutos !== undefined && data.tiempo_estimado_minutos < 0)
      errs.push("El tiempo estimado no puede ser negativo.");

    if (data.tiempo_real_minutos !== undefined && data.tiempo_real_minutos < 0)
      errs.push("El tiempo real no puede ser negativo.");

    return errs;
  },

  validarActualizacion(data) {
    const errs = [];

    if (data.distancia_km < 0) errs.push("La distancia no puede ser negativa.");
    if (data.tiempo_estimado_minutos < 0) errs.push("El tiempo estimado no puede ser negativo.");
    if (data.tiempo_real_minutos < 0) errs.push("El tiempo real no puede ser negativo.");

    return errs;
  }
};