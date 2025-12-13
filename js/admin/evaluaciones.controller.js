// src/js/admin/evaluaciones.controller.js
import { EvaluacionesService } from "js/admin/evaluaciones.service.js";
import { EvaluacionesUI } from "js/admin/evaluaciones.ui.js";
import { EvaluacionesValidator } from "js/admin/evaluaciones.validator.js";

const tabla = document.querySelector("#tablaEvaluaciones tbody");

// CARGAR LISTA con filtros (y paginación opcional)
async function cargarEvaluaciones(page = 1, pageSize = 25) {
  const filtros = {
    id_servicio: document.getElementById("filterIdServicio")?.value || undefined,
    id_usuario: document.getElementById("filterIdUsuario")?.value || undefined,
    id_cliente: document.getElementById("filterIdCliente")?.value || undefined,
    fecha_inicio: document.getElementById("filterFechaInicio")?.value || undefined,
    fecha_fin: document.getElementById("filterFechaFin")?.value || undefined,
    page, pageSize
  };

  // Quitar undefined
  Object.keys(filtros).forEach(k => filtros[k] === undefined && delete filtros[k]);

  const res = await EvaluacionesService.listar(filtros);
  // Backend devuelve paginado con ApiResponse.paginated (data + pagination), o simplemente array.
  const lista = res.data ?? res; // intenta soportar ambos formatos

  EvaluacionesUI.renderTabla(lista);
}

// ABRIR/CERRAR MODALES helpers (si tu ui global no los provee)
function abrirModal(id) { document.getElementById(id).classList.add("active"); }
function cerrarModal(id) { document.getElementById(id).classList.remove("active"); }

// BOTÓN FILTRAR
document.getElementById("btnFiltrar")?.addEventListener("click", () => cargarEvaluaciones());

// BOTÓN ABRIR NUEVO
document.getElementById("btnNuevoEvaluacion")?.addEventListener("click", () => {
  EvaluacionesUI.limpiarFormularioNuevo();
  abrirModal("modalNuevaEvaluacion");
});

// SUBMIT - CREAR EVALUACIÓN
document.getElementById("formNuevaEvaluacion")?.addEventListener("submit", async e => {
  e.preventDefault();

  const payload = {
    id_servicio: Number(document.getElementById("nuevo_id_servicio").value),
    id_cliente: document.getElementById("nuevo_id_cliente").value,
    calificacion_servicio: Number(document.getElementById("nuevo_calificacion_servicio").value),
    calificacion_chofer: Number(document.getElementById("nuevo_calificacion_chofer").value),
    tiempo_respuesta: document.getElementById("nuevo_tiempo_respuesta").value ? Number(document.getElementById("nuevo_tiempo_respuesta").value) : undefined,
    profesionalismo: document.getElementById("nuevo_profesionalismo").value ? Number(document.getElementById("nuevo_profesionalismo").value) : undefined,
    estado_vehiculo: document.getElementById("nuevo_estado_vehiculo").value ? Number(document.getElementById("nuevo_estado_vehiculo").value) : undefined,
    comentario: document.getElementById("nuevo_comentario").value || undefined,
  };

  const errs = EvaluacionesValidator.validarNuevo(payload);
  if (errs.length) {
    alert("⚠️ " + errs.join("\n"));
    return;
  }

  try {
    await EvaluacionesService.crear(payload);
    cerrarModal("modalNuevaEvaluacion");
    cargarEvaluaciones();
    alert("✅ Evaluación creada correctamente");
  } catch (err) {
    console.error(err);
    alert("Error al crear evaluación: " + (err.message || "consulte logs"));
  }
});

// CLICK en tabla para ver detalles
document.querySelector("#tablaEvaluaciones tbody")?.addEventListener("click", async e => {
  if (e.target.classList.contains("btn-view")) {
    const id = e.target.dataset.id;
    try {
      const res = await EvaluacionesService.obtener(id);
      const item = res.data ?? res;
      EvaluacionesUI.llenarDetalle(item);
      abrirModal("modalVerEvaluacion");
    } catch (err) {
      console.error(err);
      alert("No se pudo cargar la evaluación.");
    }
  }
});

// Carga inicial
cargarEvaluaciones();