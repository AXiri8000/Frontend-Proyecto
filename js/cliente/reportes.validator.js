// js/cliente/reportes.validator.js
export function validarFechas(fecha_inicio, fecha_fin) {
    if (fecha_inicio && fecha_fin && fecha_inicio > fecha_fin) {
        return "La fecha de inicio no puede ser mayor que la fecha fin.";
    }
    return null;
}