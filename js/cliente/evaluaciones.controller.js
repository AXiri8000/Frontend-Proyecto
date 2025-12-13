// js/cliente/evaluaciones.controller.js
import { EvaluacionesService } from "./frontend_service_evaluaciones.js";
import { EvaluacionesValidator } from "./frontend_validator_evaluaciones.js";
import { EvaluacionesUI } from "./frontend_ui_evaluaciones.js";

export const EvaluacionesController = {
  async cargarHistorial() {
    const resp = await EvaluacionesService.listarEvaluacionesCliente();

    if (resp.success) {
      EvaluacionesUI.mostrarHistorial(resp.data);
    } else {
      EvaluacionesUI.mostrarError(resp.message);
    }
  },

  async cargarServiciosPendientes() {
    const resp = await EvaluacionesService.listarServiciosPendientesEvaluar();

    if (resp.success) {
      EvaluacionesUI.mostrarServiciosPendientes(resp.data);
    } else {
      EvaluacionesUI.mostrarError(resp.message);
    }
  },

  async crearEvaluacion() {
    const form = document.getElementById("form-evaluacion");

    const data = {
      id_servicio: form.id_servicio.value,
      calificacion: form.calificacion.value,
      comentario: form.comentario.value
    };

    // Validar
    const error = EvaluacionesValidator.validarCrear(data);
    if (error) return EvaluacionesUI.mostrarError(error);

    // Enviar al backend
    const resp = await EvaluacionesService.crearEvaluacion(data);

    if (resp.success) {
      EvaluacionesUI.mostrarExito("Evaluación enviada correctamente");
      this.cargarHistorial();
      form.reset();
    } else {
      EvaluacionesUI.mostrarError(resp.message);
    }
  }
};