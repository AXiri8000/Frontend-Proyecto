// js/tecnico/reportes.controller,js
import * as Service from './reportes.service.js';
import * as UI from './reportes.ui.js';

const btnCostos = document.getElementById('btnReporteCostos');
const btnInv = document.getElementById('btnReporteInventario');
const resultados = document.getElementById('resultadosReportes');

btnCostos.addEventListener('click', async () => {
  const filters = {
    id_camion: document.getElementById('r_id_camion').value || undefined,
    fecha_inicio: document.getElementById('r_fecha_inicio').value || undefined,
    fecha_fin: document.getElementById('r_fecha_fin').value || undefined
  };
  try {
    const res = await Service.getCostosMantenimiento(filters);
    const data = res.data ?? res;
    if (!data.length) { resultados.innerHTML = '<p>No hay resultados</p>'; return; }
    const cols = Object.keys(data[0]);
    UI.renderTable(resultados, cols, data);
  } catch (err) { alert(err.message || 'Error generando reporte'); }
});

btnInv.addEventListener('click', async () => {
  const filters = {
    id_camion: document.getElementById('r_id_camion').value || undefined,
    fecha_inicio: document.getElementById('r_fecha_inicio').value || undefined,
    fecha_fin: document.getElementById('r_fecha_fin').value || undefined
  };
  try {
    const res = await Service.getInventarioUtilizado(filters);
    const data = res.data ?? res;
    if (!data.length) { resultados.innerHTML = '<p>No hay resultados</p>'; return; }
    const cols = Object.keys(data[0]);
    UI.renderTable(resultados, cols, data);
  } catch (err) { alert(err.message || 'Error generando reporte'); }
});