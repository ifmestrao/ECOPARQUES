<?php
// php/auth.php - VERSIÓN MEJORADA

require_once 'config.php';

session_start();

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Manejar preflight requests
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit(0);
}

$action = $_POST['action'] ?? $_GET['action'] ?? '';

switch ($action) {
    case 'login':
        handleLogin();
        break;
    case 'register':
        handleRegister();
        break;
    case 'logout':
        handleLogout();
        break;
    case 'check':
        checkAuthStatus();
        break;
    default:
        jsonResponse(false, 'Acción no válida');
}

function handleLogin() {
    $input = json_decode(file_get_contents('php://input'), true);
    
    $email = sanitizeInput($input['email'] ?? '');
    $password = $input['password'] ?? '';
    
    if (empty($email) || empty($password)) {
        jsonResponse(false, 'Email y contraseña son requeridos');
    }
    
    try {
        $pdo = getDBConnection();
        $stmt = $pdo->prepare("SELECT * FROM usuarios WHERE email = ? AND activo = 1");
        $stmt->execute([$email]);
        $user = $stmt->fetch();
        
        if ($user) {
            // En un entorno real, usar password_verify()
            // if (password_verify($password, $user['password'])) {
            if ($password === $user['password']) { // Solo para desarrollo
                $_SESSION['user_id'] = $user['id'];
                $_SESSION['user_name'] = $user['nombre'];
                $_SESSION['user_email'] = $user['email'];
                
                jsonResponse(true, 'Login exitoso', [
                    'user' => [
                        'id' => $user['id'],
                        'name' => $user['nombre'],
                        'email' => $user['email']
                    ]
                ]);
            } else {
                jsonResponse(false, 'Credenciales incorrectas');
            }
        } else {
            jsonResponse(false, 'Usuario no encontrado');
        }
    } catch (PDOException $e) {
        jsonResponse(false, 'Error del servidor: ' . $e->getMessage());
    }
}

function handleRegister() {
    $input = json_decode(file_get_contents('php://input'), true);
    
    $name = sanitizeInput($input['name'] ?? '');
    $email = sanitizeInput($input['email'] ?? '');
    $password = $input['password'] ?? '';
    $confirmPassword = $input['confirmPassword'] ?? '';
    
    if (empty($name) || empty($email) || empty($password)) {
        jsonResponse(false, 'Todos los campos son requeridos');
    }
    
    if ($password !== $confirmPassword) {
        jsonResponse(false, 'Las contraseñas no coinciden');
    }
    
    if (strlen($password) < 6) {
        jsonResponse(false, 'La contraseña debe tener al menos 6 caracteres');
    }
    
    try {
        $pdo = getDBConnection();
        
        // Verificar si el email ya existe
        $stmt = $pdo->prepare("SELECT id FROM usuarios WHERE email = ?");
        $stmt->execute([$email]);
        
        if ($stmt->fetch()) {
            jsonResponse(false, 'El email ya está registrado');
        }
        
        // Crear usuario
        // $hashedPassword = password_hash($password, PASSWORD_DEFAULT);
        $hashedPassword = $password; // Solo para desarrollo
        
        $stmt = $pdo->prepare("INSERT INTO usuarios (nombre, email, password) VALUES (?, ?, ?)");
        $stmt->execute([$name, $email, $hashedPassword]);
        
        $userId = $pdo->lastInsertId();
        
        // Iniciar sesión automáticamente
        $_SESSION['user_id'] = $userId;
        $_SESSION['user_name'] = $name;
        $_SESSION['user_email'] = $email;
        
        jsonResponse(true, 'Usuario registrado exitosamente', [
            'user' => [
                'id' => $userId,
                'name' => $name,
                'email' => $email
            ]
        ]);
        
    } catch (PDOException $e) {
        jsonResponse(false, 'Error del servidor: ' . $e->getMessage());
    }
}

function handleLogout() {
    session_destroy();
    jsonResponse(true, 'Sesión cerrada correctamente');
}

function checkAuthStatus() {
    if (isset($_SESSION['user_id'])) {
        jsonResponse(true, 'Usuario autenticado', [
            'user' => [
                'id' => $_SESSION['user_id'],
                'name' => $_SESSION['user_name'],
                'email' => $_SESSION['user_email']
            ]
        ]);
    } else {
        jsonResponse(false, 'No autenticado');
    }
}
?>