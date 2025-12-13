import { MantenimientosService } from "js/admin/mantenimientos.service.js";
import { MantenimientosUI } from "js/admin/mantenimientos.ui.js";
import { MantenimientosValidator } from "js/admin/mantenimientos.validator.js";

// Helpers
function abrirModal(id) { document.getElementById(id).classList.add("active"); }
function cerrarModal(id) { document.getElementById(id).classList.remove("active"); }

// -------------------------------------------------------------
// POBLAR SELECTS
// -------------------------------------------------------------
async function poblarSelects() {
  try {
    // Tipos de mantenimiento
    const tiposRes = await MantenimientosService.listarTipos();
    const selTipos = document.getElementById("n_id_tipo_mantenimiento");
    const selTiposEdit = document.getElementById("e_id_tipo_mantenimiento");
    const fTipos = document.getElementById("f_tipo_mantenimiento");
    
    [selTipos, selTiposEdit, fTipos].forEach(s => {
      if (!s) return;
      s.innerHTML = `<option value="">Seleccione</option>` + 
        (tiposRes.data ?? tiposRes)
        .map(t => `<option value="${t.id_tipo_mantenimiento ?? t.id}">${t.nombre}</option>`)
        .join("");
    });

    // Vehículos
    const vRes = await MantenimientosService.listarVehiculos();
    const selVeh = document.getElementById("n_id_vehiculo");

    selVeh.innerHTML = `<option value="">Seleccione</option>` +
      (vRes.data ?? vRes)
      .map(v => `<option value="${v.id_camion ?? v.id}">${v.placa ?? v.nombre ?? v.id_camion}</option>`)
      .join("");

    // Inventario
    const invRes = await MantenimientosService.listarInventario({ activo: true });
    const selInsumo = document.getElementById("n_insumo_select");

    selInsumo.innerHTML = `<option value="">Seleccione insumo...</option>` +
      (invRes.data ?? invRes)
      .map(i => `<option value="${i.id_inventario ?? i.id}">${i.nombre} (${i.cantidad_disponible ?? "-"})</option>`)
      .join("");

  } catch (err) {
    console.warn("No se pudieron poblar selects:", err);
  }
}

// -------------------------------------------------------------
// CARGAR LISTA
// -------------------------------------------------------------
async function cargarMantenimientos() {
  const filtros = MantenimientosUI.obtenerFiltros();
  try {
    const res = await MantenimientosService.listar(filtros);
    MantenimientosUI.mostrarMantenimientos(res.data ?? res);
  } catch (err) {
    alert("Error al cargar mantenimientos: " + (err.message || JSON.stringify(err)));
  }
}

// -------------------------------------------------------------
// EVENTOS PRINCIPALES
// -------------------------------------------------------------
document.getElementById("btnFiltrarMantenimientos")?.addEventListener("click", cargarMantenimientos);

document.getElementById("btnNuevoMantenimiento")?.addEventListener("click", async () => {
  MantenimientosUI.limpiarFormNuevo();
  insumosSeleccionados = []; // reset
  document.querySelector("#tblInsumosSeleccionados tbody").innerHTML = "";
  await poblarSelects();
  abrirModal("modalNuevoMantenimiento");
});

// -------------------------------------------------------------
// AGREGAR INSUMO AL MANTENIMIENTO
// -------------------------------------------------------------
let insumosSeleccionados = [];

document.getElementById("btnAgregarInsumo")?.addEventListener("click", () => {

  const select = document.getElementById("n_insumo_select");
  const cantidadEl = document.getElementById("n_insumo_cantidad");

  const id = select.value;
  const texto = select.options[select.selectedIndex]?.text;
  const cantidad = Number(cantidadEl.value);

  if (!id) return alert("Seleccione un insumo.");
  if (!cantidad || cantidad <= 0) return alert("Ingrese una cantidad válida.");

  const tbody = document.querySelector("#tblInsumosSeleccionados tbody");

  // Si existe, sumar
  const existente = tbody.querySelector(`tr[data-id="${id}"]`);
  if (existente) {
    const tdC = existente.querySelector(".td-cantidad");
    tdC.textContent = Number(tdC.textContent) + cantidad;
  } else {
    const tr = document.createElement("tr");
    tr.dataset.id = id;
    tr.innerHTML = `
      <td>${texto}</td>
      <td class="td-cantidad">${cantidad}</td>
      <td><button class="btn-eliminar-insumo">🗑️</button></td>
    `;
    tbody.appendChild(tr);
  }

  // Guardar en el array
  const encontrado = insumosSeleccionados.find(i => i.id === id);
  if (encontrado) {
    encontrado.cantidad += cantidad;
  } else {
    insumosSeleccionados.push({ id, cantidad });
  }

  // Limpiar
  select.value = "";
  cantidadEl.value = "";
});

// Eliminar insumo
document.querySelector("#tblInsumosSeleccionados tbody")?.addEventListener("click", (e) => {
  if (e.target.classList.contains("btn-eliminar-insumo")) {
    const tr = e.target.closest("tr");
    const id = tr.dataset.id;
    tr.remove();
    insumosSeleccionados = insumosSeleccionados.filter(i => i.id !== id);
  }
});

// -------------------------------------------------------------
// SUBMIT NUEVO MANTENIMIENTO
// -------------------------------------------------------------
document.getElementById("formNuevoMantenimiento")?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const payload = MantenimientosUI.obtenerFormularioNuevo();
  payload.insumos = insumosSeleccionados;   // <<--- AQUI VA

  const errs = MantenimientosValidator.validarCreacion(payload);
  if (errs.length) return alert("⚠️ " + errs.join("\n"));

  try {
    await MantenimientosService.crear(payload);
    cerrarModal("modalNuevoMantenimiento");
    await cargarMantenimientos();
    alert("✅ Mantenimiento registrado");
  } catch (err) {
    alert("Error al registrar: " + (err.message || JSON.stringify(err)));
  }
});

// -------------------------------------------------------------
// INICIAR / CERRAR / EDITAR
// -------------------------------------------------------------
document.querySelector("#tblMantenimientos")?.addEventListener("click", (e) => {
  const id = e.target.dataset.id;
  if (!id) return;

  if (e.target.classList.contains("btn-iniciar")) {
    document.getElementById("start_id_mantenimiento").value = id;
    abrirModal("modalIniciarMantenimiento");
  }

  if (e.target.classList.contains("btn-cerrar")) {
    document.getElementById("close_id_mantenimiento").value = id;
    abrirModal("modalCerrarMantenimiento");
  }

  if (e.target.classList.contains("btn-editar")) {
    (async () => {
      try {
        const res = await MantenimientosService.obtener(id);
        MantenimientosUI.llenarFormEditar(res.data ?? res);
        abrirModal("modalEditarMantenimiento");
      } catch {
        alert("No se pudo cargar mantenimiento");
      }
    })();
  }
});

// Submit iniciar
document.getElementById("formIniciarMantenimiento")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = Number(document.getElementById("start_id_mantenimiento").value);
  const id_usuario = Number(document.getElementById("start_id_usuario").value);

  try {
    await MantenimientosService.iniciar(id, { id_usuario });
    cerrarModal("modalIniciarMantenimiento");
    cargarMantenimientos();
    alert("✅ Mantenimiento iniciado");
  } catch (err) {
    alert("Error al iniciar: " + (err.message || JSON.stringify(err)));
  }
});

// Submit cerrar
document.getElementById("formCerrarMantenimiento")?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = Number(document.getElementById("close_id_mantenimiento").value);
  const payload = {
    kilometraje_final: Number(document.getElementById("close_km_final").value),
    costo_total: Number(document.getElementById("close_costo_total").value),
    observaciones: document.getElementById("close_observaciones").value || null,
    id_usuario: Number(document.getElementById("start_id_usuario")?.value || 1)
  };

  const errs = MantenimientosValidator.validarCerrar(payload);
  if (errs.length) return alert("⚠️ " + errs.join("\n"));

  try {
    await MantenimientosService.cerrar(id, payload);
    cerrarModal("modalCerrarMantenimiento");
    cargarMantenimientos();
    alert("✅ Mantenimiento cerrado");
  } catch (err) {
    alert("Error al cerrar: " + (err.message || JSON.stringify(err)));
  }
});

// Editar
document.getElementById("formEditarMantenimiento")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const { id, data } = MantenimientosUI.obtenerFormularioEditar();

  try {
    await MantenimientosService.actualizar(id, data);
    cerrarModal("modalEditarMantenimiento");
    cargarMantenimientos();
    alert("✅ Actualizado");
  } catch (err) {
    alert("Error al actualizar: " + (err.message || JSON.stringify(err)));
  }
});

// -------------------------------------------------------------
// INICIALIZACION
// -------------------------------------------------------------
poblarSelects();
cargarMantenimientos();