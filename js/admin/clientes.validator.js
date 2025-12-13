export function validarCliente(data) {
    if (!data.id_cliente || data.id_cliente.trim() === "") {
        return "El ID del cliente es obligatorio";
    }
    if (!data.nombre || data.nombre.trim() === "") {
        return "El nombre del cliente es obligatorio";
    }
    if (!data.direccion || data.direccion.trim() === "") {
        return "La dirección es obligatoria";
    }
    if (!data.telefono || data.telefono.trim() === "") {
        return "El teléfono es obligatorio";
    }
    if (data.correo && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.correo)) {
        return "El correo electrónico no es válido";
    }
    return null; 
}