// js/tecnico/mantenimientos.controller,js
import api from "../api.js";

// Tabla
const tabla = document.getElementById("tablaMantenimientos").querySelector("tbody");

// =========================
// MODALES
// =========================

const modalMant = document.getElementById("modalMant");
const btnNuevoMant = document.getElementById("btnNuevoMant");
const closeModalMant = document.getElementById("closeModalMant");
const btnCancelarModal = document.getElementById("btnCancelarModal");

// Abrir modal nuevo
btnNuevoMant.addEventListener("click", () => {
    document.getElementById("modalMantTitle").textContent = "Nuevo Mantenimiento";
    document.getElementById("formMant").reset();
    delete modalMant.dataset.editing;
    modalMant.style.display = "flex";
});

// Cerrar modal (X)
closeModalMant.addEventListener("click", () => {
    modalMant.style.display = "none";
});

// Cerrar modal (Cancelar)
btnCancelarModal.addEventListener("click", () => {
    modalMant.style.display = "none";
});

// Cerrar haciendo clic afuera
window.addEventListener("click", e => {
    if (e.target === modalMant) modalMant.style.display = "none";
});

// =========================
// Cargar mantenimientos
// =========================
async function cargarMantenimientos() {
    const res = await api.get("/mantenimientos");
    tabla.innerHTML = "";

    res.data.data.forEach(m => {
        const fila = document.createElement("tr");

        fila.innerHTML = `
        <td>${m.id_mantenimiento}</td>
        <td>${m.id_camion}</td>
        <td>${m.tipo_nombre || "—"}</td>
        <td>${m.fecha || "—"}</td>
        <td>${m.estado}</td>
        <td class="actions">
            <button class="btn-small btn-edit" data-id="${m.id_mantenimiento}">Editar</button>

            ${m.estado === "Pendiente"
                ? `<button class="btn-small btn-start" data-id="${m.id_mantenimiento}">Iniciar</button>`
                : ""}

            ${m.estado === "En Progreso"
                ? `<button class="btn-small btn-close" data-id="${m.id_mantenimiento}">Cerrar</button>`
                : ""}
        </td>`;

        tabla.appendChild(fila);
    });

    activarEventos();
}

// =========================
// Eventos botones
// =========================
function activarEventos() {
    document.querySelectorAll(".btn-edit").forEach(btn =>
        btn.addEventListener("click", () => editarMantenimiento(btn.dataset.id))
    );

    document.querySelectorAll(".btn-start").forEach(btn =>
        btn.addEventListener("click", () => iniciarMantenimiento(btn.dataset.id))
    );

    document.querySelectorAll(".btn-close").forEach(btn =>
        btn.addEventListener("click", () => cerrarMantenimiento(btn.dataset.id))
    );
}

// =========================
// Iniciar mantenimiento
// =========================
async function iniciarMantenimiento(id) {
    if (!confirm("¿Iniciar este mantenimiento?")) return;

    try {
        await api.patch(`/mantenimientos/${id}/iniciar`);
        alert("Mantenimiento iniciado correctamente");
        cargarMantenimientos();
    } catch (err) {
        alert(err.response?.data?.message || "Error al iniciar");
    }
}

// =========================
// Cerrar mantenimiento
// =========================
async function cerrarMantenimiento(id) {
    const km = prompt("Ingrese el kilometraje final:");
    if (!km) return alert("Debe ingresar un valor");

    const costo = prompt("Ingrese el costo final:");
    if (!costo) return alert("Debe ingresar un valor");

    try {
        await api.patch(`/mantenimientos/${id}/cerrar`, {
            kilometraje_final: km,
            costo_final: costo
        });

        alert("Mantenimiento cerrado correctamente");
        cargarMantenimientos();
    } catch (err) {
        alert(err.response?.data?.message || "Error al cerrar");
    }
}

// =========================
// Editar mantenimiento
// =========================
async function editarMantenimiento(id) {
    const res = await api.get(`/mantenimientos/${id}`);
    const m = res.data.data;

    document.getElementById("modalMantTitle").textContent = "Editar Mantenimiento";

    document.getElementById("m_id_camion").value = m.id_camion;
    document.getElementById("m_id_tipo").value = m.id_tipo;
    document.getElementById("m_fecha").value = m.fecha || "";
    document.getElementById("m_km").value = m.kilometraje || "";
    document.getElementById("m_costo").value = m.costo_total || 0;
    document.getElementById("m_descripcion").value = m.descripcion || "";
    document.getElementById("m_estado").value = m.estado;

    modalMant.dataset.editing = id;
    modalMant.style.display = "flex";
}

// =========================
// Guardar nuevo o editar
// =========================
document.getElementById("formMant").addEventListener("submit", async e => {
    e.preventDefault();

    const data = {
        id_camion: document.getElementById("m_id_camion").value,
        id_tipo: document.getElementById("m_id_tipo").value,
        fecha: document.getElementById("m_fecha").value,
        kilometraje: document.getElementById("m_km").value,
        costo_total: document.getElementById("m_costo").value,
        descripcion: document.getElementById("m_descripcion").value,
        estado: document.getElementById("m_estado").value,
    };

    try {
        if (modalMant.dataset.editing) {
            await api.put(`/mantenimientos/${modalMant.dataset.editing}`, data);
            alert("Mantenimiento actualizado");
        } else {
            await api.post(`/mantenimientos`, data);
            alert("Mantenimiento creado");
        }

        modalMant.style.display = "none";
        cargarMantenimientos();
    } catch (err) {
        alert(err.response?.data?.message || "Error al guardar");
    }
});

// =========================
// Inicializar página
// =========================
cargarMantenimientos();