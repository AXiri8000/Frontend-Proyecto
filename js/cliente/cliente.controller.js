// js/cliente/cliente.controller.js
import { getUserId, logout } from "../utils/auth.js";
import { getCliente, updateCliente } from "./cliente.service.js";
import { cargarPerfil, mostrarMensaje } from "./cliente.ui.js";
import { validarPerfil } from "./cliente.validator.js";

document.addEventListener("DOMContentLoaded", async () => {
    const userId = getUserId();
    if (!userId) {
        window.location.href = "../../index.html";
        return;
    }

    // Cargar datos del cliente
    try {
        const cliente = await getCliente(userId);
        cargarPerfil(cliente);
    } catch (err) {
        alert("Error cargando datos del cliente: " + err.message);
    }

    // Guardar cambios
    const form = document.getElementById("formPerfilCliente");
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const data = {
            nombre: document.getElementById("nombre").value.trim(),
            telefono: document.getElementById("telefono").value.trim(),
            direccion: document.getElementById("direccion").value.trim(),
        };

        const error = validarPerfil(data);
        if (error) return mostrarMensaje(error);

        try {
            await updateCliente(userId, data);
            mostrarMensaje("Datos actualizados correctamente");
        } catch (err) {
            mostrarMensaje(err.message);
        }
    });

    // Cerrar sesión
    document.getElementById("logoutBtn").addEventListener("click", logout);
});