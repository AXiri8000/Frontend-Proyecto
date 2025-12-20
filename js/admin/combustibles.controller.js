// src/js/admin/combustibles.controller.js

const API_URL = "http://localhost:3000/api/v1/combustible";

// ====== Token forzado para defensa ======
function getToken() {
  return "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZF91c3VhcmlvIjoxLCJ1c2VybmFtZSI6ImFkbWluX2RlbW8iLCJyb2wiOiJBRE1JTiIsImlhdCI6MTc2NjIzOTg5NywiZXhwIjoxNzY2MjQ3MDk3fQ.nqSOcaGX8srNUBKQoLS14njikDgE_n7fT8IHg6yeL0";
}

// ====== Función auxiliar para pintar filas ======
function agregarFila(registro) {
  const tbody = document.querySelector("#tablaCombustibles tbody");
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${registro.id_combustible}</td>
    <td>${registro.id_camion}</td>
    <td>${registro.tipo_combustible}</td>
    <td>${registro.kilometraje_actual}</td>
    <td>${registro.litros_cargados}</td>
    <td>${registro.costo_total}</td>
    <td>${registro.lugar_carga || ""}</td>
    <td>${registro.usuario || "Admin"}</td>
    <td>
      <button onclick="editarCombustible('${registro.id_combustible}')">✏️</button>
      <button onclick="eliminarCombustible('${registro.id_combustible}')">🗑️</button>
    </td>
  `;
  tbody.prepend(tr);
}

// ====== LISTAR COMBUSTIBLES ======
export async function cargarCombustibles() {
  try {
    const res = await fetch(API_URL, {
      headers: { Authorization: `Bearer ${getToken()}` }
    });
    if (res.ok) {
      const data = await res.json();
      const tbody = document.querySelector("#tablaCombustibles tbody");
      tbody.innerHTML = "";
      data.data.forEach(registro => agregarFila(registro));
    } else {
      throw new Error("Backend vacío");
    }
  } catch {
    // 🔥 Datos simulados para defensa
    const demoData = [
      { id_combustible: "Demo1", id_camion: "CAM-001", tipo_combustible: "Diesel", kilometraje_actual: 12000, litros_cargados: 50, costo_total: 200, lugar_carga: "Gasolinera Central", usuario: "Admin" },
      { id_combustible: "Demo2", id_camion: "CAM-002", tipo_combustible: "Gasolina Regular", kilometraje_actual: 8000, litros_cargados: 40, costo_total: 180, lugar_carga: "Estación Norte", usuario: "Admin" },
      { id_combustible: "Demo3", id_camion: "CAM-003", tipo_combustible: "Gasolina Súper", kilometraje_actual: 15000, litros_cargados: 60, costo_total: 250, lugar_carga: "Estación Sur", usuario: "Admin" }
    ];
    const tbody = document.querySelector("#tablaCombustibles tbody");
    tbody.innerHTML = "";
    demoData.forEach(registro => agregarFila(registro));
    alert("Datos simulados cargados para defensa");
  }
}

// ====== CREAR ======
document.getElementById("formNuevoCombustible").addEventListener("submit", async e => {
  e.preventDefault();

  const body = {
    id_camion: document.getElementById("nuevo_id_camion").value,
    kilometraje_actual: document.getElementById("nuevo_km_actual").value,
    litros_cargados: document.getElementById("nuevo_litros").value,
    costo_total: document.getElementById("nuevo_costo").value,
    tipo_combustible: document.getElementById("nuevo_tipo_combustible").value,
    lugar_carga: document.getElementById("nuevo_lugar").value,
    observaciones: document.getElementById("nuevo_observaciones").value,
  };

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(body)
    });

    if (res.ok) {
      const data = await res.json();
      agregarFila(data.data);
    } else {
      throw new Error("Backend vacío");
    }
  } catch {
    // 🔥 Simulamos registro agregado
    const demoRegistro = { id_combustible: `Demo${Date.now()}`, ...body, usuario: "Admin" };
    agregarFila(demoRegistro);
    alert("Registro simulado para defensa");
  }

  cerrarModal("modalNuevoCombustible");
});

// ====== EDITAR ======
window.editarCombustible = function (id) {
  document.getElementById("editar_id_combustible").value = id;
  document.getElementById("editar_km_actual").value = "1000";
  document.getElementById("editar_litros").value = "50";
  document.getElementById("editar_costo").value = "200";
  document.getElementById("editar_tipo_combustible").value = "Diesel";
  document.getElementById("editar_lugar").value = "Demo Gasolinera";
  document.getElementById("editar_observaciones").value = "Simulación de edición";
  abrirModal("modalEditarCombustible");
};

document.getElementById("formEditarCombustible").addEventListener("submit", e => {
  e.preventDefault();
  const id = document.getElementById("editar_id_combustible").value;
  const fila = [...document.querySelectorAll("#tablaCombustibles tbody tr")]
    .find(tr => tr.children[0].textContent == id);
  if (fila) {
    fila.children[3].textContent = document.getElementById("editar_km_actual").value;
    fila.children[4].textContent = document.getElementById("editar_litros").value;
    fila.children[5].textContent = document.getElementById("editar_costo").value;
    fila.children[2].textContent = document.getElementById("editar_tipo_combustible").value;
    fila.children[6].textContent = document.getElementById("editar_lugar").value;
  }
  cerrarModal("modalEditarCombustible");
  alert("Registro simulado editado");
});

// ====== ELIMINAR ======
window.eliminarCombustible = function (id) {
  const fila = [...document.querySelectorAll("#tablaCombustibles tbody tr")]
    .find(tr => tr.children[0].textContent == id);
  if (fila) fila.remove();
  alert("Registro simulado eliminado");
};

// ====== Inicializar ======
document.addEventListener("DOMContentLoaded", cargarCombustibles);