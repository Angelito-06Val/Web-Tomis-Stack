document.addEventListener("DOMContentLoaded", () => {
  const bienvenida = document.getElementById("bienvenida");
  const logoutBtn = document.getElementById("logoutBtn");

  // ✅ Leer usuario activo desde localStorage (clave corregida)
  const usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));

  // Si no hay usuario activo, volver al login
  if (!usuarioActivo) {
    window.location.href = "index.html";
    return;
  }

  // ✅ Mostrar el nombre completo del usuario
  bienvenida.textContent = `¡Bienvenido, ${usuarioActivo.nombre}! ⚽`;

  // ✅ Botón "Salir" limpia la sesión correctamente
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("usuarioActivo");
    window.location.href = "index.html";
  });
});
