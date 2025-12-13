// src/js/admin/camiones.validator.js

export function validarNuevoCamion(data) {
    if (!data.id_camion || data.id_camion.trim() === "") {
        return "El ID del camión es obligatorio";
    }
    if (!data.placa || data.placa.trim() === "") {
        return "La placa es obligatoria";
    }
    if (!data.modelo || data.modelo.trim() === "") {
        return "El modelo es obligatorio";
    }
    if (!data.anio_fabricacion || isNaN(data.anio_fabricacion)) {
        return "El año de fabricación es obligatorio y debe ser un número";
    }
    if (!data.capacidad_toneladas || isNaN(data.capacidad_toneladas)) {
        return "La capacidad en toneladas es obligatoria y debe ser un número";
    }
    return null;
}

export function validarEditarCamion(data) {
    if (!data.modelo || data.modelo.trim() === "") {
        return "El modelo es obligatorio";
    }
    if (!data.capacidad_toneladas || isNaN(data.capacidad_toneladas)) {
        return "La capacidad en toneladas es obligatoria y debe ser un número";
    }
    if (!data.kilometraje_actual || isNaN(data.kilometraje_actual)) {
        return "El kilometraje actual es obligatorio y debe ser un número";
    }
    if (!data.estado_operativo || data.estado_operativo.trim() === "") {
        return "El estado operativo es obligatorio";
    }
    return null;
}

export function validarRetirarCamion(data) {
    if (!data.motivo || data.motivo.trim() === "") {
        return "Debe indicar un motivo para retirar el camión";
    }
    return null;
}