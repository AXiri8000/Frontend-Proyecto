// src/js/admin/roles.ui.js
export const RolesUI = {

  mostrarRoles(lista = []) {
    const tbody = document.querySelector("#tblRoles tbody");
    tbody.innerHTML = "";

    lista.forEach(r => {
      tbody.innerHTML += `
        <tr>
          <td>${r.id_rol}</td>
          <td>${r.nombre_rol}</td>
          <td>${r.descripcion || ""}</td>
          <td>${r.activo ? "✅" : "❌"}</td>
          <td>
            <button class="btn btn-primary btn-editar" data-id="${r.id_rol}">✏️</button>
            ${
              r.activo
                ? `<button class="btn btn-danger btn-desactivar" data-id="${r.id_rol}">🚫</button>`
                : ``
            }
            <button class="btn btn-primary btn-permiso" data-id="${r.id_rol}">🔑</button>
          </td>
        </tr>
      `;
    });
  },

  obtenerFiltros() {
    return {
      nombre_rol: document.getElementById("f_nombre_rol").value.trim(),
      descripcion: document.getElementById("f_descripcion").value.trim(),
      activo: document.getElementById("f_activo").value
    };
  },

  obtenerNuevo() {
    return {
      nombre_rol: document.getElementById("n_nombre_rol").value.trim(),
      descripcion: document.getElementById("n_descripcion").value.trim()
    };
  },

  obtenerEdicion() {
    return {
      nombre_rol: document.getElementById("e_nombre_rol").value.trim(),
      descripcion: document.getElementById("e_descripcion").value.trim()
    };
  },

  obtenerPermiso() {
    return {
      id_permiso: Number(document.getElementById("ap_id_permiso").value)
    };
  }

};