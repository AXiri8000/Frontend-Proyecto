// src/js/admin/inventario.controller.js
import { InventarioService } from "js/admin/inventario.service.js";
import { InventarioUI } from "js/admin/inventario.ui.js";
import { InventarioValidator } from "js/admin/inventario.validator.js";

// Helpers
function abrirModal(id) { document.getElementById(id).classList.add("active"); }
function cerrarModal(id) { document.getElementById(id).classList.remove("active"); }

// ===============================
//       INVENTARIO PRINCIPAL
// ===============================
async function cargarInventario(page = 1, pageSize = 50) {
    const filtros = InventarioUI.obtenerFiltros();
    filtros.page = page;
    filtros.pageSize = pageSize;

    Object.keys(filtros).forEach(k => filtros[k] === "" && delete filtros[k]);

    try {
        const res = await InventarioService.listar(filtros);
        const lista = res.data ?? res;
        InventarioUI.mostrarInventario(lista);
    } catch (err) {
        alert("Error al cargar inventario: " + err.message);
    }
}

document.getElementById("btnFiltrarInventario")?.addEventListener("click", cargarInventario);

document.getElementById("btnNuevoInventario")?.addEventListener("click", () => {
    InventarioUI.limpiarFormNuevo();
    abrirModal("modalInventarioNuevo");
});

document.getElementById("formNuevoInventario")?.addEventListener("submit", async e => {
    e.preventDefault();

    const payload = InventarioUI.obtenerFormularioNuevo();
    const errs = InventarioValidator.validarCreacion(payload);

    if (errs.length) return alert("⚠️ " + errs.join("\n"));

    try {
        await InventarioService.crear(payload);
        cerrarModal("modalInventarioNuevo");
        cargarInventario();
        alert("✅ Ítem agregado correctamente");
    } catch (err) {
        alert("Error al crear inventario: " + err.message);
    }
});

// EDITAR
document.getElementById("formEditarInventario")?.addEventListener("submit", async e => {
    e.preventDefault();

    const { id, data } = InventarioUI.obtenerFormularioEditar();
    const errs = InventarioValidator.validarActualizacion(data);

    if (errs.length) return alert("⚠️ " + errs.join("\n"));

    try {
        await InventarioService.actualizar(id, data);
        cerrarModal("modalInventarioEditar");
        cargarInventario();
        alert("✅ Inventario actualizado");
    } catch (err) {
        alert("Error al actualizar: " + err.message);
    }
});

// CLICK en tabla inventario para EDITAR
document.querySelector("#tblInventario")?.addEventListener("click", async e => {
    if (e.target.classList.contains("btn-editar-inv")) {
        const id = e.target.dataset.id;
        try {
            const res = await InventarioService.obtener(id);
            InventarioUI.llenarFormEditar(res.data ?? res);
            abrirModal("modalInventarioEditar");
        } catch (err) {
            alert("No se pudo cargar el ítem.");
        }
    }
});

// ===============================
//      ASIGNACIÓN INVENTARIO
// ===============================
async function cargarAsignaciones() {
    const filtros = InventarioUI.obtenerFiltrosAsignaciones();
    Object.keys(filtros).forEach(k => filtros[k] === "" && delete filtros[k]);

    try {
        const res = await InventarioService.listarAsignaciones(filtros);
        const lista = res.data ?? res;
        InventarioUI.mostrarAsignaciones(lista);
    } catch (err) {
        alert("Error al cargar asignaciones: " + err.message);
    }
}

document.getElementById("btnFiltrarAsignaciones")?.addEventListener("click", cargarAsignaciones);

document.getElementById("btnNuevoAsignacion")?.addEventListener("click", () => {
    InventarioUI.limpiarFormAsignacion();
    abrirModal("modalAsignacionNueva");
});

document.getElementById("formNuevaAsignacion")?.addEventListener("submit", async e => {
    e.preventDefault();

    const payload = InventarioUI.obtenerFormularioAsignacion();
    const errs = InventarioValidator.validarAsignacion(payload);

    if (errs.length) return alert("⚠️ " + errs.join("\n"));

    try {
        await InventarioService.asignar(payload);
        cerrarModal("modalAsignacionNueva");
        cargarAsignaciones();
        alert("✅ Asignación registrada");
    } catch (err) {
        alert("Error al registrar asignación: " + err.message);
    }
});

// EDITAR ASIGNACIÓN
document.getElementById("formEditarAsignacion")?.addEventListener("submit", async e => {
    e.preventDefault();

    const { id_asignacion, data } = InventarioUI.obtenerFormularioEditarAsignacion();
    const errs = InventarioValidator.validarActualizarAsignacion(data);

    if (errs.length) return alert("⚠️ " + errs.join("\n"));

    try {
        await InventarioService.actualizarAsignacion(id_asignacion, data);
        cerrarModal("modalAsignacionEditar");
        cargarAsignaciones();
        alert("✅ Asignación actualizada");
    } catch (err) {
        alert("Error al actualizar asignación: " + err.message);
    }
});

// CLICK tabla asignaciones
document.querySelector("#tblAsignaciones")?.addEventListener("click", async e => {
    if (e.target.classList.contains("btn-editar-asig")) {
        const id = e.target.dataset.id;
        try {
            const res = await InventarioService.obtener(id); // Si tu backend tiene GET específico
            InventarioUI.llenarFormEditarAsignacion(res.data ?? res);
            abrirModal("modalAsignacionEditar");
        } catch {
            alert("No se pudo cargar asignación.");
        }
    }

    if (e.target.classList.contains("btn-eliminar-asig")) {
        const id = e.target.dataset.id;
        if (!confirm("¿Eliminar asignación?")) return;

        try {
            await InventarioService.eliminarAsignacion(id, { id_usuario: 1 });
            cargarAsignaciones();
            alert("🗑️ Asignación eliminada.");
        } catch (err) {
            alert("Error al eliminar: " + err.message);
        }
    }
});

// CARGA INICIAL
cargarInventario();
cargarAsignaciones();