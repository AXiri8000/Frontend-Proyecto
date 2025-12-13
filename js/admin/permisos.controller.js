// src/js/admin/permisos.controller.js
import { PermisosService } from "js/admin/permisos.service.js";
import { PermisosUI } from "js/admin/permisos.ui.js";
import { PermisosValidator } from "js/admin/permisos.validator.js";

// Helpers - si ya existen globales en script.js puedes omitir/usar los tuyos
function abrirModal(id) { document.getElementById(id).classList.add("active"); }
function cerrarModal(id) { document.getElementById(id).classList.remove("active"); }

// Estado de paginación
let paginaActual = 1;
const pageSize = 10;

// Cargar permisos con filtros y paginación
async function cargarPermisos(page = 1) {
  paginaActual = page;
  const filtros = PermisosUI.obtenerFiltros();
  filtros.page = page;
  filtros.pageSize = pageSize;
  // limpiar filtros vacíos
  Object.keys(filtros).forEach(k => filtros[k] === "" && delete filtros[k]);

  try {
    const res = await PermisosService.listar(filtros);
    // Si la API responde con wrapper paginado -> res.data (estilo ApiResponse)
    const lista = (res && res.data) ? (res.data) : (res ?? []);
    // Si la API devolviera directamente un array, lista será res
    PermisosUI.mostrarPermisos(lista);
    PermisosUI.mostrarPagina(paginaActual);
  } catch (err) {
    alert("Error al cargar permisos: " + (err.message || err));
  }
}

// EVENTOS UI
document.getElementById("btnFiltrarPermisos")?.addEventListener("click", () => cargarPermisos(1));
document.getElementById("btnNuevoPermiso")?.addEventListener("click", () => {
  PermisosUI.limpiarFormNuevo();
  abrirModal("modalNuevoPermiso");
});

// FORM NUEVO
document.getElementById("formNuevoPermiso")?.addEventListener("submit", async e => {
  e.preventDefault();
  const payload = PermisosUI.obtenerFormularioNuevo();
  const errs = PermisosValidator.validarCreacion(payload);
  if (errs.length) return alert("⚠️ " + errs.join("\n"));

  try {
    await PermisosService.crear(payload);
    cerrarModal("modalNuevoPermiso");
    cargarPermisos(1);
    alert("✅ Permiso creado");
  } catch (err) {
    alert("Error al crear permiso: " + (err.message || err));
  }
});

// FORM EDITAR
document.getElementById("formEditarPermiso")?.addEventListener("submit", async e => {
  e.preventDefault();
  const { id, data } = PermisosUI.obtenerFormularioEditar();
  const errs = PermisosValidator.validarActualizacion(data);
  if (errs.length) return alert("⚠️ " + errs.join("\n"));

  try {
    await PermisosService.actualizar(id, data);
    cerrarModal("modalEditarPermiso");
    cargarPermisos(paginaActual);
    alert("✅ Permiso actualizado");
  } catch (err) {
    alert("Error al actualizar permiso: " + (err.message || err));
  }
});

// CLICK en tabla (editar / eliminar)
document.querySelector("#tblPermisos")?.addEventListener("click", async e => {
  const target = e.target;
  // editar
  if (target.classList.contains("btn-editar-perm")) {
    const id = target.dataset.id;
    try {
      const res = await PermisosService.obtener(id);
      const permiso = (res && res.data) ? res.data : res;
      PermisosUI.llenarFormEditar(permiso);
      abrirModal("modalEditarPermiso");
    } catch (err) {
      alert("No se pudo cargar el permiso: " + (err.message || err));
    }
  }

  // eliminar
  if (target.classList.contains("btn-eliminar-perm")) {
    const id = target.dataset.id;
    // abrir modal de confirmación
    window.selectedPermisoToDelete = id;
    abrirModal("modalEliminarPermiso");
  }
});

// Confirmar eliminación
document.getElementById("btnEliminarPermiso")?.addEventListener("click", async () => {
  const id = window.selectedPermisoToDelete;
  if (!id) return;
  try {
    await PermisosService.eliminar(id);
    cerrarModal("modalEliminarPermiso");
    cargarPermisos(paginaActual);
    alert("🗑️ Permiso eliminado");
  } catch (err) {
    alert("Error al eliminar permiso: " + (err.message || err));
  } finally {
    window.selectedPermisoToDelete = null;
  }
});

// PAGINACIÓN simple
document.getElementById("btnPrev")?.addEventListener("click", () => {
  if (paginaActual > 1) cargarPermisos(paginaActual - 1);
});
document.getElementById("btnNext")?.addEventListener("click", () => {
  cargarPermisos(paginaActual + 1);
});

// Carga inicial
cargarPermisos(1);

// Exponer helpers si se usan globalmente
window.abrirModal = abrirModal;
window.cerrarModal = cerrarModal;