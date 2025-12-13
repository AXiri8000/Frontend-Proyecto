// js/tecnico/inventario.controller.js
import * as Service from './inventario.service.js';
import * as UI from './inventario.ui.js';
import { validateUpdateInventario } from './inventario.validator.js';

const btnBuscar = document.getElementById('btnBuscarInv');
const tablaBody = document.querySelector('#tablaInventario tbody');
const modal = document.getElementById('modalInv');
const form = document.getElementById('formInv');

let currentEditId = null;

// Cargar items filtrados
async function loadItems() {
  try {
    const filtros = {
      nombre: document.getElementById('buscarNombre').value || undefined,
      categoria: document.getElementById('buscarCategoria').value || undefined
    };
    const res = await Service.listarInventario(filtros);
    const items = res.data ?? res;
    UI.renderInventarioTable(tablaBody, items);
  } catch (err) { alert(err.message || 'Error cargando inventario'); }
}

// Abrir modal al presionar "Editar"
tablaBody.addEventListener('click', async (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;

  const id = btn.dataset.id;
  const action = btn.dataset.action;

  if (action === 'edit') {
    currentEditId = id;
    const res = await Service.obtenerItem(id);
    const item = res.data ?? res;
    UI.fillInventarioForm(form, item);
    document.getElementById('modalInvTitle').textContent = 'Editar ítem';
    modal.style.display = 'flex'; 
  } else if (action === 'view') {
    const res = await Service.obtenerItem(id);
    alert(JSON.stringify(res.data ?? res, null, 2));
  }
});

// Buscar items
btnBuscar.addEventListener('click', loadItems);

// Cerrar modal
const closeModal = document.getElementById('closeModalInv');
const btnCancelar = document.getElementById('btnCancelarInv');

const closeModalHandler = () => {
  modal.style.display = 'none';
  currentEditId = null;
};

closeModal.addEventListener('click', closeModalHandler);
btnCancelar.addEventListener('click', closeModalHandler);

// Cerrar modal al hacer click fuera
window.addEventListener('click', (e) => {
  if(e.target === modal) closeModalHandler();
});

// Guardar cambios
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    nombre: form.querySelector('#inv_nombre').value,
    cantidad_disponible: parseInt(form.querySelector('#inv_cantidad').value, 10),
    cantidad_minima: parseInt(form.querySelector('#inv_minima').value, 10),
    categoria: form.querySelector('#inv_categoria').value
  };

  const errors = validateUpdateInventario(payload);
  if (errors.length) { alert(errors.join('\n')); return; }

  try {
    await Service.actualizarItem(currentEditId, payload);
    alert('Actualizado');
    closeModalHandler();
    loadItems();
  } catch (err) { alert(err.message || 'Error actualizando'); }
});

// Cargar tabla al inicio
window.addEventListener('DOMContentLoaded', loadItems);