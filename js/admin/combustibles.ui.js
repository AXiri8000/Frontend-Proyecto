// js/admin/combustibles.ui.js

export const CombustiblesUI = {

    renderTabla(lista) {
        const tbody = document.querySelector("#tablaCombustibles tbody");
        tbody.innerHTML = "";

        if (!lista.length) {
            tbody.innerHTML = `<tr><td colspan="9" class="no-data">No hay registros</td></tr>`;
            return;
        }

        lista.forEach(reg => {
            const row = `
                <tr>
                    <td>${reg.id_combustible}</td>
                    <td>${reg.id_camion}</td>
                    <td>${reg.tipo_combustible}</td>
                    <td>${reg.kilometraje_actual}</td>
                    <td>${reg.litros_cargados}</td>
                    <td>₡${reg.costo_total}</td>
                    <td>${reg.lugar_carga || "-"}</td>
                    <td>${reg.usuario || "N/A"}</td>
                    <td>
                        <button class="btn-table btn-edit" data-id="${reg.id_combustible}">✏️</button>
                        <button class="btn-table btn-delete" data-id="${reg.id_combustible}">🗑️</button>
                    </td>
                </tr>
            `;
            tbody.insertAdjacentHTML("beforeend", row);
        });
    },

    llenarFormularioEditar(data) {
        document.getElementById("editar_id_combustible").value = data.id_combustible;
        document.getElementById("editar_km_actual").value = data.kilometraje_actual;
        document.getElementById("editar_litros").value = data.litros_cargados;
        document.getElementById("editar_costo").value = data.costo_total;
        document.getElementById("editar_tipo_combustible").value = data.tipo_combustible;
        document.getElementById("editar_lugar").value = data.lugar_carga || "";
        document.getElementById("editar_observaciones").value = data.observaciones || "";
    }
};