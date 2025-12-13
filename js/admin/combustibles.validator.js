// js/admin/combustibles.validator.js

export const CombustibleValidator = {
    
    validateNuevo(data) {
        const errors = [];

        if (!data.id_camion) errors.push("ID del camión es obligatorio");
        if (!data.kilometraje_actual || data.kilometraje_actual < 0)
            errors.push("El kilometraje debe ser mayor o igual a 0");
        if (!data.litros_cargados || data.litros_cargados <= 0)
            errors.push("Los litros cargados deben ser mayores a 0");
        if (!data.costo_total || data.costo_total <= 0)
            errors.push("El costo debe ser mayor a 0");

        if (!data.tipo_combustible)
            errors.push("Debe seleccionar un tipo de combustible");

        return errors;
    },

    validateEditar(data) {
        const errors = [];
        if (data.kilometraje_actual < 0) errors.push("Kilometraje inválido");
        if (data.litros_cargados <= 0) errors.push("Litros inválidos");
        if (data.costo_total <= 0) errors.push("Costo inválido");
        return errors;
    },

    validateFiltros(filters) {
        return []; // No necesitamos validar nada de este lado
    }
};