// js/tecnico/mantenimientos.ui,js
export function renderMantenimientosTable(tbodyEl, items = []) {
  tbodyEl.innerHTML = '';

  items.forEach(m => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${m.id_mantenimiento}</td>
      <td>${m.id_camion}</td>
      <td>${m.tipo_nombre ?? m.nombre_tipo ?? m.id_tipo_mantenimiento}</td>
      <td>${new Date(m.fecha_realizado).toLocaleDateString()}</td>
      <td>${m.estado}</td>
      <td>
        <button class="btn" data-action="view" data-id="${m.id_mantenimiento}">Ver</button>
        <button class="btn" data-action="edit" data-id="${m.id_mantenimiento}">Editar</button>
      </td>
    `;
    tbodyEl.appendChild(tr);
  });
}

export function renderTiposSelect(selectEl, tipos = []) {
  selectEl.innerHTML = "";
  tipos.forEach(t => {
    const opt = document.createElement("option");
    opt.value = t.id_tipo_mantenimiento;
    opt.textContent = t.nombre;
    selectEl.appendChild(opt);
  });
}

export function fillMantenimientoForm(formEl, data = {}) {
  formEl.querySelector('#m_id_camion').value = data.id_camion || '';
  formEl.querySelector('#m_id_tipo').value = data.id_tipo_mantenimiento || '';
  formEl.querySelector('#m_fecha').value = (data.fecha_realizado ? data.fecha_realizado.split('T')[0] : '');
  formEl.querySelector('#m_km').value = data.kilometraje_realizado ?? '';
  formEl.querySelector('#m_costo').value = data.costo_total ?? '';
  formEl.querySelector('#m_descripcion').value = data.descripcion || '';
  formEl.querySelector('#m_estado').value = data.estado || 'Pendiente';
}