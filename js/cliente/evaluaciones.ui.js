// js/cliente/evaluaciones.ui.js
export const EvaluacionesUI = {
  mostrarHistorial(lista) {
    const cont = document.getElementById("tabla-historial");
    cont.innerHTML = "";

    if (lista.length === 0) {
      cont.innerHTML = "<tr><td colspan='4'>No tienes evaluaciones registradas.</td></tr>";
      return;
    }

    lista.forEach(e => {
      cont.innerHTML += `
        <tr>
          <td>${e.id_servicio}</td>
          <td>${e.calificacion} ⭐</td>
          <td>${e.comentario || "Sin comentario"}</td>
          <td>${new Date(e.fecha).toLocaleDateString()}</td>
        </tr>
      `;
    });
  },

  mostrarServiciosPendientes(lista) {
    const select = document.getElementById("id_servicio");
    select.innerHTML = "<option value=''>Seleccione…</option>";

    lista.forEach(s => {
      select.innerHTML += `
        <option value="${s.id_servicio}">
          Servicio #${s.id_servicio} - ${s.tipo}
        </option>
      `;
    });
  },

  mostrarError(msg) {
    const box = document.getElementById("alertas");
    box.innerHTML = `<div class="alert-error">${msg}</div>`;
  },

  mostrarExito(msg) {
    const box = document.getElementById("alertas");
    box.innerHTML = `<div class="alert-success">${msg}</div>`;
  }
};