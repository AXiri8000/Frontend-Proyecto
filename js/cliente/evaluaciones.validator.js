// js/cliente/evaluaciones.validator.js
export const EvaluacionesValidator = {
  validarCrear(data) {
    if (!data.id_servicio) return "Debe seleccionar un servicio.";
    if (!data.calificacion) return "Debe elegir una calificación.";

    const cal = Number(data.calificacion);

    if (isNaN(cal) || cal < 1 || cal > 5)
      return "La calificación debe ser un número entre 1 y 5.";

    if (data.comentario.length > 300)
      return "El comentario no puede superar los 300 caracteres.";

    return null; // Sin errores
  }
};