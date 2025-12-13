// src/js/admin/clientes.controller.js
import { ClientesService } from "../js/admin/clientes.service.js";
import { validarCliente } from "../js/admin/clientes.validator.js";
import { abrirModal, cerrarModal } from "../js/admin/clientes.ui.js";

const tabla = document.querySelector("#tablaClientes tbody");
const filterTipo = document.querySelector("#filterTipo");
const filterActivo = document.querySelector("#filterActivo");

// Cargar clientes
async function cargarClientes() {
  const filtros = {
    tipo_cliente: filterTipo.value,
    activo: filterActivo.value,
  };
  const res = await ClientesService.listar(filtros);
  tabla.innerHTML = "";
  res.data.forEach(cliente => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${cliente.id_cliente}</td>
      <td>${cliente.nombre}</td>
      <td>${cliente.tipo_cliente}</td>
      <td>${cliente.telefono}</td>
      <td>${cliente.correo || ""}</td>
      <td>${cliente.activo ? "Sí" : "No"}</td>
      <td>
        <button class="btn btn-primary" onclick="abrirEditarCliente('${cliente.id_cliente}')">Editar</button>
        <button class="btn btn-warning" onclick="abrirActivarCliente('${cliente.id_cliente}', ${cliente.activo})">
          ${cliente.activo ? "Desactivar" : "Activar"}
        </button>
        <button class="btn btn-secondary" onclick="verCliente('${cliente.id_cliente}')">Ver</button>
      </td>
    `;
    tabla.appendChild(fila);
  });
}

document.querySelector("#btnFiltrar").onclick = cargarClientes;

// Abrir modal Nuevo Cliente
window.abrirNuevoCliente = () => abrirModal("modalNuevoCliente");

// Abrir modal Editar
window.abrirEditarCliente = async (id) => {
  const res = await ClientesService.obtener(id);
  const cliente = res.data;
  document.querySelector("#editar_id_cliente").value = cliente.id_cliente;
  document.querySelector("#editar_nombre").value = cliente.nombre;
  document.querySelector("#editar_direccion").value = cliente.direccion;
  document.querySelector("#editar_telefono").value = cliente.telefono;
  document.querySelector("#editar_correo").value = cliente.correo || "";
  document.querySelector("#editar_tipo_cliente").value = cliente.tipo_cliente;
  abrirModal("modalEditarCliente");
};

// Activar/Desactivar cliente
window.abrirActivarCliente = async (id, activo) => {
  if (activo) {
    await ClientesService.desactivar(id);
  } else {
    await ClientesService.activar(id);
  }
  cargarClientes();
};

// Ver cliente 
window.verCliente = async (id) => {
  const res = await ClientesService.obtener(id);
  const cliente = res.data;
  alert(
    `ID: ${cliente.id_cliente}\nNombre: ${cliente.nombre}\nDirección: ${cliente.direccion}\nTeléfono: ${cliente.telefono}\nCorreo: ${cliente.correo || ""}\nTipo: ${cliente.tipo_cliente}\nActivo: ${cliente.activo ? "Sí" : "No"}`
  );
};

// Form Nuevo Cliente
document.querySelector("#formNuevoCliente").onsubmit = async (e) => {
  e.preventDefault();
  const data = {
    id_cliente: document.querySelector("#nuevo_id_cliente").value,
    nombre: document.querySelector("#nuevo_nombre").value,
    direccion: document.querySelector("#nuevo_direccion").value,
    telefono: document.querySelector("#nuevo_telefono").value,
    correo: document.querySelector("#nuevo_correo").value,
    tipo_cliente: document.querySelector("#nuevo_tipo_cliente").value,
  };
  const error = validarCliente(data);
  if (error) return alert(error);

  await ClientesService.crear(data);
  cerrarModal("modalNuevoCliente");
  cargarClientes();
};

// Form Editar Cliente
document.querySelector("#formEditarCliente").onsubmit = async (e) => {
  e.preventDefault();
  const id = document.querySelector("#editar_id_cliente").value;
  const data = {
    nombre: document.querySelector("#editar_nombre").value,
    direccion: document.querySelector("#editar_direccion").value,
    telefono: document.querySelector("#editar_telefono").value,
    correo: document.querySelector("#editar_correo").value,
    tipo_cliente: document.querySelector("#editar_tipo_cliente").value,
  };
  const error = validarCliente({ id_cliente: id, ...data });
  if (error) return alert(error);

  await ClientesService.actualizar(id, data);
  cerrarModal("modalEditarCliente");
  cargarClientes();
};

// Cargar tabla inicial
cargarClientes();