// script.js
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("overlay");

  menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("active");
    overlay.classList.toggle("active");
  });

  overlay.addEventListener("click", () => {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
  });
});

/* =========================================
//  VALIDACIÓN DE SESIÓN (TEMPORAL)
// =========================================
function verificarSesion() {
    const cliente = localStorage.getItem("clienteData");
    if (!cliente) {
        console.warn("No hay sesión, pero no se redirige porque login.html no existe.");
    }
}
verificarSesion();

// =========================================
//  DATOS DEL CLIENTE
// =========================================
const clienteData = JSON.parse(localStorage.getItem("clienteData"));

document.addEventListener("DOMContentLoaded", () => {
    const nombreEl = document.getElementById("cliente-nombre");
    if (clienteData && nombreEl) {
        nombreEl.textContent = clienteData.nombre;
    }
});

// =========================================
//  MENÚ LATERAL
// =========================================
const menuBtn = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");

// IMPORTANTE: overlay puede NO existir en algunos HTML
const overlay = document.getElementById("overlay");

if (menuBtn && sidebar) {
    menuBtn.addEventListener("click", () => {
        sidebar.classList.toggle("sidebar-open");

        if (overlay) overlay.classList.toggle("active");
    });
}

if (overlay) {
    overlay.addEventListener("click", () => {
        sidebar.classList.remove("sidebar-open");
        overlay.classList.remove("active");
    });
}

// =========================================
//  CAMBIO DE SECCIONES (SÓLO EN PANEL CLIENTE)
// =========================================
const links = document.querySelectorAll("#sidebar nav a");

links.forEach(link => {
    link.addEventListener("click", (e) => {
        // Solo ejecutar si existe contenedor principal
        const contenedor = document.getElementById("contenido-principal");
        if (!contenedor) return;

        e.preventDefault();

        const archivo = e.target.getAttribute("href");

        if (archivo.includes("dashboard")) cargarSeccion("dashboard");
        if (archivo.includes("cliente")) cargarSeccion("perfil");
        if (archivo.includes("evaluaciones")) cargarSeccion("evaluaciones");
        if (archivo.includes("solicitud")) cargarSeccion("solicitudes");
        if (archivo.includes("reportes")) cargarSeccion("reportes");
        if (archivo.includes("historial")) cargarSeccion("historial");

        sidebar.classList.remove("sidebar-open");
        if (overlay) overlay.classList.remove("active");
    });
});

// =========================================
//  CARGAR SECCIONES (Sólo Cliente)
// =========================================
function cargarSeccion(seccion) {
    const contenedor = document.getElementById("contenido-principal");
    if (!contenedor) return;

    switch (seccion) {
        case "dashboard":
            const historial = JSON.parse(localStorage.getItem("solicitudesCliente")) || [];

            const total = historial.length;
            const pendientes = historial.filter(s => s.estado === "Pendiente").length;
            const ultima = historial[historial.length - 1];

            contenedor.innerHTML = `
                <div class="card card-center">
                    <h2>Resumen General</h2>

                    <div style="display:grid; grid-template-columns: repeat(auto-fit,minmax(180px,1fr)); gap:20px; margin-top:20px;">

                        <div class="card" style="border-left-color:#204B5E;">
                            <h3>Total de solicitudes</h3>
                            <p style="font-size:28px; color:#204B5E; font-weight:bold;">${total}</p>
                        </div>

                        <div class="card" style="border-left-color:#BAAB6A;">
                            <h3>En proceso</h3>
                            <p style="font-size:28px; color:#BAAB6A; font-weight:bold;">${pendientes}</p>
                        </div>

                        <div class="card" style="border-left-color:#426B65;">
                            <h3>Última solicitud</h3>
                            ${
                            ultima 
                            ? `<p><strong>${ultima.tipo}</strong></p>
                                <small>${ultima.fecha}</small>`
                            : `<p>No hay registros aún</p>`
                            }
                        </div>
                    </div>

                    <br><hr><br>

                    <h2>Accesos Rápidos</h2>

                    <div style="display:grid; grid-template-columns: repeat(auto-fit,minmax(200px,1fr)); gap:20px; margin-top:20px;">
                        <button onclick="cargarSeccion('solicitudes')" class="btn" style="width:100%;">Solicitar Servicio</button>
                        <button onclick="cargarSeccion('historial')" class="btn" style="width:100%;">Ver Historial</button>
                        <button onclick="cargarSeccion('perfil')" class="btn" style="width:100%;">Mi Perfil</button>
                    </div>
                </div>
            `;
            break;

        case "perfil":
            contenedor.innerHTML = `
                <div class="card card-center">
                    <h2>Mi Perfil</h2>
                    <p><strong>Nombre:</strong> ${clienteData?.nombre || "N/D"}</p>
                    <p><strong>Correo:</strong> ${clienteData?.correo || "N/D"}</p>
                    <p><strong>Teléfono:</strong> ${clienteData?.telefono || "N/D"}</p>
                </div>
            `;
            break;

        case "solicitudes":
            contenedor.innerHTML = `
                <div class="card card-center">
                    <h2>Solicitar un Servicio</h2>

                    <form id="form-solicitud">
                        <label>Tipo de servicio:
                            <select id="tipo-servicio">
                                <option value="remolque">Remolque</option>
                                <option value="grua">Grúa Planchón</option>
                                <option value="moto">Grúa Motocicletas</option>
                            </select>
                        </label>

                        <label>Ubicación:
                            <input type="text" id="ubicacion" required>
                        </label>

                        <label>Destino:
                            <input type="text" id="destino" required>
                        </label>

                        <button class="btn" type="submit">Enviar Solicitud</button>
                    </form>
                </div>
            `;

            document.getElementById("form-solicitud")
                    .addEventListener("submit", enviarSolicitud);

            break;

        case "historial":
            cargarHistorial();
            break;

        default:
            contenedor.innerHTML = `<p>Sección no encontrada</p>`;
    }
}

// =========================================
//  ENVIAR SOLICITUD
// =========================================
function enviarSolicitud(e) {
    e.preventDefault();

    const tipo = document.getElementById("tipo-servicio").value;
    const ubicacion = document.getElementById("ubicacion").value;
    const destino = document.getElementById("destino").value;

    if (!ubicacion || !destino) {
        alert("Debe completar todos los campos.");
        return;
    }

    const nuevaSolicitud = {
        id: Date.now(),
        tipo,
        ubicacion,
        destino,
        fecha: new Date().toLocaleString(),
        estado: "Pendiente",
    };

    let historial = JSON.parse(localStorage.getItem("solicitudesCliente")) || [];
    historial.push(nuevaSolicitud);

    localStorage.setItem("solicitudesCliente", JSON.stringify(historial));

    alert("Solicitud enviada con éxito.");
    cargarSeccion("historial");
}

// =========================================
//  HISTORIAL
// =========================================
function cargarHistorial() {
    const contenedor = document.getElementById("contenido-principal");
    if (!contenedor) return;

    const historial = JSON.parse(localStorage.getItem("solicitudesCliente")) || [];

    let html = `
        <div class="card card-center">
            <h2>Historial de Solicitudes</h2>
    `;

    if (historial.length === 0) {
        html += `<p>No existen solicitudes registradas.</p></div>`;
    } else {
        html += `<ul class="lista-historial">`;

        historial.forEach(item => {
            html += `
                <li class="item-historial card-small">
                    <strong>${item.tipo}</strong><br>
                    <small>${item.fecha}</small>
                    <p><strong>Ubicación:</strong> ${item.ubicacion}</p>
                    <p><strong>Destino:</strong> ${item.destino}</p>
                    <span class="estado">${item.estado}</span>
                </li>
            `;
        });

        html += `</ul></div>`;
    }

    contenedor.innerHTML = html;
}

// =========================================
//  DASHBOARD INICIAL (solo aplica al cliente)
// =========================================
window.addEventListener("DOMContentLoaded", () => {
    const cont = document.getElementById("contenido-principal");
    if (cont) cargarSeccion("dashboard");
}); 
*/