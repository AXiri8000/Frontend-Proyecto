// js/cliente/cliente.ui.js

export function cargarPerfil(cliente) {
    document.getElementById("clienteId").value = cliente.id;
    document.getElementById("nombre").value = cliente.nombre;
    document.getElementById("correo").value = cliente.correo;
    document.getElementById("telefono").value = cliente.telefono;
    document.getElementById("direccion").value = cliente.direccion;
}

export function mostrarMensaje(msg) {
    alert(msg);
}