// js/tecnico/dashboard.controller.js
import * as MantService from './mantenimientos.service.js';

export async function initDashboard(){
  try {
    const res = await MantService.listarMantenimientos();
    const items = res.data ?? res;
    document.getElementById('totalMantenimientos').textContent = items.length;
    const abiertos = items.filter(it => it.estado && it.estado !== 'Cerrado').length;
    document.getElementById('mantenimientosAbiertos').textContent = abiertos;
    const last = items.sort((a,b)=> new Date(b.fecha_realizado) - new Date(a.fecha_realizado))[0];
    document.getElementById('ultimoMantenimiento').textContent = last ? `${last.id_camion} (${new Date(last.fecha_realizado).toLocaleDateString()})` : '—';
  } catch (err) {
    console.warn('Dashboard init error', err);
  }
}