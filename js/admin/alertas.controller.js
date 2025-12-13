import { AlertasService } from "../js/admin/alertas.service.js";

// ELEMENTOS DOM
const tablaAlertas = document.querySelector("#tablaAlertas tbody");
const btnNuevoAlerta = document.getElementById("btnNuevoAlerta");

// Modales
const modalNueva = "modalNuevaAlerta";
const modalVer = "modalVerAlerta";
const modalEditar = "modalEditarAlerta";
const modalEliminar = "modalEliminarAlerta";

// ======================================================
// UTILIDADES
// ======================================================
function abrirModal(id) {
    document.getElementById(id).classList.add("active");
}

function cerrarModal(id) {
    document.getElementById(id).classList.remove("active");
}

function mostrarError(msg) {
    alert("❌ Error: " + msg);
}

function limpiarFormNuevo() {
    document.getElementById("id_camion").value = "";
    document.getElementById("tipo_alerta").value = "";
    document.getElementById("fecha_vencimiento").value = "";
    document.getElementById("mensaje").value = "";
    document.getElementById("prioridad").value = "Media";
}

// ======================================================
// CARGAR LISTA DE ALERTAS
// ======================================================
async function cargarAlertas() {
    try {
        const { data } = await AlertasService.listar();

        tablaAlertas.innerHTML = "";

        if (!data || data.length === 0) {
            tablaAlertas.innerHTML = `
                <tr><td colspan="6" class="text-center">No hay alertas registradas.</td></tr>
            `;
            return;
        }

        data.forEach(alerta => {
            const tr = document.createElement("tr");

            tr.innerHTML = `
                <td>${alerta.id_alerta}</td>
                <td>${alerta.tipo_alerta}</td>
                <td>${alerta.mensaje}</td>
                <td>${alerta.prioridad}</td>
                <td>${alerta.estado}</td>

                <td class="acciones">
                    <button class="btn-ver" data-id="${alerta.id_alerta}">
                        <i class="fa-solid fa-eye"></i>
                    </button>

                    <button class="btn-editar" data-id="${alerta.id_alerta}">
                        <i class="fa-solid fa-pen-to-square"></i>
                    </button>

                    <button class="btn-eliminar" data-id="${alerta.id_alerta}">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </td>
            `;

            tablaAlertas.appendChild(tr);
        });

        activarBotonesAcciones();

    } catch (error) {
        mostrarError(error.message);
    }
}

// ======================================================
// ACTIVAR BOTONES DE LA TABLA
// ======================================================
function activarBotonesAcciones() {
    document.querySelectorAll(".btn-ver").forEach(btn => {
        btn.onclick = () => verAlerta(btn.dataset.id);
    });

    document.querySelectorAll(".btn-editar").forEach(btn => {
        btn.onclick = () => abrirModalEditar(btn.dataset.id);
    });

    document.querySelectorAll(".btn-eliminar").forEach(btn => {
        btn.onclick = () => abrirModalEliminar(btn.dataset.id);
    });
}

// ======================================================
// VER ALERTA
// ======================================================
async function verAlerta(id) {
    try {
        const { data } = await AlertasService.obtener(id);

        document.getElementById("ver_id").textContent = data.id_alerta;
        document.getElementById("ver_tipo").textContent = data.tipo_alerta;
        document.getElementById("ver_mensaje").textContent = data.mensaje;
        document.getElementById("ver_prioridad").textContent = data.prioridad;
        document.getElementById("ver_estado").textContent = data.estado;

        abrirModal(modalVer);

    } catch (error) {
        mostrarError(error.message);
    }
}

// ======================================================
// ABRIR MODAL EDITAR
// ======================================================
async function abrirModalEditar(id) {
    try {
        const { data } = await AlertasService.obtener(id);

        document.getElementById("editar_id").value = data.id_alerta;
        document.getElementById("editar_tipo_alerta").value = data.tipo_alerta;
        document.getElementById("editar_prioridad").value = data.prioridad;
        document.getElementById("editar_estado").value = data.estado;
        document.getElementById("editar_mensaje").value = data.mensaje;

        abrirModal(modalEditar);

    } catch (error) {
        mostrarError(error.message);
    }
}

// ======================================================
// GUARDAR CAMBIOS EDITADOS
// ======================================================
document.getElementById("formEditarAlerta").addEventListener("submit", async e => {
    e.preventDefault();

    const id = document.getElementById("editar_id").value;

    const data = {
        tipo_alerta: document.getElementById("editar_tipo_alerta").value,
        prioridad: document.getElementById("editar_prioridad").value,
        nuevo_estado: document.getElementById("editar_estado").value,
        mensaje: document.getElementById("editar_mensaje").value
    };

    try {
        await AlertasService.actualizarEstado(id, data);
        cerrarModal(modalEditar);
        cargarAlertas();

    } catch (error) {
        mostrarError(error.message);
    }
});

// ======================================================
// ABRIR MODAL ELIMINAR
// ======================================================
function abrirModalEliminar(id) {
    document.getElementById("eliminar_id").value = id;
    abrirModal(modalEliminar);
}

document.getElementById("btnConfirmarEliminar").onclick = async () => {
    const id = document.getElementById("eliminar_id").value;

    try {
        await AlertasService.eliminar(id);
        cerrarModal(modalEliminar);
        cargarAlertas();

    } catch (error) {
        mostrarError(error.message);
    }
};

// ======================================================
// CREAR NUEVA ALERTA
// ======================================================
document.getElementById("formNuevaAlerta").addEventListener("submit", async e => {
    e.preventDefault();

    const data = {
        id_camion: document.getElementById("id_camion").value || null,
        tipo_alerta: document.getElementById("tipo_alerta").value,
        fecha_vencimiento: document.getElementById("fecha_vencimiento").value || null,
        prioridad: document.getElementById("prioridad").value,
        mensaje: document.getElementById("mensaje").value
    };

    try {
        await AlertasService.crear(data);
        cerrarModal(modalNueva);
        limpiarFormNuevo();
        cargarAlertas();

    } catch (error) {
        mostrarError(error.message);
    }
});

// ======================================================
// INICIAR PANTALLA
// ======================================================
cargarAlertas();