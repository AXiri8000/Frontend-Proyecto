// js/admin/evaluaciones.validator.js
export const EvaluacionesValidator = {
  validarNuevo(payload) {
    const errs = [];

    if (!payload.id_servicio || Number(payload.id_servicio) < 1) {
      errs.push("El campo id_servicio es obligatorio y debe ser un número válido.");
    }

    if (!payload.id_cliente || payload.id_cliente.trim() === "") {
      errs.push("El campo id_cliente es obligatorio.");
    }

    const svc = Number(payload.calificacion_servicio);
    const chf = Number(payload.calificacion_chofer);
    if (!svc || svc < 1 || svc > 5) errs.push("Calificación del servicio debe ser un número entre 1 y 5.");
    if (!chf || chf < 1 || chf > 5) errs.push("Calificación del chofer debe ser un número entre 1 y 5.");

    ["tiempo_respuesta", "profesionalismo", "estado_vehiculo"].forEach(key => {
      const v = payload[key];
      if (v !== "" && v !== undefined && v !== null) {
        const n = Number(v);
        if (!Number.isInteger(n) || n < 1 || n > 5) {
          errs.push(`${key} debe ser entero entre 1 y 5 si se proporciona.`);
        }
      }
    });

    if (payload.comentario && payload.comentario.length > 2000) {
      errs.push("El comentario es demasiado largo (máx. 2000 caracteres).");
    }

    return errs;
  }
};