// js/cliente/solicitud.controller.js
import { getUserId, logout } from "../utils/auth.js";
import { crearSolicitud } from "./solicitud.service.js";
import { validarSolicitud } from "./solicitud.validator.js";
import { mostrarMensaje, limpiarFormulario } from "./solicitud.ui.js";

document.addEventListener("DOMContentLoaded", () => {
    const userId = getUserId();
    if (!userId) window.location.href = "../../index.html";

    // Logout
    document.getElementById("logoutBtn").addEventListener("click", logout);

    // Evento submit
    const form = document.getElementById("formSolicitud");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const data = {
            id_cliente: userId,
            tipo_servicio: document.getElementById("tipo_servicio").value,
            ubicacion: document.getElementById("ubicacion").value.trim(),
            descripcion: document.getElementById("descripcion").value.trim(),
        };

        const error = validarSolicitud(data);
        if (error) return mostrarMensaje(error);

        try {
            await crearSolicitud(data);
            mostrarMensaje("Solicitud enviada con éxito");
            limpiarFormulario();
        } catch (err) {
            mostrarMensaje(err.message);
        }
    });
});