// js//alertas.js
document.addEventListener("DOMContentLoaded", () => {

    // Botón para abrir
    const btnNuevo = document.getElementById("btnNuevaAlerta");

    // Contenedor modal
    const modal = document.getElementById("modalAlerta");

    // Botón cerrar 
    const cerrar = document.getElementById("cerrarModalAlerta");

    if (btnNuevo && modal) {

        btnNuevo.addEventListener("click", () => {
            modal.classList.add("active");
        });

        // Si cierran con botón
        if (cerrar) {
            cerrar.addEventListener("click", () => {
                modal.classList.remove("active");
            });
        }

        // Si cierran haciendo clic afuera
        modal.addEventListener("click", (e) => {
            if (e.target === modal) {
                modal.classList.remove("active");
            }
        });
    }

});