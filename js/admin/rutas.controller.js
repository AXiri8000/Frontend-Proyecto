// src/js/admin/rutas.controller.js
import { RutasService } from "./rutas.service.js";
import { RutasUI } from "./rutas.ui.js";
import { RutasValidator } from "./rutas.validator.js";

function abrirModal(id) { document.getElementById(id).classList.add("active"); }
function cerrarModal(id) { document.getElementById(id).classList.remove("active"); }

let paginaActual = 1;
const pageSize = 10;

// ===============================
//   CARGAR LISTA
// ===============================
async function cargarRutas(page = 1) {
  paginaActual = page;

  const filtros = RutasUI.obtenerFiltros();
  filtros.page = page;
  filtros.pageSize = pageSize;

  Object.keys(filtros).forEach(k => filtros[k] === "" && delete filtros[k]);

  try {
    const res = await RutasService.listar(filtros);
    const lista = res?.data ?? res ?? [];

    RutasUI.mostrarRutas(lista);
    RutasUI.mostrarPagina(paginaActual);

  } catch (err) {
    alert("Error al cargar rutas: " + (err.message || err));
  }
}

window.filtrarRutas = () => cargarRutas(1);

// ===============================
//  CREAR NUEVA RUTA
// ===============================
document.getElementById("formNuevaRuta")?.addEventListener("submit", async e => {
  e.preventDefault();

  const data = RutasUI.obtenerFormularioNuevo();
  const errs = RutasValidator.validarCreacion(data);

  if (errs.length) return alert("⚠️ " + errs.join("\n"));

  try {
    await RutasService.crear(data);
    cerrarModal("modalNuevaRuta");
    cargarRutas(1);
    alert("Ruta creada ✔️");

  } catch (err) {
    alert("Error: " + (err.message || err));
  }
});

// ===============================
//  ACCIONES DE TABLA
// ===============================
document.getElementById("tblRutas")?.addEventListener("click", async e => {
  const target = e.target;
  const id = target.dataset.id;

  if (!id) return;

  if (target.classList.contains("btn-editar-ruta")) {
    RutasUI.llenarEdicion(id);
    abrirModal("modalEditarRuta");
  }

  if (target.classList.contains("btn-eliminar-ruta")) {
    window.selectedRuta = id;
    abrirModal("modalEliminarRuta");
  }
});

// ===============================
//  EDITAR
// ===============================
document.getElementById("formEditarRuta")?.addEventListener("submit", async e => {
  e.preventDefault();

  const id = document.getElementById("edit_id_ruta").value;
  const data = RutasUI.obtenerFormularioEditar();
  const errs = RutasValidator.validarActualizacion(data);

  if (errs.length) return alert("⚠️ " + errs.join("\n"));

  try {
    await RutasService.actualizar(id, data);
    cerrarModal("modalEditarRuta");
    cargarRutas();
    alert("Ruta actualizada ✔️");
  } catch (err) {
    alert("Error: " + (err.message || err));
  }
});

// ===============================
//  ELIMINAR
// ===============================
document.getElementById("btnEliminarRuta")?.addEventListener("click", async () => {
  const id = window.selectedRuta;
  if (!id) return;

  try {
    await RutasService.eliminar(id);
    cerrarModal("modalEliminarRuta");
    cargarRutas();
    alert("Ruta eliminada 🗑️");
  } catch (err) {
    alert("Error: " + (err.message || err));
  }

  window.selectedRuta = null;
});

// Inicial
cargarRutas(1);

window.abrirModal = abrirModal;
window.cerrarModal = cerrarModal;