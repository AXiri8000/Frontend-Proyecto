const base = "/api/v1/mantenimientos/tipos";
export const TiposMantenimientoService = {
  listar: async (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    const res = await fetch(`${base}${qs ? "?" + qs : ""}`);
    if (!res.ok) throw await res.json();
    return res.json();
  },
  crear: async (payload) => {
    const res = await fetch(base, { method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify(payload) });
    if (!res.ok) throw await res.json();
    return res.json();
  },
  actualizar: async (id, payload) => {
    const res = await fetch(`${base}/${id}`, { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify(payload) });
    if (!res.ok) throw await res.json();
    return res.json();
  },
  eliminar: async (id) => {
    const res = await fetch(`${base}/${id}`, { method: "DELETE" });
    if (!res.ok) throw await res.json();
    return res.json();
  }
};