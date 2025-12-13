// src/js/admin/roles.controller.js
import { RolesService } from "./roles.service.js";
import { RolesUI } from "./roles.ui.js";
import { RolesValidator } from "./roles.validator.js";

let paginaActual = 1;
const pageSize = 10;

// CARGAR
async function cargarRoles(page = 1) {
  paginaActual = page;

  const filtros = RolesUI.obtenerFiltros();
  filtros.page = page;
  filtros.pageSize = pageSize;

  Object.keys(filtros).forEach(k => filtros[k] === "" && delete filtros[k]);

  try {
    const res = await RolesService.listar(filtros);
    const lista = res?.data ?? res ?? [];
    RolesUI.mostrarRoles(lista);
  } catch (err) {
    alert("Error al cargar roles: " + err.message);
  }
}

// FILTRAR
window.filtrarRoles = () => cargarRoles(1);

// CREAR
document.getElementById("formNuevoRol")?.addEventListener("submit", async e => {
  e.preventDefault();

  const data = RolesUI.obtenerNuevo();
  const errs = RolesValidator.validarCreacion(data);
  if (errs.length) return alert("⚠️ " + errs.join("\n"));

  try {
    await RolesService.crear(data);
    cerrarModal("modalNuevoRol");
    cargarRoles(1);
    alert("Rol creado ✔️");
  } catch (err) {
    alert(err.message);
  }
});

// EDITAR
document.getElementById("formEditarRol")?.addEventListener("submit", async e => {
  e.preventDefault();

  const id = document.getElementById("e_id_rol").value;
  const data = RolesUI.obtenerEdicion();
  const errs = RolesValidator.validarEdicion(data);
  if (errs.length) return alert("⚠️ " + errs.join("\n"));

  await RolesService.actualizar(id, data);
  cerrarModal("modalEditarRol");
  cargarRoles();
});

// DESACTIVAR
document.getElementById("btnConfirmarDesactivarRol")?.addEventListener("click", async () => {
  const id = document.getElementById("d_id_rol").value;
  await RolesService.desactivar(id);
  cerrarModal("modalDesactivarRol");
  cargarRoles();
});

// ASIGNAR PERMISO
document.getElementById("formAsignarPermiso")?.addEventListener("submit", async e => {
  e.preventDefault();

  const id_rol = document.getElementById("ap_id_rol").value;
  const { id_permiso } = RolesUI.obtenerPermiso();

  await RolesService.asignarPermiso(id_rol, id_permiso);
  cerrarModal("modalAsignarPermiso");
  cargarRoles();
});

// ELIMINAR PERMISO
document.getElementById("btnConfirmarEliminarPermiso")?.addEventListener("click", async () => {
  const id_rol = document.getElementById("ep_id_rol").value;
  const id_permiso = document.getElementById("ep_id_permiso").value;

  await RolesService.eliminarPermiso(id_rol, id_permiso);
  cerrarModal("modalEliminarPermiso");
  cargarRoles();
});

// EVENTOS TABLA
document.querySelector("#tblRoles")?.addEventListener("click", async e => {
  const btn = e.target;
  const id = btn.dataset.id;
  if (!id) return;

  if (btn.classList.contains("btn-editar")) {
    const r = await RolesService.obtener(id);
    document.getElementById("e_id_rol").value = r.id_rol;
    document.getElementById("e_nombre_rol").value = r.nombre_rol;
    document.getElementById("e_descripcion").value = r.descripcion;
    abrirModal("modalEditarRol");
  }

  if (btn.classList.contains("btn-desactivar")) {
    document.getElementById("d_id_rol").value = id;
    abrirModal("modalDesactivarRol");
  }

  if (btn.classList.contains("btn-permiso")) {
    document.getElementById("ap_id_rol").value = id;
    document.getElementById("ep_id_rol").value = id;
    abrirModal("modalAsignarPermiso");
  }
});

// INIT
cargarRoles(1);