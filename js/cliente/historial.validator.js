// js/cliente/historial.validator.js
import Joi from "joi";
import validate from "../utils/validate.js";

// Validator para filtros del historial de solicitudes
export const validateHistorialQuery = validate(
  Joi.object({
    fecha_inicio: Joi.date().allow(null, ""),
    fecha_fin: Joi.date().allow(null, ""),
    estado: Joi.string()
      .valid("Pendiente", "En proceso", "Finalizado")
      .allow(null, ""),
    tipo_servicio: Joi.string().allow(null, "")
  }),
  "query"
);