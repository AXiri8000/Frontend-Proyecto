import { TiposMantenimientoService } from "js/admin/tipos_mantenimiento.service.js";
import { TiposMantenimientoUI } from "js/admin/tipos_mantenimiento.ui.js";

async function cargarTipos() {
  try {
    const res = await TiposMantenimientoService.listar();
    const lista = res.data ?? res;
    TiposMantenimientoUI.mostrarTipos(lista);
  } catch (err) {
    alert("Error al cargar tipos: " + (err.message || JSON.stringify(err)));
  }
}

document.getElementById("btnFiltrarTipos")?.addEventListener("click", cargarTipos);
document.getElementById("btnNuevoTipo")?.addEventListener("click", () => {
  document.getElementById("formNuevoTipo").reset();
  abrirModal("modalNuevoTipo");
});

document.getElementById("formNuevoTipo")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const payload = {
    nombre: document.getElementById("t_nombre").value,
    descripcion: document.getElementById("t_descripcion").value || null,
    frecuencia_km: document.getElementById("t_frecuencia_km").value ? Number(document.getElementById("t_frecuencia_km").value) : null,
    frecuencia_dias: document.getElementById("t_frecuencia_dias").value ? Number(document.getElementById("t_frecuencia_dias").value) : null,
    activo: document.getElementById("t_activo").value === "true"
  };
  try {
    await TiposMantenimientoService.crear(payload);
    cerrarModal("modalNuevoTipo");
    cargarTipos();
    alert("✅ Tipo creado");
  } catch (err) {
    alert("Error: " + (err.message || JSON.stringify(err)));
  }
});

document.querySelector("#tblTiposMantenimiento")?.addEventListener("click", async (e) => {
  const id = e.target.dataset.id;
  if (e.target.classList.contains("btn-editar-tipo")) {
    // obtener y llenar
    try {
      const res = await TiposMantenimientoService.listar();
      const item = (res.data ?? res).find(x => (x.id_tipo_mantenimiento ?? x.id) == id);
      if (!item) return alert("No encontrado");
      document.getElementById("et_id").value = id;
      document.getElementById("et_nombre").value = item.nombre;
      document.getElementById("et_descripcion").value = item.descripcion || "";
      document.getElementById("et_frecuencia_km").value = item.frecuencia_km ?? "";
      document.getElementById("et_frecuencia_dias").value = item.frecuencia_dias ?? "";
      document.getElementById("et_activo").value = item.activo ? "true" : "false";
      abrirModal("modalEditarTipo");
    } catch (err) { alert("Error al editar: " + JSON.stringify(err)); }
  }
  if (e.target.classList.contains("btn-eliminar-tipo")) {
    if (!confirm("Eliminar / desactivar tipo?")) return;
    try {
      await TiposMantenimientoService.eliminar(id);
      cargarTipos();
      alert("✅ Eliminado");
    } catch (err) {
      alert("Error al eliminar: " + JSON.stringify(err));
    }
  }
});

document.getElementById("formEditarTipo")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = document.getElementById("et_id").value;
  const payload = {
    nombre: document.getElementById("et_nombre").value,
    descripcion: document.getElementById("et_descripcion").value || null,
    frecuencia_km: document.getElementById("et_frecuencia_km").value ? Number(document.getElementById("et_frecuencia_km").value) : null,
    frecuencia_dias: document.getElementById("et_frecuencia_dias").value ? Number(document.getElementById("et_frecuencia_dias").value) : null,
    activo: document.getElementById("et_activo").value === "true"
  };
  try {
    await TiposMantenimientoService.actualizar(id, payload);
    cerrarModal("modalEditarTipo");
    cargarTipos();
    alert("✅ Actualizado");
  } catch (err) { alert("Error: " + JSON.stringify(err)); }
});

// inicial
cargarTipos();