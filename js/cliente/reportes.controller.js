// js/cliente/reportes.controller.js
import { getUserId, logout } from "../utils/auth.js";
import { validarFechas } from "./reportes.validator.js";
import {
    obtenerEvaluaciones,
    obtenerSatisfaccion,
    obtenerTiempos
} from "./reportes.service.js";

import {
    renderEvaluaciones,
    renderSatisfaccion,
    renderTiempos
} from "./reportes.ui.js";

document.addEventListener("DOMContentLoaded", () => {
    const userId = getUserId();
    if (!userId) window.location.href = "../../index.html";

    document.getElementById("logoutBtn").addEventListener("click", logout);

    // Cambiar pestañas
    const tabs = document.querySelectorAll(".tab");
    const contents = document.querySelectorAll(".tab-content");

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(t => t.classList.remove("active"));
            contents.forEach(c => c.classList.remove("active"));

            tab.classList.add("active");
            document.getElementById(`tab-${tab.dataset.tab}`).classList.add("active");
        });
    });

    // Filtro
    document.getElementById("btnFiltrar").addEventListener("click", async () => {
        const fecha_inicio = document.getElementById("fecha_inicio").value;
        const fecha_fin = document.getElementById("fecha_fin").value;

        const error = validarFechas(fecha_inicio, fecha_fin);
        if (error) return alert(error);

        const params = new URLSearchParams({
            fecha_inicio,
            fecha_fin
        });

        // Evaluaciones
        const evaluaciones = await obtenerEvaluaciones(params.toString());
        renderEvaluaciones(evaluaciones.data);

        // Satisfacción
        const satisfaccion = await obtenerSatisfaccion(params.toString());
        renderSatisfaccion(satisfaccion.data);

        // Tiempos
        const tiempos = await obtenerTiempos(params.toString());
        renderTiempos(tiempos.data);
    });
});