// js/tecnico/inventario.ui.js
export function renderInventarioTable(tbody, items) {
  tbody.innerHTML = ''; // Limpiar tabla

  if (!items || items.length === 0) return;

  items.forEach(item => {
    const tr = document.createElement('tr');

    tr.innerHTML = `
      <td>${item.id}</td>
      <td>${item.nombre}</td>
      <td>${item.categoria}</td>
      <td>${item.cantidad_disponible}</td>
      <td style="display:flex;gap:6px;">
        <button class="btn btn-primary" data-id="${item.id}" data-action="edit">Editar</button>
        <button class="btn btn-secondary" data-id="${item.id}" data-action="view">Ver</button>
      </td>
    `;

    tbody.appendChild(tr);
  });
}

export function fillInventarioForm(formEl, item={}) {
  formEl.querySelector('#inv_nombre').value = item.nombre || '';
  formEl.querySelector('#inv_cantidad').value = item.cantidad_disponible ?? 0;
  formEl.querySelector('#inv_minima').value = item.cantidad_minima ?? 0;
  formEl.querySelector('#inv_categoria').value = item.categoria || '';
}