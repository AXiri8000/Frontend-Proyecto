const baseUrl = "/api/v1/mantenimientos";

export const MantenimientosService = {
  listar: async (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    const res = await fetch(`${baseUrl}${qs ? "?" + qs : ""}`, { headers: { "Accept": "application/json" }});
    if (!res.ok) throw await res.json();
    return res.json();
  },

  obtener: async (id) => {
    const res = await fetch(`${baseUrl}/${id}`);
    if (!res.ok) throw await res.json();
    return res.json();
  },

  crear: async (payload) => {
    const res = await fetch(`${baseUrl}`, {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw await res.json();
    return res.json();
  },

  actualizar: async (id, payload) => {
    const res = await fetch(`${baseUrl}/${id}`, {
      method: "PUT",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw await res.json();
    return res.json();
  },

  iniciar: async (id, data) => {
    const res = await fetch(`${baseUrl}/${id}/iniciar`, {
      method: "PATCH",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(data)
    });
    if (!res.ok) throw await res.json();
    return res.json();
  },

  cerrar: async (id, data) => {
    const res = await fetch(`${baseUrl}/${id}/cerrar`, {
      method: "PATCH",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(data)
    });
    if (!res.ok) throw await res.json();
    return res.json();
  },

  // TIPOS
  listarTipos: async (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    const res = await fetch(`/api/mantenimientos/tipos${qs ? "?" + qs : ""}`);
    if (!res.ok) throw await res.json();
    return res.json();
  },

  crearTipo: async (payload) => {
    const res = await fetch(`/api/mantenimientos/tipos`, {
      method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify(payload)
    });
    if (!res.ok) throw await res.json();
    return res.json();
  },

  actualizarTipo: async (id, payload) => {
    const res = await fetch(`/api/mantenimientos/tipos/${id}`, {
      method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify(payload)
    });
    if (!res.ok) throw await res.json();
    return res.json();
  },

  eliminarTipo: async (id) => {
    const res = await fetch(`/api/mantenimientos/tipos/${id}`, { method: "DELETE" });
    if (!res.ok) throw await res.json();
    return res.json();
  },

  // INVENTARIO (para poblar selects)
  listarInventario: async (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    const res = await fetch(`/api/inventario${qs ? "?" + qs : ""}`);
    if (!res.ok) throw await res.json();
    return res.json();
  },

  listarVehiculos: async () => {
    // Asumo ruta para camiones
    const res = await fetch(`/api/camiones`);
    if (!res.ok) throw await res.json();
    return res.json();
  }
};