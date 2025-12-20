// src/js/utils/http.js

const API_BASE_URL = "http://localhost:3000/api/v1";

export async function http(endpoint, method = "GET", body = null) {
  const token = localStorage.getItem("token") || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZF91c3VhcmlvIjoxLCJ1c2VybmFtZSI6ImFkbWluX2RlbW8iLCJyb2wiOiJBRE1JTiIsImlhdCI6MTc2NjIzOTg5NywiZXhwIjoxNzY2MjQ3MDk3fQ.nqSOcaGX8srNUBKQoLS14njikDgE_n7fT8IHg6yeL0";

  const options = {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, options);

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error("Respuesta inválida del servidor");
  }

  if (!response.ok) {
    throw new Error(data?.message || "Error en la solicitud");
  }

  return data;
}