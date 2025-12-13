// js/cliente/reportes.ui.js
export function renderEvaluaciones(lista) {
    const tbody = document.getElementById("tablaEvaluaciones");
    tbody.innerHTML = "";

    lista.forEach(r => {
        tbody.innerHTML += `
            <tr>
                <td>${r.nombre_chofer}</td>
                <td>${r.nombre_cliente}</td>
                <td>${r.calificacion}</td>
                <td>${r.comentario || ""}</td>
                <td>${new Date(r.fecha).toLocaleDateString()}</td>
            </tr>`;
    });
}

export function renderSatisfaccion(lista) {
    const tbody = document.getElementById("tablaSatisfaccion");
    tbody.innerHTML = "";

    lista.forEach(r => {
        tbody.innerHTML += `
            <tr>
                <td>${r.id_servicio}</td>
                <td>${r.calificacion}</td>
                <td>${r.comentario || ""}</td>
                <td>${new Date(r.fecha).toLocaleDateString()}</td>
            </tr>`;
    });
}

export function renderTiempos(lista) {
    const tbody = document.getElementById("tablaTiempos");
    tbody.innerHTML = "";

    lista.forEach(r => {
        tbody.innerHTML += `
            <tr>
                <td>${r.id_servicio}</td>
                <td>${r.tiempo_atencion} min</td>
                <td>${r.tiempo_resolucion} min</td>
                <td>${new Date(r.fecha).toLocaleDateString()}</td>
            </tr>`;
    });
}