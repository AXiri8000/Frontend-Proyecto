// js/admin/camiones.controller.js
import { CamionesService } from "../js/admin/camiones.service.js";

const tabla = document.querySelector("#tablaCamiones tbody");
const filterEstado = document.querySelector("#filterEstado");
const filterActivo = document.querySelector("#filterActivo");

async function cargarCamiones() {
  const filtros = {
    estado_operativo: filterEstado.value,
    activo: filterActivo.value,
  };
  const res = await CamionesService.listar(filtros);
  tabla.innerHTML = "";
  res.data.forEach(camion => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${camion.id_camion}</td>
      <td>${camion.placa}</td>
      <td>${camion.modelo}</td>
      <td>${camion.anio_fabricacion}</td>
      <td>${camion.capacidad_toneladas}</td>
      <td>${camion.estado_operativo}</td>
      <td>${camion.activo ? "Sí" : "No"}</td>
      <td>
        <button class="btn btn-primary" onclick="abrirEditar('${camion.id_camion}')">Editar</button>
        <button class="btn btn-warning" onclick="abrirRetirar('${camion.id_camion}')">Retirar</button>
        <button class="btn btn-secondary" onclick="verCamion('${camion.id_camion}')">Ver</button>
      </td>
    `;
    tabla.appendChild(fila);
  });
}

document.querySelector("#btnFiltrar").onclick = cargarCamiones;

// Abrir modal editar
window.abrirEditar = async (id) => {
  const res = await CamionesService.obtener(id);
  const camion = res.data;
  document.querySelector("#editar_id_camion").value = camion.id_camion;
  document.querySelector("#editar_modelo").value = camion.modelo;
  document.querySelector("#editar_capacidad").value = camion.capacidad_toneladas;
  document.querySelector("#editar_kilometraje").value = camion.kilometraje_actual;
  document.querySelector("#editar_estado").value = camion.estado_operativo;
  abrirModal("modalEditarCamion");
};

// Abrir modal retirar
window.abrirRetirar = (id) => {
  document.querySelector("#retirar_id_camion").value = id;
  abrirModal("modalRetirarCamion");
};

// Ver camión (solo modal informativo)
window.verCamion = async (id) => {
  const res = await CamionesService.obtener(id);
  const camion = res.data;
  alert(
    `ID: ${camion.id_camion}\nPlaca: ${camion.placa}\nModelo: ${camion.modelo}\nAño: ${camion.anio_fabricacion}\nCapacidad: ${camion.capacidad_toneladas} ton\nEstado: ${camion.estado_operativo}\nActivo: ${camion.activo ? "Sí" : "No"}`
  );
};

// Form Nuevo Camión
document.querySelector("#formNuevoCamion").onsubmit = async (e) => {
  e.preventDefault();
  const data = {
    id_camion: document.querySelector("#nuevo_id_camion").value,
    placa: document.querySelector("#nuevo_placa").value,
    modelo: document.querySelector("#nuevo_modelo").value,
    anio_fabricacion: parseInt(document.querySelector("#nuevo_anio").value),
    capacidad_toneladas: parseFloat(document.querySelector("#nuevo_capacidad").value),
    numero_motor: document.querySelector("#nuevo_motor").value || null,
    numero_chasis: document.querySelector("#nuevo_chasis").value || null,
  };
  await CamionesService.crear(data);
  cerrarModal("modalNuevoCamion");
  cargarCamiones();
};

// Form Editar Camión
document.querySelector("#formEditarCamion").onsubmit = async (e) => {
  e.preventDefault();
  const id = document.querySelector("#editar_id_camion").value;
  const data = {
    modelo: document.querySelector("#editar_modelo").value,
    capacidad_toneladas: parseFloat(document.querySelector("#editar_capacidad").value),
    kilometraje_actual: parseInt(document.querySelector("#editar_kilometraje").value),
    estado_operativo: document.querySelector("#editar_estado").value,
  };
  await CamionesService.actualizar(id, data);
  cerrarModal("modalEditarCamion");
  cargarCamiones();
};

// Form Retirar Camión
document.querySelector("#formRetirarCamion").onsubmit = async (e) => {
  e.preventDefault();
  const id = document.querySelector("#retirar_id_camion").value;
  const data = { motivo: document.querySelector("#retirar_motivo").value };
  await CamionesService.retirar(id, data);
  cerrarModal("modalRetirarCamion");
  cargarCamiones();
};

// Cargar tabla inicial
cargarCamiones();