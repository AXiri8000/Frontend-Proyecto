// js/cliente/historial.controller.js
import { getUserId, logout } from "../utils/auth.js";
import { obtenerSolicitudesPorCliente } from "./historial.service.js";
import { renderSolicitudes } from "./historial.ui.js";

document.addEventListener("DOMContentLoaded", async () => {
    const userId = getUserId();
    if (!userId) window.location.href = "../../index.html";

    // Logout
    document.getElementById("logoutBtn").addEventListener("click", logout);

    // Cargar historial
    try {
        const response = await obtenerSolicitudesPorCliente(userId);
        renderSolicitudes(response.data || response);
    } catch (error) {
        alert("Error cargando historial: " + error.message);
    }
});