// js/tecnico/reportes.ui,js
export function renderTable(container, columns = [], rows = []) {
  const table = document.createElement('table');
  table.className = 'tabla';
  const thead = document.createElement('thead');
  const trh = document.createElement('tr');
  columns.forEach(c => { const th = document.createElement('th'); th.textContent = c; trh.appendChild(th); });
  thead.appendChild(trh);
  table.appendChild(thead);
  const tbody = document.createElement('tbody');
  rows.forEach(r => {
    const tr = document.createElement('tr');
    columns.forEach(col => {
      const td = document.createElement('td');
      td.textContent = r[col] ?? r[col.toLowerCase()] ?? '';
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
  table.appendChild(tbody);
  container.innerHTML = '';
  container.appendChild(table);
}