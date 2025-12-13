// js/tecnico/alertas.controller.js
import * as Service from './alertas.service.js';
import * as UI from './alertas.ui.js';

const tabla = document.querySelector('#tablaAlertas tbody');
const btnFiltrar = document.getElementById('btnFiltrarAl');

async function loadAlertas() {
  try {
    const filtros = {
      id_camion: document.getElementById('filtroCamionAl').value || undefined,
      tipo_alerta: document.getElementById('filtroTipoAl').value || undefined
    };
    const res = await Service.listarAlertas(filtros);
    const items = res.data ?? res;
    UI.renderAlertasTable(tabla, items);
  } catch (err) { alert(err.message || 'Error cargando alertas'); }
}

tabla.addEventListener('click', async (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  if (btn.dataset.action === 'view') {
    const res = await Service.obtenerAlerta(btn.dataset.id);
    alert(JSON.stringify(res.data ?? res, null, 2));
  }
});

btnFiltrar.addEventListener('click', loadAlertas);
window.addEventListener('DOMContentLoaded', loadAlertas);