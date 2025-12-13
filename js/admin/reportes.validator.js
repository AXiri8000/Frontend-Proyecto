// src/js/admin/reportes.validator.js
export const ReportesValidator = {
  validarFiltros(tipo, filtros) {
    const errs = [];
    // si es reporte de rango de fechas
    if (["servicios-por-camion", "financiero-mensual"].includes(tipo)) {
      if (!filtros.fecha_inicio) errs.push("Fecha inicio requerida.");
      if (!filtros.fecha_fin) errs.push("Fecha fin requerida.");
    }
    return errs;
  }
};