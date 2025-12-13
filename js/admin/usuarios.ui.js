// src/js/admin/usuarios.ui.js
export const UsuariosUI = {

  mostrarUsuarios(lista = []) {
    const tbody = document.querySelector("#tblUsuarios tbody");
    tbody.innerHTML = "";

    lista.forEach(u => {
      tbody.innerHTML += `
        <tr>
          <td>${u.id_usuario}</td>
          <td>${u.username}</td>
          <td>${u.nombre_completo}</td>
          <td>${u.correo}</td>
          <td>${u.nombre_rol || u.id_rol}</td>
          <td>${u.activo ? "✅" : "❌"}</td>
          <td>
            <button class="btn btn-primary btn-editar" data-id="${u.id_usuario}">✏️</button>
            ${
              u.activo
                ? `<button class="btn btn-danger btn-desactivar" data-id="${u.id_usuario}">🚫</button>`
                : `<button class="btn btn-primary btn-activar" data-id="${u.id_usuario}">✅</button>`
            }
            <button class="btn btn-primary btn-rol" data-id="${u.id_usuario}">🔄</button>
            <button class="btn btn-primary btn-unlock" data-id="${u.id_usuario}">🔓</button>
          </td>
        </tr>
      `;
    });
  },

  obtenerFiltros() {
    return {
      username: document.getElementById("f_username").value.trim(),
      nombre_completo: document.getElementById("f_nombre_completo").value.trim(),
      correo: document.getElementById("f_correo").value.trim(),
      id_rol: document.getElementById("f_id_rol").value,
      activo: document.getElementById("f_activo").value
    };
  },

  obtenerNuevo() {
    return {
      username: document.getElementById("n_username").value.trim(),
      nombre_completo: document.getElementById("n_nombre_completo").value.trim(),
      correo: document.getElementById("n_correo").value.trim(),
      password: document.getElementById("n_password").value,
      id_rol: Number(document.getElementById("n_id_rol").value)
    };
  },

  obtenerEdicion() {
    return {
      nombre_completo: document.getElementById("e_nombre_completo").value.trim(),
      correo: document.getElementById("e_correo").value.trim(),
      id_rol: Number(document.getElementById("e_id_rol").value)
    };
  }

};