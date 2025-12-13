
// src/js/admin/dashboard.controller.js
import { DashboardService } from "./dashboard.service.js";
import { DashboardUI } from "./dashboard.ui.js";
import { DashboardValidator } from "./dashboard.validator.js";

async function cargarDashboard() {
  const filtros = DashboardUI.obtenerFiltros();

  const errs = DashboardValidator.validarFiltros(filtros);
  if (errs.length) return alert("⚠️ " + errs.join("\n"));

  try {
    // Resumen
    const resumen = await DashboardService.resumenFlota();
    DashboardUI.mostrarResumen(resumen.data ?? resumen);

    // Ingresos
    const ingresosMensuales = await DashboardService.ingresosMensuales(filtros);
    DashboardUI.mostrarIngresosMensuales(ingresosMensuales.data ?? ingresosMensuales);

    const ingresosCliente = await DashboardService.ingresosPorCliente(filtros);
    DashboardUI.mostrarIngresosCliente(ingresosCliente.data ?? ingresosCliente);

    // Flota
    if (filtros.mes) {
      const consumo = await DashboardService.consumoCombustible(filtros);
      DashboardUI.mostrarConsumoCombustible(consumo.data ?? consumo);

      const uso = await DashboardService.usoFlota(filtros);
      DashboardUI.mostrarUsoFlota(uso.data ?? uso);
    }

    // Actividad
    const servicios = await DashboardService.serviciosRecientes();
    DashboardUI.mostrarServiciosRecientes(servicios.data ?? servicios);

    const alertas = await DashboardService.alertasRecientes();
    DashboardUI.mostrarAlertasRecientes(alertas.data ?? alertas);

  } catch (err) {
    alert("Error al cargar dashboard: " + (err.message || err));
  }
}

// Exponer para botón
window.cargarDashboard = cargarDashboard;

// Inicial
document.addEventListener("DOMContentLoaded", () => {
  const year = new Date().getFullYear();
  document.getElementById("f_anio").value = year;
  cargarDashboard();
});