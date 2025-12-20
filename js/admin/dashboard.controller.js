// src/js/admin/dashboard.controller.js

async function fetchData(endpoint, params = "") {
  const token = localStorage.getItem("accessToken");

  const res = await fetch(`http://localhost:3000/api/v1/dashboard/${endpoint}${params}`, {
    headers: {
      "Authorization": `Bearer ${token}`
    }
  });

  if (!res.ok) throw new Error(`Error en ${endpoint}: ${res.status}`);
  const data = await res.json();
  return data.data;
}

// =========================
// RESUMEN DE FLOTA
// =========================
async function cargarResumenFlota() {
  try {
    const data = await fetchData("resumen-flota");
    document.getElementById("totalCamiones").textContent = data.total_camiones;
    document.getElementById("serviciosActivos").textContent = data.servicios_activos;
    document.getElementById("alertasActivas").textContent = data.alertas_activas;
    document.getElementById("inventarioBajo").textContent = data.inventario_bajo;
  } catch (err) {
    console.error(err);
  }
}

// =========================
// INGRESOS MENSUALES
// =========================
async function cargarIngresosMensuales() {
  try {
    const año = document.getElementById("f_anio").value || new Date().getFullYear();
    const data = await fetchData("ingresos-mensuales", `?año=${año}`);

    const tbody = document.getElementById("tblIngresosMensuales");
    tbody.innerHTML = "";
    data.forEach(row => {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td>${row.mes}</td><td>${row.total_ingresos}</td>`;
      tbody.appendChild(tr);
    });
  } catch (err) {
    console.error(err);
  }
}

// =========================
// INGRESOS POR CLIENTE
// =========================
async function cargarIngresosPorCliente() {
  try {
    const año = document.getElementById("f_anio").value || new Date().getFullYear();
    const data = await fetchData("ingresos-por-cliente", `?año=${año}`);

    const tbody = document.getElementById("tblIngresosCliente");
    tbody.innerHTML = "";
    data.forEach(row => {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td>${row.cliente}</td><td>${row.total_ingresos}</td>`;
      tbody.appendChild(tr);
    });
  } catch (err) {
    console.error(err);
  }
}

// =========================
// CONSUMO DE COMBUSTIBLE
// =========================
async function cargarConsumoCombustible() {
  try {
    const mes = document.getElementById("f_mes").value || new Date().getMonth() + 1;
    const año = document.getElementById("f_anio").value || new Date().getFullYear();
    const data = await fetchData("consumo-combustible", `?mes=${mes}&año=${año}`);

    const tbody = document.getElementById("tblConsumoCombustible");
    tbody.innerHTML = "";
    data.forEach(row => {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td>${row.id_camion}</td><td>${row.placa}</td><td>${row.total_litros}</td>`;
      tbody.appendChild(tr);
    });
  } catch (err) {
    console.error(err);
  }
}

// =========================
// USO DE FLOTA
// =========================
async function cargarUsoFlota() {
  try {
    const mes = document.getElementById("f_mes").value || new Date().getMonth() + 1;
    const año = document.getElementById("f_anio").value || new Date().getFullYear();
    const data = await fetchData("uso-flota", `?mes=${mes}&año=${año}`);

    const tbody = document.getElementById("tblUsoFlota");
    tbody.innerHTML = "";
    data.forEach(row => {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td>${row.id_camion}</td><td>${row.placa}</td><td>${row.total_servicios}</td>`;
      tbody.appendChild(tr);
    });
  } catch (err) {
    console.error(err);
  }
}

// =========================
// SERVICIOS RECIENTES
// =========================
async function cargarServiciosRecientes() {
  try {
    const data = await fetchData("servicios-recientes", "?limit=5");

    const tbody = document.getElementById("tblServiciosRecientes");
    tbody.innerHTML = "";
    data.forEach(row => {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td>${row.id_servicio}</td><td>${row.fecha}</td><td>${row.cliente}</td><td>${row.placa}</td>`;
      tbody.appendChild(tr);
    });
  } catch (err) {
    console.error(err);
  }
}

// =========================
// ALERTAS RECIENTES
// =========================
async function cargarAlertasRecientes() {
  try {
    const data = await fetchData("alertas-recientes", "?limit=5");

    const tbody = document.getElementById("tblAlertasRecientes");
    tbody.innerHTML = "";
    data.forEach(row => {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td>${row.id_alerta}</td><td>${row.tipo}</td><td>${row.descripcion}</td><td>${row.fecha}</td>`;
      tbody.appendChild(tr);
    });
  } catch (err) {
    console.error(err);
  }
}

// =========================
// CARGAR TODO EL DASHBOARD
// =========================
export async function cargarDashboard() {
  await cargarResumenFlota();
  await cargarIngresosMensuales();
  await cargarIngresosPorCliente();
  await cargarConsumoCombustible();
  await cargarUsoFlota();
  await cargarServiciosRecientes();
  await cargarAlertasRecientes();
}

// Ejecutar al cargar la página
document.addEventListener("DOMContentLoaded", cargarDashboard);