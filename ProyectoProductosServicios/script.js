// script.js
// Lógica completa con validación, registro, login y toasts visuales centrados

document.addEventListener('DOMContentLoaded', () => {
  const loginView = document.getElementById('loginView');
  const registerView = document.getElementById('registerView');
  const showRegisterBtn = document.getElementById('showRegister');
  const backToLoginBtn = document.getElementById('backToLogin');

  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');

  // === FUNCIÓN PARA MOSTRAR VISTAS ===
  function showView(target) {
    if (target === 'register') {
      loginView.classList.remove('active');
      setTimeout(() => {
        loginView.hidden = true;
        registerView.hidden = false;
        registerView.classList.add('active');
      }, 220);
    } else {
      registerView.classList.remove('active');
      setTimeout(() => {
        registerView.hidden = true;
        loginView.hidden = false;
        loginView.classList.add('active');
      }, 220);
    }
  }

  // === FUNCIÓN PARA MOSTRAR TOAST FLOTANTE ===
  function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);

    // Activar animación
    void toast.offsetWidth;
    toast.classList.add('show');

    // Remover después de 3 segundos
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 3000);
  }

  // === EVENTOS DE CAMBIO DE VISTA ===
  showRegisterBtn.addEventListener('click', () => showView('register'));
  backToLoginBtn.addEventListener('click', () => showView('login'));

  // === REGISTRO DE USUARIO ===
registerForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const nombre = registerForm.querySelector('[name="nombre"]').value.trim();
  const apellidos = registerForm.querySelector('[name="apellidos"]').value.trim();
  const dni = registerForm.querySelector('[name="dni"]').value.trim();
  const telefono = registerForm.querySelector('[name="telefono"]').value.trim();
  const email = registerForm.querySelector('[name="email"]').value.trim();
  const password = registerForm.querySelector('[name="password"]').value.trim();
  const fechaNacimiento = registerForm.querySelector('[name="fechaNacimiento"]').value.trim();

  // Validar campos vacíos
  if (!nombre || !apellidos || !dni || !telefono || !email || !password || !fechaNacimiento) {
    showToast('Por favor, completa todos los campos.', 'error');
    return;
  }

  // Validar formato de fecha (dd/mm/yyyy)
  const fechaRegex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
  const match = fechaNacimiento.match(fechaRegex);
  if (!match) {
    showToast('Formato de fecha inválido. Usa dd/mm/yyyy.', 'error');
    return;
  }

  const dia = parseInt(match[1]);
  const mes = parseInt(match[2]) - 1;
  const anio = parseInt(match[3]);
  const fechaNac = new Date(anio, mes, dia);
  const hoy = new Date();

  // Calcular edad
  let edad = hoy.getFullYear() - fechaNac.getFullYear();
  const mesDiff = hoy.getMonth() - fechaNac.getMonth();
  if (mesDiff < 0 || (mesDiff === 0 && hoy.getDate() < fechaNac.getDate())) {
    edad--;
  }

  if (edad < 18) {
    showToast('Debes ser mayor de edad para registrarte.', 'error');
    return;
  }

  // Obtener usuarios guardados
  const users = JSON.parse(localStorage.getItem('usuarios') || '[]');
  const existingUser = users.find((u) => u.email === email);

  if (existingUser) {
    showToast('Ya existe una cuenta registrada con este correo.', 'error');
    return;
  }

  // Registrar nuevo usuario con todos los datos
  const newUser = { nombre, apellidos, dni, telefono, email, password, fechaNacimiento };
  users.push(newUser);
  localStorage.setItem('usuarios', JSON.stringify(users));

  showToast(`Cuenta registrada para ${nombre}. Ahora puedes iniciar sesión.`, 'success');

  // Regresar al login
  setTimeout(() => {
    showView('login');
    registerForm.reset();
  }, 1500);
});

  // === LOGIN DE USUARIO ===
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = loginForm.querySelector('[name="email"]').value.trim();
    const password = loginForm.querySelector('[name="password"]').value.trim();

    // Validaciones iniciales
    if (!email && !password) {
      showToast('Ingrese su cuenta para empezar.', 'error');
      return;
    }
    if (!email) {
      showToast('Por favor, ingrese su correo electrónico.', 'error');
      return;
    }
    if (!password) {
      showToast('Por favor, ingrese su contraseña.', 'error');
      return;
    }

    // Buscar usuario
    const users = JSON.parse(localStorage.getItem('usuarios') || '[]');
    const user = users.find((u) => u.email === email);

    if (!user) {
      showToast('La cuenta ingresada no existe.', 'error');
      return;
    }

    if (user.password !== password) {
      showToast('La contraseña es incorrecta.', 'error');
      return;
    }

    // Inicio exitoso
    showToast(`Inicio de sesión exitoso. ¡Bienvenido, ${user.nombre}!`, 'success');
    // Guardar usuario activo y redirigir
    localStorage.setItem('usuarioActivo', JSON.stringify(user));
    setTimeout(() => {
       window.location.href = 'inicio.html';
    }, 1200);
  });
  

  // === ENLACE DE RECUPERACIÓN (simulado) ===
  const forgotLink = document.getElementById('forgotLink');
  forgotLink.addEventListener('click', (e) => {
    e.preventDefault();
    showToast('Funcionalidad de recuperación simulada.', 'info');
  });

  // Estado inicial
  loginView.hidden = false;
  registerView.hidden = true;
  loginView.classList.add('active');
});
