// src/js/admin/reportes.ui.js
export const ReportesUI = {
  mostrarFiltros(tipo) {
    const cont = document.getElementById("filtrosAdicionales");
    cont.innerHTML = "";

    if (tipo === "servicios-por-camion") {
      cont.innerHTML = `
        <label>Camión</label>
        <input type="text" id="f_camion" placeholder="Placa o ID">
        <label>Fecha Inicio</label>
        <input type="date" id="f_fecha_inicio">
        <label>Fecha Fin</label>
        <input type="date" id="f_fecha_fin">
      `;
    } else if (tipo === "utilizacion-flota") {
      cont.innerHTML = `
        <label>Fecha Inicio</label>
        <input type="date" id="f_fecha_inicio">
        <label>Fecha Fin</label>
        <input type="date" id="f_fecha_fin">
      `;
    } else {
      cont.innerHTML = `<p>No hay filtros para este reporte.</p>`;
    }
  },

  obtenerFiltros() {
    const filtros = {};
    document.querySelectorAll("#filtrosAdicionales input").forEach(input => {
      filtros[input.id.replace("f_", "")] = input.value.trim();
    });
    return filtros;
  },

  mostrarReporte(lista, tipo) {
    const tbody = document.getElementById("tblBody");
    const thead = document.getElementById("tblHeader");
    tbody.innerHTML = "";
    thead.innerHTML = "";

    if (!lista.length) {
      tbody.innerHTML = `<tr><td colspan="10">No hay datos.</td></tr>`;
      return;
    }

    // Crear encabezados dinámicos
    Object.keys(lista[0]).forEach(k => {
      thead.innerHTML += `<th>${k}</th>`;
    });

    // Crear filas
    lista.forEach(item => {
      const tr = document.createElement("tr");
      Object.values(item).forEach(val => {
        const td = document.createElement("td");
        td.textContent = val ?? "-";
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
  }
};