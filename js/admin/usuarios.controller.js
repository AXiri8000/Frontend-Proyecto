// src/js/admin/usuarios.controller.js
import { UsuariosService } from "./usuarios.service.js";
import { UsuariosUI } from "./usuarios.ui.js";
import { UsuariosValidator } from "./usuarios.validator.js";

let paginaActual = 1;
const pageSize = 10;

// CARGAR
async function cargarUsuarios(page = 1) {
  paginaActual = page;

  const filtros = UsuariosUI.obtenerFiltros();
  filtros.page = page;
  filtros.pageSize = pageSize;

  Object.keys(filtros).forEach(k => filtros[k] === "" && delete filtros[k]);

  try {
    const res = await UsuariosService.listar(filtros);
    const lista = res?.data ?? res ?? [];
    UsuariosUI.mostrarUsuarios(lista);
  } catch (err) {
    alert("Error al cargar usuarios: " + err.message);
  }
}

// FILTRAR
window.filtrarUsuarios = () => cargarUsuarios(1);

// CREAR
document.getElementById("formNuevoUsuario")?.addEventListener("submit", async e => {
  e.preventDefault();

  const data = UsuariosUI.obtenerNuevo();
  const errs = UsuariosValidator.validarCreacion(data);
  if (errs.length) return alert("⚠️ " + errs.join("\n"));

  try {
    await UsuariosService.crear(data);
    cerrarModal("modalNuevoUsuario");
    cargarUsuarios(1);
    alert("Usuario creado ✔️");
  } catch (err) {
    alert(err.message);
  }
});

// EVENTOS TABLA
document.querySelector("#tblUsuarios")?.addEventListener("click", async e => {
  const btn = e.target;
  const id = btn.dataset.id;
  if (!id) return;

  if (btn.classList.contains("btn-editar")) {
    const u = await UsuariosService.obtener(id);
    document.getElementById("e_id_usuario").value = u.id_usuario;
    document.getElementById("e_nombre_completo").value = u.nombre_completo;
    document.getElementById("e_correo").value = u.correo;
    document.getElementById("e_id_rol").value = u.id_rol;
    abrirModal("modalEditarUsuario");
  }

  if (btn.classList.contains("btn-desactivar")) {
    document.getElementById("d_id_usuario").value = id;
    abrirModal("modalDesactivarUsuario");
  }

  if (btn.classList.contains("btn-activar")) {
    document.getElementById("a_id_usuario").value = id;
    abrirModal("modalActivarUsuario");
  }

  if (btn.classList.contains("btn-rol")) {
    document.getElementById("r_id_usuario").value = id;
    abrirModal("modalCambiarRol");
  }

  if (btn.classList.contains("btn-unlock")) {
    document.getElementById("u_id_usuario").value = id;
    abrirModal("modalDesbloquearUsuario");
  }
});

// EDITAR
document.getElementById("formEditarUsuario")?.addEventListener("submit", async e => {
  e.preventDefault();

  const id = document.getElementById("e_id_usuario").value;
  const data = UsuariosUI.obtenerEdicion();

  await UsuariosService.actualizar(id, data);
  cerrarModal("modalEditarUsuario");
  cargarUsuarios();
});

// DESACTIVAR
document.getElementById("btnConfirmarDesactivar")?.addEventListener("click", async () => {
  const id = document.getElementById("d_id_usuario").value;
  await UsuariosService.desactivar(id);
  cerrarModal("modalDesactivarUsuario");
  cargarUsuarios();
});

// ACTIVAR
document.getElementById("btnConfirmarActivar")?.addEventListener("click", async () => {
  const id = document.getElementById("a_id_usuario").value;
  await UsuariosService.activar(id);
  cerrarModal("modalActivarUsuario");
  cargarUsuarios();
});

// CAMBIAR ROL
document.getElementById("formCambiarRol")?.addEventListener("submit", async e => {
  e.preventDefault();

  const id = document.getElementById("r_id_usuario").value;
  const id_rol = document.getElementById("r_id_rol").value;

  await UsuariosService.cambiarRol(id, id_rol);
  cerrarModal("modalCambiarRol");
  cargarUsuarios();
});

// DESBLOQUEAR
document.getElementById("btnConfirmarDesbloqueo")?.addEventListener("click", async () => {
  const id = document.getElementById("u_id_usuario").value;
  await UsuariosService.desbloquear(id);
  cerrarModal("modalDesbloquearUsuario");
  cargarUsuarios();
});

// INIT
cargarUsuarios(1);