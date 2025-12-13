// src/js/admin/inventario.validator.js
export const InventarioValidator = {

    validarCreacion(data) {
        const errs = [];

        if (!data.nombre || data.nombre.length < 3)
            errs.push("El nombre es obligatorio y debe tener al menos 3 caracteres.");

        if (!data.unidad_medida)
            errs.push("Debe seleccionar la unidad de medida.");

        if (isNaN(data.costo_unitario) || data.costo_unitario <= 0)
            errs.push("El costo unitario debe ser mayor a 0.");

        if (!data.categoria)
            errs.push("Debe seleccionar una categoría.");

        return errs;
    },

    validarActualizacion(data) {
        const errs = [];
        if (data.costo_unitario !== undefined && data.costo_unitario < 0)
            errs.push("Costo inválido.");
        return errs;
    },

    validarAsignacion(data) {
        const errs = [];

        if (!data.id_camion)
            errs.push("Debe especificar un camión.");

        if (data.cantidad_asignada < 1)
            errs.push("La cantidad asignada debe ser mayor a 0.");

        return errs;
    },

    validarActualizarAsignacion(data) {
        const errs = [];

        if (data.cantidad_asignada < 1)
            errs.push("Cantidad inválida.");

        return errs;
    }
};