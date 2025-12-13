// src/js/admin/camiones.ui.js

export function abrirModal(id) {
    document.getElementById(id).classList.add("active");
}

export function cerrarModal(id) {
    document.getElementById(id).classList.remove("active");
}

export function initSidebar() {
    const toggle = document.querySelector(".menu-toggle");
    const sidebar = document.querySelector(".sidebar");
    const overlay = document.querySelector("#overlay");

    if (!toggle || !sidebar) return;

    toggle.addEventListener("click", () => {
        sidebar.classList.toggle("sidebar-open");
        overlay.classList.toggle("active");
    });

    overlay.addEventListener("click", () => {
        sidebar.classList.remove("sidebar-open");
        overlay.classList.remove("active");
    });
}