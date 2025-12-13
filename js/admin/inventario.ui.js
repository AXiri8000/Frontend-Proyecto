// src/js/admin/inventario.ui.js
export const InventarioUI = {

    // ==========================
    //       INVENTARIO
    // ==========================

    mostrarInventario(lista) {
        const tbody = document.querySelector("#tblInventario tbody");
        tbody.innerHTML = "";

        lista.forEach(item => {
            tbody.innerHTML += `
                <tr>
                    <td>${item.id_inventario}</td>
                    <td>${item.nombre}</td>
                    <td>${item.categoria}</td>
                    <td>${item.cantidad_disponible}</td>
                    <td>${item.costo_unitario}</td>
                    <td>
                        <button class="btn btn-warning btn-editar-inv" data-id="${item.id_inventario}">
                            ✏️
                        </button>
                    </td>
                </tr>
            `;
        });
    },

    obtenerFiltros() {
        return {
            nombre: document.getElementById("f_nombre").value,
            categoria: document.getElementById("f_categoria").value,
            activo: document.getElementById("f_activo").value
        };
    },

    limpiarFormNuevo() {
        document.getElementById("formNuevoInventario")?.reset();
    },

    obtenerFormularioNuevo() {
        return {
            nombre: document.getElementById("i_nombre").value,
            descripcion: document.getElementById("i_descripcion").value,
            cantidad_disponible: Number(document.getElementById("i_cant_num").value),
            cantidad_minima: Number(document.getElementById("i_cant_min").value),
            unidad_medida: document.getElementById("i_unidad").value,
            costo_unitario: Number(document.getElementById("i_costo").value),
            categoria: document.getElementById("i_categoria").value
        };
    },

    llenarFormEditar(item) {
        document.getElementById("e_id").value = item.id_inventario;
        document.getElementById("e_nombre").value = item.nombre;
        document.getElementById("e_descripcion").value = item.descripcion;
        document.getElementById("e_cant_disp").value = item.cantidad_disponible;
        document.getElementById("e_cant_min").value = item.cantidad_minima;
        document.getElementById("e_unidad").value = item.unidad_medida;
        document.getElementById("e_costo").value = item.costo_unitario;
        document.getElementById("e_categoria").value = item.categoria;
    },

    obtenerFormularioEditar() {
        return {
            id: document.getElementById("e_id").value,
            data: {
                nombre: document.getElementById("e_nombre").value,
                descripcion: document.getElementById("e_descripcion").value,
                cantidad_disponible: Number(document.getElementById("e_cant_disp").value),
                cantidad_minima: Number(document.getElementById("e_cant_min").value),
                unidad_medida: document.getElementById("e_unidad").value,
                costo_unitario: Number(document.getElementById("e_costo").value),
                categoria: document.getElementById("e_categoria").value
            }
        };
    },

    // ======================================
    //         ASIGNACIONES
    // ======================================

    mostrarAsignaciones(lista) {
        const tbody = document.querySelector("#tblAsignaciones tbody");
        tbody.innerHTML = "";

        lista.forEach(a => {
            tbody.innerHTML += `
                <tr>
                    <td>${a.id_asignacion}</td>
                    <td>${a.id_inventario}</td>
                    <td>${a.id_camion}</td>
                    <td>${a.cantidad_asignada}</td>
                    <td>${a.motivo}</td>
                    <td>
                        <button class="btn btn-warning btn-editar-asig" data-id="${a.id_asignacion}">✏️</button>
                        <button class="btn btn-danger btn-eliminar-asig" data-id="${a.id_asignacion}">🗑️</button>
                    </td>
                </tr>
            `;
        });
    },

    obtenerFiltrosAsignaciones() {
        return {
            id_camion: document.getElementById("fa_camion").value,
            id_inventario: document.getElementById("fa_inv").value
        };
    },

    limpiarFormAsignacion() {
        document.getElementById("formNuevaAsignacion")?.reset();
    },

    obtenerFormularioAsignacion() {
        return {
            id_inventario: Number(document.getElementById("as_inv").value),
            id_camion: Number(document.getElementById("as_camion").value),
            cantidad_asignada: Number(document.getElementById("as_cantidad").value),
            motivo: document.getElementById("as_motivo").value
        };
    },

    llenarFormEditarAsignacion(a) {
        document.getElementById("ea_id").value = a.id_asignacion;
        document.getElementById("ea_inv").value = a.id_inventario;
        document.getElementById("ea_camion").value = a.id_camion;
        document.getElementById("ea_cantidad").value = a.cantidad_asignada;
        document.getElementById("ea_motivo").value = a.motivo;
    },

    obtenerFormularioEditarAsignacion() {
        return {
            id_asignacion: Number(document.getElementById("ea_id").value),
            data: {
                id_inventario: Number(document.getElementById("ea_inv").value),
                id_camion: Number(document.getElementById("ea_camion").value),
                cantidad_asignada: Number(document.getElementById("ea_cantidad").value),
                motivo: document.getElementById("ea_motivo").value
            }
        };
    }
};