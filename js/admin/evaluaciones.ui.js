// js/admin/evaluaciones.ui.js

export const EvaluacionesUI = {
  renderTabla(lista = []) {
    const tbody = document.querySelector("#tablaEvaluaciones tbody");
    tbody.innerHTML = "";

    if (!lista.length) {
      tbody.innerHTML = `<tr><td colspan="9" class="no-data">No hay evaluaciones</td></tr>`;
      return;
    }

    lista.forEach(ev => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${ev.id_evaluacion ?? "-"}</td>
        <td>${ev.id_servicio ?? "-"}</td>
        <td>${ev.id_cliente ?? "-"}</td>
        <td>${ev.id_usuario ?? "-"}</td>
        <td>${ev.calificacion_servicio ?? "-"}</td>
        <td>${ev.calificacion_chofer ?? "-"}</td>
        <td>${(ev.tiempo_respuesta ?? "-")}</td>
        <td>${(ev.profesionalismo ?? "-")}</td>
        <td>
          <button class="btn-table btn-view" data-id="${ev.id_evaluacion}" title="Ver">🔎</button>
        </td>
      `;

      tbody.appendChild(row);
    });
  },

  llenarDetalle(evaluacion) {
    const cont = document.getElementById("detalleEvaluacion");
    cont.innerHTML = `
      <p><strong>ID:</strong> ${evaluacion.id_evaluacion}</p>
      <p><strong>ID Servicio:</strong> ${evaluacion.id_servicio}</p>
      <p><strong>Cliente:</strong> ${evaluacion.id_cliente}</p>
      <p><strong>Usuario:</strong> ${evaluacion.id_usuario}</p>
      <p><strong>Servicio:</strong> ${evaluacion.calificacion_servicio}</p>
      <p><strong>Chofer:</strong> ${evaluacion.calificacion_chofer}</p>
      <p><strong>Tiempo respuesta:</strong> ${evaluacion.tiempo_respuesta ?? "-"}</p>
      <p><strong>Profesionalismo:</strong> ${evaluacion.profesionalismo ?? "-"}</p>
      <p><strong>Estado vehículo:</strong> ${evaluacion.estado_vehiculo ?? "-"}</p>
      <p><strong>Comentario:</strong><br/> ${evaluacion.comentario ? `<div style="white-space:pre-wrap">${evaluacion.comentario}</div>` : "-"}</p>
    `;
  },

  limpiarFormularioNuevo() {
    const fields = ["nuevo_id_servicio","nuevo_id_cliente","nuevo_calificacion_servicio","nuevo_calificacion_chofer","nuevo_tiempo_respuesta","nuevo_profesionalismo","nuevo_estado_vehiculo","nuevo_comentario"];
    fields.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      if (el.tagName === "SELECT" || el.tagName === "INPUT" || el.tagName === "TEXTAREA") el.value = "";
    });
  }
};