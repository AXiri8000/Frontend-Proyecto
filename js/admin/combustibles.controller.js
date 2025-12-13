// js/admin/combustibles.controller.js
import { CombustiblesService } from "js/admin/combustibles.service.js";
import { CombustiblesUI } from "js/admin/combustibles.ui.js";
import { CombustibleValidator } from "js/admin/combustibles.validator.js";

const tabla = document.getElementById("tablaCombustibles");

// ================================
// Cargar registros
// ================================
async function cargarCombustibles() {
    const filters = {
        id_camion: document.getElementById("filterCamion").value,
        tipo_combustible: document.getElementById("filterTipoCombustible").value,
        fecha_inicio: document.getElementById("filterFechaInicio").value,
        fecha_fin: document.getElementById("filterFechaFin").value,
        km_min: document.getElementById("filterKmMin").value,
        km_max: document.getElementById("filterKmMax").value,
        costo_min: document.getElementById("filterCostoMin").value,
        costo_max: document.getElementById("filterCostoMax").value,
        lugar_carga: document.getElementById("filterLugarCarga").value
    };

    const res = await CombustiblesService.listar(filters);

    CombustiblesUI.renderTabla(res.data || []);
}

// ================================
// Crear nuevo
// ================================
document.getElementById("formNuevoCombustible").addEventListener("submit", async e => {
    e.preventDefault();

    const data = {
        id_camion: document.getElementById("nuevo_id_camion").value,
        kilometraje_actual: parseInt(document.getElementById("nuevo_km_actual").value),
        litros_cargados: parseFloat(document.getElementById("nuevo_litros").value),
        costo_total: parseFloat(document.getElementById("nuevo_costo").value),
        tipo_combustible: document.getElementById("nuevo_tipo_combustible").value,
        lugar_carga: document.getElementById("nuevo_lugar").value,
        observaciones: document.getElementById("nuevo_observaciones").value
    };

    const errors = CombustibleValidator.validateNuevo(data);
    if (errors.length) {
        alert("⚠️ " + errors.join("\n"));
        return;
    }

    await CombustiblesService.crear(data);
    cerrarModal("modalNuevoCombustible");
    cargarCombustibles();
});

// ================================
// Editar
// ================================
tabla.addEventListener("click", async e => {
    if (e.target.classList.contains("btn-edit")) {
        const id = e.target.dataset.id;
        const res = await CombustiblesService.obtenerPorId(id);

        CombustiblesUI.llenarFormularioEditar(res.data);
        abrirModal("modalEditarCombustible");
    }
});

// Guardar edición
document.getElementById("formEditarCombustible").addEventListener("submit", async e => {
    e.preventDefault();

    const id = document.getElementById("editar_id_combustible").value;

    const data = {
        kilometraje_actual: parseInt(document.getElementById("editar_km_actual").value),
        litros_cargados: parseFloat(document.getElementById("editar_litros").value),
        costo_total: parseFloat(document.getElementById("editar_costo").value),
        tipo_combustible: document.getElementById("editar_tipo_combustible").value,
        lugar_carga: document.getElementById("editar_lugar").value,
        observaciones: document.getElementById("editar_observaciones").value
    };

    await CombustiblesService.actualizar(id, data);

    cerrarModal("modalEditarCombustible");
    cargarCombustibles();
});

// ================================
// Eliminar
// ================================
tabla.addEventListener("click", async e => {
    if (e.target.classList.contains("btn-delete")) {
        const id = e.target.dataset.id;

        if (confirm("¿Eliminar este registro de combustible?")) {
            await CombustiblesService.eliminar(id);
            cargarCombustibles();
        }
    }
});

// ================================
// Filtros
// ================================
document.getElementById("btnFiltrar").addEventListener("click", cargarCombustibles);

// Inicial
cargarCombustibles();