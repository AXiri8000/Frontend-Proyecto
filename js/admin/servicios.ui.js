// src/js/admin/servicios.ui.js
export const ServiciosUI = {

  mostrarServicios(lista = []) {
    const tbody = document.querySelector("#tblServicios tbody");
    tbody.innerHTML = "";

    lista.forEach(s => {
      tbody.innerHTML += `
        <tr>
          <td>${s.id_servicio}</td>
          <td>${s.id_cliente}</td>
          <td>${s.placa_camion || "-"}</td>
          <td>${s.estado}</td>
          <td>${s.fecha_solicitud || "-"}</td>
          <td>${s.fecha_inicio || "-"}</td>
          <td>${s.fecha_fin || "-"}</td>
          <td>${s.tipo_servicio}</td>
          <td>${s.distancia_km || "-"}</td>
          <td>${s.costo || "-"}</td>
          <td>${s.ubicacion_origen} → ${s.ubicacion_destino}</td>
          <td>
            <button class="btn btn-primary btn-asignar" data-id="${s.id_servicio}">🔗</button>
            <button class="btn btn-primary btn-iniciar" data-id="${s.id_servicio}">▶️</button>
            <button class="btn btn-primary btn-completar" data-id="${s.id_servicio}">✔️</button>
            <button class="btn btn-danger btn-eliminar-serv" data-id="${s.id_servicio}">🗑️</button>
          </td>
        </tr>
      `;
    });
  },

  obtenerFiltros() {
    return {
      id_cliente: document.getElementById("f_id_cliente").value.trim(),
      id_estado: document.getElementById("f_id_estado").value,
      fecha_inicio: document.getElementById("f_fecha_inicio").value,
      fecha_fin: document.getElementById("f_fecha_fin").value
    };
  },

  limpiarFormNuevo() {
    document.getElementById("formNuevoServicio")?.reset();
  },

  obtenerFormularioNuevo() {
    return {
      id_cliente: document.getElementById("n_id_cliente").value.trim(),
      tipo_servicio: document.getElementById("n_tipo_servicio").value,
      ubicacion_origen: document.getElementById("n_ubicacion_origen").value.trim(),
      ubicacion_destino: document.getElementById("n_ubicacion_destino").value.trim(),
      descripcion: document.getElementById("n_descripcion").value.trim()
    };
  },

  llenarAsignacion(id) {
    document.getElementById("asignar_id_servicio").value = id;
  },

  obtenerAsignacion() {
    return {
      id_servicio: Number(document.getElementById("asignar_id_servicio").value),
      id_camion: document.getElementById("as_id_camion").value.trim(),
      id_usuario_asigno: Number(document.getElementById("as_id_usuario_asigno").value),
      distancia_km: Number(document.getElementById("as_distancia_km").value),
      costo: Number(document.getElementById("as_costo_servicio").value)
    };
  },

  mostrarPagina(actual) {
    const span = document.getElementById("paginaActual");
    if (span) span.textContent = actual;
  }
};