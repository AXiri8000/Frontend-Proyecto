// js/cliente/solicitud.validator.js
export function validarSolicitud(data) {
    if (!data.tipo_servicio) return "Debe seleccionar un tipo de servicio";
    if (!data.ubicacion) return "Debe ingresar la ubicación";
    if (!data.descripcion) return "Debe ingresar una descripción";

    return null;
}