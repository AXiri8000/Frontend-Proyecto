export const TiposMantenimientoUI = {
  mostrarTipos: (lista) => {
    const tbody = document.querySelector("#tblTiposMantenimiento tbody");
    tbody.innerHTML = "";
    (lista || []).forEach(t => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${t.id_tipo_mantenimiento ?? t.id}</td>
        <td>${t.nombre}</td>
        <td>${t.frecuencia_km ?? "-"}</td>
        <td>${t.frecuencia_dias ?? "-"}</td>
        <td>${t.activo ? "✅" : "❌"}</td>
        <td>
          <button class="btn btn-small btn-editar-tipo" data-id="${t.id_tipo_mantenimiento ?? t.id}">✏️</button>
          <button class="btn btn-small btn-eliminar-tipo" data-id="${t.id_tipo_mantenimiento ?? t.id}">🗑️</button>
        </td>`;
      tbody.appendChild(tr);
    });
  }
};