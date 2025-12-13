// src/js/admin/permisos.ui.js
export const PermisosUI = {
  // Render tabla de permisos
  mostrarPermisos(lista = []) {
    const tbody = document.querySelector("#tblPermisos tbody");
    tbody.innerHTML = "";

    lista.forEach(p => {
      tbody.innerHTML += `
        <tr>
          <td>${p.id_permiso}</td>
          <td>${p.modulo}</td>
          <td>${p.accion}</td>
          <td>${p.descripcion || "-"}</td>
          <td>
            <button class="btn btn-primary btn-editar-perm" data-id="${p.id_permiso}">✏️</button>
            <button class="btn btn-danger btn-eliminar-perm" data-id="${p.id_permiso}">🗑️</button>
          </td>
        </tr>
      `;
    });
  },

  // Obtener filtros desde el DOM
  obtenerFiltros() {
    return {
      modulo: document.getElementById("f_modulo").value.trim(),
      accion: document.getElementById("f_accion").value,
      buscar: document.getElementById("f_buscar").value.trim()
    };
  },

  // Limpiar form nuevo
  limpiarFormNuevo() {
    document.getElementById("formNuevoPermiso")?.reset();
  },

  // Obtener payload nuevo
  obtenerFormularioNuevo() {
    return {
      modulo: document.getElementById("n_modulo").value.trim(),
      accion: document.getElementById("n_accion").value,
      descripcion: document.getElementById("n_descripcion").value.trim()
    };
  },

  // Llenar form editar
  llenarFormEditar(permiso) {
    document.getElementById("e_id_permiso").value = permiso.id_permiso;
    document.getElementById("e_modulo").value = permiso.modulo;
    document.getElementById("e_accion").value = permiso.accion;
    document.getElementById("e_descripcion").value = permiso.descripcion || "";
  },

  // Obtener payload editar
  obtenerFormularioEditar() {
    return {
      id: Number(document.getElementById("e_id_permiso").value),
      data: {
        modulo: document.getElementById("e_modulo").value.trim(),
        accion: document.getElementById("e_accion").value,
        descripcion: document.getElementById("e_descripcion").value.trim()
      }
    };
  },

  // Actualizar paginación visual
  mostrarPagina(actual) {
    const span = document.getElementById("paginaActual");
    if (span) span.textContent = actual;
  }
};