export const MantenimientosUI = {
  obtenerFiltros: () => {
    return {
      vehiculo: document.getElementById("f_vehiculo")?.value || "",
      tipo: document.getElementById("f_tipo_mantenimiento")?.value || "",
      estado: document.getElementById("f_estado")?.value || ""
    };
  },

  mostrarMantenimientos: (lista) => {
    const tbody = document.querySelector("#tblMantenimientos tbody");
    tbody.innerHTML = "";
    (lista || []).forEach(item => {
      const insumos = (item.insumos || item.insumos_utilizados || []).length || 0;
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${item.id_mantenimiento ?? item.id ?? ""}</td>
        <td>${item.placa ?? item.id_camion ?? ""}</td>
        <td>${item.tipo_nombre ?? item.tipo ?? ""}</td>
        <td>${insumos > 0 ? `<span>${insumos}</span>` : "-"}</td>
        <td>${item.fecha_realizado ? new Date(item.fecha_realizado).toLocaleString() : ""}</td>
        <td>${item.kilometraje_realizado ?? "-"}</td>
        <td>${item.estado ?? "-"}</td>
        <td>
          <button class="btn btn-small btn-editar" data-id="${item.id_mantenimiento ?? item.id}">✏️</button>
          <button class="btn btn-small btn-iniciar" data-id="${item.id_mantenimiento ?? item.id}">▶</button>
          <button class="btn btn-small btn-cerrar" data-id="${item.id_mantenimiento ?? item.id}">✔️</button>
        </td>`;
      tbody.appendChild(tr);
    });
  },

  limpiarFormNuevo: () => {
    document.getElementById("formNuevoMantenimiento").reset();
    document.querySelector("#tblInsumosSeleccionados tbody").innerHTML = "";
  },

  obtenerFormularioNuevo: () => {
    const insumos = [];
    document.querySelectorAll("#tblInsumosSeleccionados tbody tr").forEach(r => {
      const id = r.dataset.id;
      const cantidad = Number(r.querySelector(".td-cantidad").textContent);
      insumos.push({ id_inventario: Number(id), cantidad });
    });

    return {
      id_camion: document.getElementById("n_id_vehiculo").value || null,
      id_tipo_mantenimiento: Number(document.getElementById("n_id_tipo_mantenimiento").value) || null,
      fecha_realizado: document.getElementById("n_fecha_realizado").value || null,
      kilometraje_realizado: Number(document.getElementById("n_km_realizado").value) || null,
      proveedor: document.getElementById("n_proveedor").value || null,
      factura_proveedor: document.getElementById("n_factura_proveedor").value || null,
      proximo_mantenimiento: document.getElementById("n_proximo_mantenimiento").value || null,
      proximo_km: document.getElementById("n_proximo_km").value ? Number(document.getElementById("n_proximo_km").value) : null,
      descripcion: document.getElementById("n_descripcion").value || null,
      observaciones: document.getElementById("n_observaciones").value || null,
      insumos
    };
  },

  llenarFormEditar: (item) => {
    document.getElementById("e_id_mantenimiento").value = item.id_mantenimiento ?? item.id;
    document.getElementById("e_id_tipo_mantenimiento").value = item.id_tipo_mantenimiento ?? "";
    document.getElementById("e_descripcion").value = item.descripcion ?? "";
    document.getElementById("e_observaciones").value = item.observaciones ?? "";
  },

  obtenerFormularioEditar: () => {
    return {
      id: Number(document.getElementById("e_id_mantenimiento").value),
      data: {
        id_tipo_mantenimiento: Number(document.getElementById("e_id_tipo_mantenimiento").value) || null,
        descripcion: document.getElementById("e_descripcion").value || null,
        observaciones: document.getElementById("e_observaciones").value || null
      }
    };
  },

  // Cerrar form
  obtenerFormularioCerrar: () => ({
    kilometraje_final: Number(document.getElementById("close_km_final").value),
    costo_total: Number(document.getElementById("close_costo_total").value),
    observaciones: document.getElementById("close_observaciones").value || null,
    id_usuario: Number(document.getElementById("close_id_mantenimiento")?.dataset.user ?? 1)
  })
};