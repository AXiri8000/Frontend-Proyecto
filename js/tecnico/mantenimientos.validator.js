// js/tecnico/mantenimientos.validator.js
export function validateMantenimientoPayload(data) {
  const errors = [];
  if (!data.id_camion || data.id_camion.length > 8) errors.push('id_camion inválido');
  if (!data.id_tipo_mantenimiento) errors.push('id_tipo_mantenimiento requerido');
  if (!data.fecha_realizado) errors.push('fecha_realizado requerido');
  if (data.kilometraje_realizado == null) errors.push('kilometraje_realizado requerido');
  if (data.costo_total == null) errors.push('costo_total requerido');
  return errors;
}