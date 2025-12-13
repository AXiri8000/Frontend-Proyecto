// src/js/admin/dashboard.validator.js
export const DashboardValidator = {

  validarFiltros({ mes, año }) {
    const errs = [];

    if (!año) errs.push("El año es requerido.");
    if (año && año < 2020) errs.push("El año no es válido.");

    if (mes && (mes < 1 || mes > 12))
      errs.push("El mes debe estar entre 1 y 12.");

    return errs;
  }
};