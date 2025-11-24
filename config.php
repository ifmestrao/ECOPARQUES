<?php
// Configuración de la base de datos
define('DB_HOST', 'localhost');
define('DB_NAME', 'ecoparques');
define('DB_USER', 'root');
define('DB_PASS', '12345');

// Configuración de la aplicación
define('APP_NAME', 'EcoParques');
define('APP_VERSION', '1.0');
define('UPLOAD_DIR', 'uploads/');

// Conexión a la base de datos
function getDBConnection() {
    try {
        $pdo = new PDO(
            "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8",
            DB_USER,
            DB_PASS,
            [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
            ]
        );
        return $pdo;
    } catch (PDOException $e) {
        die("Error de conexión: " . $e->getMessage());
    }
}

// Función para sanear datos de entrada
function sanitizeInput($data) {
    return htmlspecialchars(strip_tags(trim($data)));
}

// Función para generar respuesta JSON
function jsonResponse($success, $message = '', $data = []) {
    header('Content-Type: application/json');
    echo json_encode([
        'success' => $success,
        'message' => $message,
        'data' => $data
    ]);
    exit;
}
?>