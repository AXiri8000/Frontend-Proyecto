// js/admin/clientes.ui.js

export function initSidebar() { 
    const toggle = document.querySelector(".menu-toggle");
    const sidebar = document.querySelector(".sidebar");
    const overlay = document.querySelector(".overlay");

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

export function openModal(id) {
    document.getElementById(id).classList.add("active");
}

export function closeModal(id) {
    document.getElementById(id).classList.remove("active");
}