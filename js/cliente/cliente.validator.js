// js/cliente/cliente.validator.js
export function validarPerfil(data) {
    if (!data.nombre) return "El nombre es obligatorio";
    if (!data.telefono) return "El teléfono es obligatorio";
    if (!data.direccion) return "La dirección es obligatoria";

    return null;
}