// src/js/admin/dashboard.ui.js
export const DashboardUI = {

  // ==========================
  // RESUMEN
  // ==========================
  mostrarResumen(data) {
    document.getElementById("totalCamiones").textContent = data.total_camiones ?? 0;
    document.getElementById("serviciosActivos").textContent = data.servicios_activos ?? 0;
    document.getElementById("alertasActivas").textContent = data.alertas_activas ?? 0;
    document.getElementById("inventarioBajo").textContent = data.inventario_bajo ?? 0;
  },

  // ==========================
  // INGRESOS
  // ==========================
  mostrarIngresosMensuales(lista = []) {
    const tbody = document.getElementById("tblIngresosMensuales");
    tbody.innerHTML = "";

    lista.forEach(i => {
      tbody.innerHTML += `
        <tr>
          <td>${i.mes}</td>
          <td>₡${Number(i.total_ingresos).toLocaleString()}</td>
        </tr>
      `;
    });
  },

  mostrarIngresosCliente(lista = []) {
    const tbody = document.getElementById("tblIngresosCliente");
    tbody.innerHTML = "";

    lista.forEach(i => {
      tbody.innerHTML += `
        <tr>
          <td>${i.cliente}</td>
          <td>₡${Number(i.total_ingresos).toLocaleString()}</td>
        </tr>
      `;
    });
  },

  // ==========================
  // FLOTA
  // ==========================
  mostrarConsumoCombustible(lista = []) {
    const tbody = document.getElementById("tblConsumoCombustible");
    tbody.innerHTML = "";

    lista.forEach(c => {
      tbody.innerHTML += `
        <tr>
          <td>${c.id_camion}</td>
          <td>${c.placa}</td>
          <td>${c.total_litros}</td>
        </tr>
      `;
    });
  },

  mostrarUsoFlota(lista = []) {
    const tbody = document.getElementById("tblUsoFlota");
    tbody.innerHTML = "";

    lista.forEach(u => {
      tbody.innerHTML += `
        <tr>
          <td>${u.id_camion}</td>
          <td>${u.placa}</td>
          <td>${u.total_servicios}</td>
        </tr>
      `;
    });
  },

  // ==========================
  // ACTIVIDAD
  // ==========================
  mostrarServiciosRecientes(lista = []) {
    const tbody = document.getElementById("tblServiciosRecientes");
    tbody.innerHTML = "";

    lista.forEach(s => {
      tbody.innerHTML += `
        <tr>
          <td>${s.id_servicio}</td>
          <td>${s.fecha}</td>
          <td>${s.cliente}</td>
          <td>${s.placa}</td>
        </tr>
      `;
    });
  },

  mostrarAlertasRecientes(lista = []) {
    const tbody = document.getElementById("tblAlertasRecientes");
    tbody.innerHTML = "";

    lista.forEach(a => {
      tbody.innerHTML += `
        <tr>
          <td>${a.id_alerta}</td>
          <td>${a.tipo}</td>
          <td>${a.descripcion}</td>
          <td>${a.fecha}</td>
        </tr>
      `;
    });
  },

  // ==========================
  // FILTROS
  // ==========================
  obtenerFiltros() {
    return {
      mes: document.getElementById("f_mes").value,
      año: document.getElementById("f_anio").value
    };
  }
};