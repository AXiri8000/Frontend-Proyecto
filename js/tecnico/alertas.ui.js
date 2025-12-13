// js/tecnico/alertas.ui.js
export function renderAlertasTable(tbodyEl, items=[]) {
  tbodyEl.innerHTML = '';
  items.forEach(a => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${a.id_alerta}</td>
      <td>${a.id_camion}</td>
      <td>${a.tipo_alerta}</td>
      <td>${a.prioridad}</td>
      <td>${a.estado}</td>
      <td>
        <button class="btn" data-action="view" data-id="${a.id_alerta}">Ver</button>
      </td>
    `;
    tbodyEl.appendChild(tr);
  });
}