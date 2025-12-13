import { AuthService } from "./auth.service.js";

const form = document.getElementById("loginForm");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    try {
      const res = await AuthService.login({ username, password });

      const { token, refreshToken, user } = res.data;

      // Guardar sesión
      localStorage.setItem("token", token);
      localStorage.setItem("refreshToken", refreshToken);
      localStorage.setItem("userId", user.id_usuario);
      localStorage.setItem("rol", user.rol.nombre_rol);

      redirigirPorRol(user.rol.nombre_rol);
    } catch (err) {
      alert(err.message);
    }
  });
}

function redirigirPorRol(rol) {
  switch (rol) {
    case "Administrador":
      window.location.href = "../admin/dashboard.html";
      break;
    case "Técnico":
      window.location.href = "../tecnico/dashboard.html";
      break;
    case "Cliente":
      window.location.href = "../cliente/dashboard.html";
      break;
    default:
      alert("Rol no reconocido");
  }
}