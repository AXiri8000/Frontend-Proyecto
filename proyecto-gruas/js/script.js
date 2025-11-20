// ========================================
// FUNCIONES DE NAVEGACIÓN
// ========================================

function showLogin() {
    document.getElementById('login-screen').classList.remove('hidden');
    document.getElementById('register-screen').classList.remove('active');
    document.getElementById('recover-screen').classList.add('hidden');
}

function showRegister() {
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('register-screen').classList.add('active');
    document.getElementById('recover-screen').classList.add('hidden');
}

function showRecover() {
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('register-screen').classList.remove('active');
    document.getElementById('recover-screen').classList.remove('hidden');
}

// ========================================
// FUNCIONES DE AUTENTICACIÓN
// ========================================

function login() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Validar campos vacíos
    if (!username || !password) {
        alert('Por favor ingrese usuario y contraseña');
        return;
    }

    // Ocultar todas las pantallas
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('register-screen').classList.remove('active');
    
    // Mostrar dashboard según el usuario
    if (username.toLowerCase() === 'admin' && password === '123') {
        document.getElementById('admin-dashboard').classList.add('active');
        showAdminView('welcome');
    } else if (username.toLowerCase() === 'chofer') {
        document.getElementById('chofer-dashboard').classList.add('active');
    } else if (username.toLowerCase() === 'despachador') {
        document.getElementById('despachador-dashboard').classList.add('active');
    } else if (username.toLowerCase() === 'cliente') {
        document.getElementById('cliente-dashboard').classList.add('active');
    } else {
        alert('Usuario o contraseña incorrectos');
        showLogin();
    }
}

function logout() {
    // Ocultar todos los dashboards
    document.getElementById('admin-dashboard').classList.remove('active');
    document.getElementById('chofer-dashboard').classList.remove('active');
    document.getElementById('despachador-dashboard').classList.remove('active');
    document.getElementById('cliente-dashboard').classList.remove('active');
    
    // Limpiar campos
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
    
    // Mostrar login
    showLogin();
}

// ========================================
// FUNCIONES DE VISTAS - ADMIN
// ========================================

function showAdminView(view) {
    // Ocultar todas las vistas
    document.getElementById('admin-welcome').style.display = 'none';
    document.getElementById('admin-register-tow').style.display = 'none';
    
    // Mostrar vista seleccionada
    if (view === 'welcome') {
        document.getElementById('admin-welcome').style.display = 'block';
    } else if (view === 'register-tow') {
        document.getElementById('admin-register-tow').style.display = 'block';
    }
}

function registerTow() {
    // Aquí puedes agregar validación de formulario
    alert('Grúa registrada exitosamente');
    showAdminView('welcome');
}

// ========================================
// FUNCIONES DE VISTAS - CHOFER
// ========================================

function showChoferView(view) {
    console.log('Vista chofer:', view);
    // Implementar navegación de vistas del chofer
}

// ========================================
// FUNCIONES DE VISTAS - DESPACHADOR
// ========================================

function showDespachadorView(view) {
    console.log('Vista despachador:', view);
    // Implementar navegación de vistas del despachador
}

// ========================================
// FUNCIONES DE VISTAS - CLIENTE
// ========================================

function showClienteView(view) {
    console.log('Vista cliente:', view);
    // Implementar navegación de vistas del cliente
}

// ========================================
// FUNCIONES DE UTILIDAD
// ========================================

// Prevenir envío de formulario con Enter
document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                const loginBtn = document.querySelector('.login-form .btn');
                if (loginBtn && !document.getElementById('login-screen').classList.contains('hidden')) {
                    login();
                }
            }
        });
    });
});