// src/js/admin/servicios.controller.js
import { ServiciosService } from "js/admin/servicios.service.js";
import { ServiciosUI } from "js/admin/servicios.ui.js";
import { ServiciosValidator } from "js/admin/servicios.validator.js";

function abrirModal(id) { document.getElementById(id).classList.add("active"); }
function cerrarModal(id) { document.getElementById(id).classList.remove("active"); }

let paginaActual = 1;
const pageSize = 10;

async function cargarServicios(page = 1) {
  paginaActual = page;

  const filtros = ServiciosUI.obtenerFiltros();
  filtros.page = page;
  filtros.pageSize = pageSize;

  Object.keys(filtros).forEach(k => filtros[k] === "" && delete filtros[k]);

  try {
    const res = await ServiciosService.listar(filtros);
    const lista = (res && res.data) ? res.data : res ?? [];
    ServiciosUI.mostrarServicios(lista);
    ServiciosUI.mostrarPagina(paginaActual);

  } catch (err) {
    alert("Error al cargar servicios: " + (err.message || err));
  }
}

// FILTRAR
window.filtrarServicios = () => cargarServicios(1);

// NUEVO
document.getElementById("formNuevoServicio")?.addEventListener("submit", async e => {
  e.preventDefault();

  const payload = ServiciosUI.obtenerFormularioNuevo();
  const errs = ServiciosValidator.validarCreacion(payload);
  if (errs.length) return alert("⚠️ " + errs.join("\n"));

  try {
    await ServiciosService.crear(payload);
    cerrarModal("modalNuevoServicio");
    cargarServicios(1);
    alert("Servicio creado ✔️");
  } catch (err) {
    alert("Error: " + (err.message || err));
  }
});

// EVENTOS DE TABLA
document.querySelector("#tblServicios")?.addEventListener("click", e => {
  const target = e.target;
  const id = target.dataset.id;

  if (!id) return;

  if (target.classList.contains("btn-asignar")) {
    ServiciosUI.llenarAsignacion(id);
    abrirModal("modalAsignarServicio");
  }

  if (target.classList.contains("btn-iniciar")) {
    document.getElementById("start_id_servicio").value = id;
    abrirModal("modalIniciarServicio");
  }

  if (target.classList.contains("btn-completar")) {
    document.getElementById("complete_id_servicio").value = id;
    abrirModal("modalCompletarServicio");
  }

  if (target.classList.contains("btn-eliminar-serv")) {
    window.selectedServicio = id;
    abrirModal("modalEliminarServicio");
  }
});

// ASIGNAR
document.getElementById("formAsignarServicio")?.addEventListener("submit", async e => {
  e.preventDefault();

  const data = ServiciosUI.obtenerAsignacion();
  const errs = ServiciosValidator.validarAsignacion(data);
  if (errs.length) return alert("⚠️ " + errs.join("\n"));

  try {
    await ServiciosService.asignar(data);
    cerrarModal("modalAsignarServicio");
    cargarServicios();
    alert("Servicio asignado ✔️");

  } catch (err) {
    alert("Error: " + (err.message || err));
  }
});

// INICIAR
document.getElementById("formIniciarServicio")?.addEventListener("submit", async e => {
  e.preventDefault();
  const id = document.getElementById("start_id_servicio").value;

  try {
    await ServiciosService.iniciar(id);
    cerrarModal("modalIniciarServicio");
    cargarServicios();
    alert("Servicio iniciado ▶️");

  } catch (err) {
    alert("Error: " + (err.message || err));
  }
});

// COMPLETAR
document.getElementById("formCompletarServicio")?.addEventListener("submit", async e => {
  e.preventDefault();
  const id = document.getElementById("complete_id_servicio").value;

  try {
    await ServiciosService.completar(id);
    cerrarModal("modalCompletarServicio");
    cargarServicios();
    alert("Servicio completado ✔️");

  } catch (err) {
    alert("Error: " + (err.message || err));
  }
});

// ELIMINAR
document.getElementById("btnEliminarServicio")?.addEventListener("click", async () => {
  const id = window.selectedServicio;
  if (!id) return;

  try {
    await ServiciosService.eliminar(id);
    cerrarModal("modalEliminarServicio");
    cargarServicios();
    alert("Servicio eliminado 🗑️");

  } catch (err) {
    alert("Error: " + (err.message || err));
  }

  window.selectedServicio = null;
});

// Inicial
cargarServicios(1);

window.abrirModal = abrirModal;
window.cerrarModal = cerrarModal;