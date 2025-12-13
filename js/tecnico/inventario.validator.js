// js/tecnico/inventario.validator.js
export function validateUpdateInventario(data) {
  const errors = [];
  if (data.nombre && data.nombre.length < 3) errors.push('Nombre muy corto');
  if (data.cantidad_disponible != null && data.cantidad_disponible < 0) errors.push('Cantidad no puede ser negativa');
  return errors;
}