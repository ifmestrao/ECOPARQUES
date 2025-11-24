// js/auth.js - VERSIÓN COMPLETA

document.addEventListener('DOMContentLoaded', function() {
    initializeAuth();
});

function initializeAuth() {
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');
    
    // Verificar si el usuario ya está logueado
    checkExistingAuth();
    
    // Abrir modales
    if (loginBtn) {
        loginBtn.addEventListener('click', () => openModal(loginModal));
    }
    if (registerBtn) {
        registerBtn.addEventListener('click', () => openModal(registerModal));
    }
    
    // Cerrar modales
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            this.closest('.modal').style.display = 'none';
        });
    });
    
    // Cerrar modal al hacer clic fuera
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });
    
    // Manejo de formularios
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
}

function checkExistingAuth() {
    const user = JSON.parse(localStorage.getItem('ecoparques_user'));
    if (user && user.isLoggedIn) {
        updateAuthUI(true, user);
    }
}

function openModal(modal) {
    if (modal) {
        modal.style.display = 'block';
    }
}

function handleLogin(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');
    
    // Validación básica
    if (!email || !password) {
        showNotification('Por favor, completa todos los campos', 'error');
        return;
    }
    
    // Mostrar loading
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Iniciando...';
    submitBtn.disabled = true;
    
    // Simular autenticación (reemplazar con llamada real a PHP)
    simulateLogin(email, password)
        .then(response => {
            if (response.success) {
                // Guardar en localStorage
                const userData = {
                    ...response.user,
                    isLoggedIn: true,
                    loginTime: new Date().toISOString()
                };
                localStorage.setItem('ecoparques_user', JSON.stringify(userData));
                
                showNotification('¡Inicio de sesión exitoso!', 'success');
                document.getElementById('loginModal').style.display = 'none';
                updateAuthUI(true, response.user);
                e.target.reset();
            } else {
                showNotification(response.message, 'error');
            }
        })
        .catch(error => {
            showNotification('Error de conexión', 'error');
        })
        .finally(() => {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        });
}

function handleRegister(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');
    
    // Validaciones
    if (!name || !email || !password || !confirmPassword) {
        showNotification('Por favor, completa todos los campos', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Las contraseñas no coinciden', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('La contraseña debe tener al menos 6 caracteres', 'error');
        return;
    }
    
    // Mostrar loading
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Registrando...';
    submitBtn.disabled = true;
    
    // Simular registro
    simulateRegister(name, email, password)
        .then(response => {
            if (response.success) {
                showNotification('¡Registro exitoso! Por favor, inicia sesión.', 'success');
                document.getElementById('registerModal').style.display = 'none';
                e.target.reset();
                // Cambiar al modal de login
                setTimeout(() => {
                    document.getElementById('loginModal').style.display = 'block';
                }, 1000);
            } else {
                showNotification(response.message, 'error');
            }
        })
        .catch(error => {
            showNotification('Error de conexión', 'error');
        })
        .finally(() => {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        });
}

function simulateLogin(email, password) {
    return new Promise((resolve) => {
        setTimeout(() => {
            // Simulación de base de datos
            const users = JSON.parse(localStorage.getItem('ecoparques_users') || '[]');
            const user = users.find(u => u.email === email && u.password === password);
            
            if (user) {
                resolve({
                    success: true,
                    user: {
                        id: user.id,
                        name: user.name,
                        email: user.email
                    }
                });
            } else {
                resolve({
                    success: false,
                    message: 'Credenciales incorrectas'
                });
            }
        }, 1500);
    });
}

function simulateRegister(name, email, password) {
    return new Promise((resolve) => {
        setTimeout(() => {
            // Simulación de base de datos en localStorage
            const users = JSON.parse(localStorage.getItem('ecoparques_users') || '[]');
            
            // Verificar si el email ya existe
            if (users.find(u => u.email === email)) {
                resolve({
                    success: false,
                    message: 'El email ya está registrado'
                });
                return;
            }
            
            // Crear nuevo usuario
            const newUser = {
                id: Date.now(),
                name: name,
                email: email,
                password: password, // En producción, esto debería estar hasheado
                registrationDate: new Date().toISOString()
            };
            
            users.push(newUser);
            localStorage.setItem('ecoparques_users', JSON.stringify(users));
            
            resolve({
                success: true,
                message: 'Usuario registrado exitosamente'
            });
        }, 1500);
    });
}

function updateAuthUI(isLoggedIn, user = null) {
    const authButtons = document.querySelector('.auth-buttons');
    if (!authButtons) return;
    
    if (isLoggedIn && user) {
        authButtons.innerHTML = `
            <div class="user-menu">
                <span class="user-greeting">Hola, ${user.name}</span>
                <div class="user-dropdown">
                    <button class="btn btn-outline" id="userBtn">
                        <i class="fas fa-user"></i>
                    </button>
                    <div class="dropdown-content">
                        <a href="#" class="dropdown-item">
                            <i class="fas fa-user-circle"></i> Mi Perfil
                        </a>
                        <a href="#" class="dropdown-item">
                            <i class="fas fa-heart"></i> Mis Proyectos
                        </a>
                        <a href="#" class="dropdown-item">
                            <i class="fas fa-trophy"></i> Mis Logros
                        </a>
                        <div class="dropdown-divider"></div>
                        <a href="#" class="dropdown-item" id="logoutBtn">
                            <i class="fas fa-sign-out-alt"></i> Cerrar Sesión
                        </a>
                    </div>
                </div>
            </div>
        `;
        
        // Configurar dropdown
        const userBtn = document.getElementById('userBtn');
        const dropdown = userBtn.nextElementSibling;
        
        userBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            dropdown.classList.toggle('show');
        });
        
        // Cerrar dropdown al hacer clic fuera
        document.addEventListener('click', function() {
            dropdown.classList.remove('show');
        });
        
        // Logout
        document.getElementById('logoutBtn').addEventListener('click', handleLogout);
        
    } else {
        authButtons.innerHTML = `
            <button class="btn btn-outline" id="loginBtn">Iniciar Sesión</button>
            <button class="btn btn-primary" id="registerBtn">Registrarse</button>
        `;
        
        // Re-asignar event listeners
        initializeAuth();
    }
}

function handleLogout(e) {
    e.preventDefault();
    
    // Limpiar localStorage
    localStorage.removeItem('ecoparques_user');
    
    // Actualizar UI
    updateAuthUI(false);
    
    showNotification('Sesión cerrada correctamente', 'success');
}

function showNotification(message, type = 'info') {
    // Crear notificación
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;
    
    // Estilos de notificación
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : '#2196f3'};
        color: white;
        border-radius: 4px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 10px;
        max-width: 400px;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Cerrar notificación
    notification.querySelector('.notification-close').addEventListener('click', function() {
        notification.remove();
    });
    
    // Auto-remover después de 5 segundos
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

// Agregar estilos CSS para las notificaciones
const notificationStyles = `
@keyframes slideIn {
    from {
        transform: translateX(100%);
        opacity: 0;
    }
    to {
        transform: translateX(0);
        opacity: 1;
    }
}

.user-menu {
    display: flex;
    align-items: center;
    gap: 10px;
}

.user-greeting {
    font-size: 0.9rem;
}

.user-dropdown {
    position: relative;
    display: inline-block;
}

.dropdown-content {
    display: none;
    position: absolute;
    right: 0;
    top: 100%;
    background-color: white;
    min-width: 200px;
    box-shadow: 0 8px 16px rgba(0,0,0,0.1);
    border-radius: 4px;
    z-index: 1000;
    margin-top: 5px;
}

.dropdown-content.show {
    display: block;
}

.dropdown-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 16px;
    text-decoration: none;
    color: #333;
    border-bottom: 1px solid #f0f0f0;
    transition: background-color 0.3s;
}

.dropdown-item:hover {
    background-color: #f5f5f5;
}

.dropdown-item:last-child {
    border-bottom: none;
}

.dropdown-divider {
    height: 1px;
    background-color: #f0f0f0;
    margin: 5px 0;
}
`;

// Inyectar estilos
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);