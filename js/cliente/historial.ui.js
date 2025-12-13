// js/cliente/historial.ui.js

export function renderSolicitudes(lista) {
    const tbody = document.getElementById("tablaSolicitudes");
    tbody.innerHTML = "";

    if (lista.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align:center">No hay solicitudes registradas</td>
            </tr>
        `;
        return;
    }

    lista.forEach(s => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${s.id_solicitud}</td>
            <td>${s.tipo_servicio}</td>
            <td>${s.ubicacion}</td>
            <td><span class="estado estado-${s.estado.toLowerCase()}">${s.estado}</span></td>
            <td>${new Date(s.fecha).toLocaleDateString()}</td>
        `;

        tbody.appendChild(row);
    });
}