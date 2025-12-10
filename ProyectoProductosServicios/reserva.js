document.addEventListener("DOMContentLoaded", () => {
  const cancha = document.getElementById("cancha");
  const fecha = document.getElementById("fecha");
  const hora = document.getElementById("hora");
  const duracion = document.getElementById("duracion");
  const btnReservar = document.getElementById("btnReservar");
  const estado = document.getElementById("estado");

  // Evitar fechas pasadas
  const hoy = new Date().toISOString().split("T")[0];
  fecha.min = hoy;

  // Mostrar disponibilidad al cambiar campos
  [cancha, fecha, hora, duracion].forEach(el => {
    el.addEventListener("change", verificarDisponibilidad);
  });

  // Función principal para verificar si está disponible
  function verificarDisponibilidad() {
    const canchaVal = cancha.value;
    const fechaVal = fecha.value;
    const horaVal = hora.value;
    const duracionVal = duracion.value;

    if (!canchaVal || !fechaVal || !horaVal || !duracionVal) {
      estado.classList.add("oculto");
      return;
    }

    const reservas = JSON.parse(localStorage.getItem("reservas")) || [];
    const horaInicio = parseInt(horaVal.split(":")[0]);
    const horaFin = horaInicio + parseInt(duracionVal);

    // Comprobar si hay conflicto
    const conflicto = reservas.some(r => {
      if (r.cancha === canchaVal && r.fecha === fechaVal) {
        const inicioExistente = parseInt(r.horaInicio.split(":")[0]);
        const finExistente = inicioExistente + parseInt(r.duracion);
        return (
          (horaInicio >= inicioExistente && horaInicio < finExistente) ||
          (horaFin > inicioExistente && horaFin <= finExistente)
        );
      }
      return false;
    });

    if (conflicto) {
      estado.innerHTML = "❌ <strong>No disponible</strong><br><span>Seleccione otro horario.</span>";
      estado.classList.remove("oculto");
      estado.style.backgroundColor = "#ff555530";
    } else {
      estado.innerHTML = "✅ <strong>Disponible</strong><br><span>¿Desea continuar con la reserva?</span>";
      estado.classList.remove("oculto");
      estado.style.backgroundColor = "#55ff5530";
    }
  }

  // Botón de reserva
  btnReservar.addEventListener("click", () => {
    const canchaVal = cancha.value;
    const fechaVal = fecha.value;
    const horaVal = hora.value;
    const duracionVal = duracion.value;

    if (!canchaVal || !fechaVal || !horaVal || !duracionVal) {
      mostrarToast("⚠️ Complete todos los campos antes de reservar.", "error");
      return;
    }

    const reservas = JSON.parse(localStorage.getItem("reservas")) || [];
    const horaInicio = parseInt(horaVal.split(":")[0]);
    const horaFin = horaInicio + parseInt(duracionVal);

    const conflicto = reservas.some(r => {
      if (r.cancha === canchaVal && r.fecha === fechaVal) {
        const inicioExistente = parseInt(r.horaInicio.split(":")[0]);
        const finExistente = inicioExistente + parseInt(r.duracion);
        return (
          (horaInicio >= inicioExistente && horaInicio < finExistente) ||
          (horaFin > inicioExistente && horaFin <= finExistente)
        );
      }
      return false;
    });

    if (conflicto) {
      mostrarToast("❌ Ese horario ya está reservado.", "error");
      return;
    }

    const nuevaReserva = {
      cancha: canchaVal,
      fecha: fechaVal,
      horaInicio: horaVal,
      duracion: duracionVal,
      creada: new Date().toLocaleString()
    };

    reservas.push(nuevaReserva);
    localStorage.setItem("reservas", JSON.stringify(reservas));

    mostrarToast("✅ Reserva completada con éxito.", "exito");

    estado.innerHTML = "✅ <strong>Reservada</strong><br><span>¡Gracias por usar el sistema!</span>";
    estado.style.backgroundColor = "#55ff5530";
  });

  // Toast dinámico (mensajes flotantes)
  function mostrarToast(mensaje, tipo) {
    const toast = document.createElement("div");
    toast.className = `toast ${tipo}`;
    toast.textContent = mensaje;
    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add("mostrar"), 100);
    setTimeout(() => toast.classList.remove("mostrar"), 3000);
    setTimeout(() => toast.remove(), 3500);
  }
});

// ---- Estilos de toast (insertados por JS para no depender del CSS principal)
const estiloToast = document.createElement("style");
estiloToast.textContent = `
.toast {
  position: fixed;
  bottom: -50px;
  left: 50%;
  transform: translateX(-50%);
  background-color: #222;
  color: white;
  padding: 10px 20px;
  border-radius: 10px;
  opacity: 0;
  transition: all 0.5s ease;
  z-index: 9999;
  font-weight: bold;
}
.toast.mostrar {
  bottom: 30px;
  opacity: 1;
}
.toast.exito {
  background-color: #22bb33;
}
.toast.error {
  background-color: #cc3333;
}`;
document.head.appendChild(estiloToast);
