// src/js/admin/reportes.controller.js
import { ReportesService } from "../admin/reportes.service.js";
import { ReportesUI } from "../admin/reportes.ui.js";
import { ReportesValidator } from "../admin/reportes.validator.js";

let tipoReporteActual = "";
let paginaActual = 1;
const pageSize = 10;

window.mostrarFiltros = (tipo) => {
  tipoReporteActual = tipo;
  ReportesUI.mostrarFiltros(tipo);
};

window.generarReporte = async () => {
  if (!tipoReporteActual) return alert("Seleccione un tipo de reporte.");

  const filtros = ReportesUI.obtenerFiltros();
  Object.keys(filtros).forEach(k => filtros[k] === "" && delete filtros[k]);

  try {
    const res = await ReportesService.listar(tipoReporteActual, filtros);
    const lista = (res && res.data) ? res.data : res ?? [];
    ReportesUI.mostrarReporte(lista, tipoReporteActual);
  } catch (err) {
    alert("Error al generar reporte: " + (err.message || err));
  }
};

window.exportarReporte = async () => {
  if (!tipoReporteActual) return alert("Seleccione un tipo de reporte.");

  const filtros = ReportesUI.obtenerFiltros();
  try {
    const res = await ReportesService.exportar(tipoReporteActual, filtros);
    // Dependiendo de la API, puede ser un archivo blob para descargar
    alert("Reporte exportado ✔️");
  } catch (err) {
    alert("Error al exportar reporte: " + (err.message || err));
  }
};