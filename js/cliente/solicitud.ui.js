// js/cliente/solicitud.ui.js
export function mostrarMensaje(msg) {
    alert(msg);
}

export function limpiarFormulario() {
    document.getElementById("tipo_servicio").value = "";
    document.getElementById("ubicacion").value = "";
    document.getElementById("descripcion").value = "";
}