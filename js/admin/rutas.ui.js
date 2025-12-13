// src/js/admin/rutas.ui.js
export const RutasUI = {

  mostrarRutas(lista = []) {
    const tbody = document.querySelector("#tblRutas tbody");
    tbody.innerHTML = "";

    lista.forEach(r => {
      tbody.innerHTML += `
        <tr>
          <td>${r.id_ruta}</td>
          <td>${r.id_servicio}</td>
          <td>${r.origen_latitud}, ${r.origen_longitud}</td>
          <td>${r.destino_latitud}, ${r.destino_longitud}</td>
          <td>${r.distancia_km ?? "-"}</td>
          <td>${r.tiempo_estimado_minutos ?? "-"}</td>
          <td>${r.tiempo_real_minutos ?? "-"}</td>
          <td>${r.costo_combustible_estimado ?? "-"}</td>
          <td>${r.observaciones ?? "-"}</td>

          <td>
            <button class="btn btn-primary btn-editar-ruta" data-id="${r.id_ruta}">✏️</button>
            <button class="btn btn-danger btn-eliminar-ruta" data-id="${r.id_ruta}">🗑️</button>
          </td>
        </tr>
      `;
    });
  },

  obtenerFiltros() {
    return {
      id_servicio: document.getElementById("f_id_servicio").value.trim(),
      tipo_servicio: document.getElementById("f_tipo_servicio").value,
      distancia_min: document.getElementById("f_distancia_min").value,
      distancia_max: document.getElementById("f_distancia_max").value,
      fecha_inicio: document.getElementById("f_fecha_inicio").value,
      fecha_fin: document.getElementById("f_fecha_fin").value
    };
  },

  obtenerFormularioNuevo() {
    return {
      id_servicio: Number(document.getElementById("n_id_servicio").value),
      origen_latitud: Number(document.getElementById("n_origen_latitud").value),
      origen_longitud: Number(document.getElementById("n_origen_longitud").value),
      destino_latitud: Number(document.getElementById("n_destino_latitud").value),
      destino_longitud: Number(document.getElementById("n_destino_longitud").value),
      distancia_km: Number(document.getElementById("n_distancia_km").value),
      tiempo_estimado_minutos: Number(document.getElementById("n_tiempo_estimado_minutos").value),
      tiempo_real_minutos: Number(document.getElementById("n_tiempo_real_minutos").value),
      costo_combustible_estimado: Number(document.getElementById("n_costo_combustible_estimado").value),
      observaciones: document.getElementById("n_observaciones").value.trim()
    };
  },

  mostrarPagina(actual) {
    const span = document.getElementById("paginaActual");
    if (span) span.textContent = actual;
  }
};