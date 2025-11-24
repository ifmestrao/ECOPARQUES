<?php
require_once 'config.php';

session_start();

// Verificar autenticación
function checkAuth() {
    if (!isset($_SESSION['user_id'])) {
        jsonResponse(false, 'Debes iniciar sesión para realizar esta acción');
    }
}

$action = $_GET['action'] ?? '';

switch ($action) {
    case 'upload':
        checkAuth();
        handleIdeaUpload();
        break;
    case 'get_ideas':
        getCommunityIdeas();
        break;
    case 'like':
        checkAuth();
        handleLike();
        break;
    default:
        jsonResponse(false, 'Acción no válida');
}

function handleIdeaUpload() {
    $title = sanitizeInput($_POST['title'] ?? '');
    $description = sanitizeInput($_POST['description'] ?? '');
    
    if (empty($title) || empty($description)) {
        jsonResponse(false, 'Título y descripción son requeridos');
    }
    
    // Manejar upload de imagen
    $imagePath = '';
    if (isset($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
        $allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
        $fileType = $_FILES['image']['type'];
        
        if (!in_array($fileType, $allowedTypes)) {
            jsonResponse(false, 'Solo se permiten imágenes JPEG, PNG y GIF');
        }
        
        $uploadDir = UPLOAD_DIR;
        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0755, true);
        }
        
        $fileName = uniqid() . '_' . $_FILES['image']['name'];
        $imagePath = $uploadDir . $fileName;
        
        if (!move_uploaded_file($_FILES['image']['tmp_name'], $imagePath)) {
            jsonResponse(false, 'Error al subir la imagen');
        }
    }
    
    try {
        $pdo = getDBConnection();
        $stmt = $pdo->prepare("
            INSERT INTO ideas (usuario_id, titulo, descripcion, imagen_path, fecha_creacion) 
            VALUES (?, ?, ?, ?, NOW())
        ");
        $stmt->execute([
            $_SESSION['user_id'],
            $title,
            $description,
            $imagePath
        ]);
        
        $ideaId = $pdo->lastInsertId();
        
        jsonResponse(true, 'Idea publicada exitosamente', [
            'idea_id' => $ideaId
        ]);
        
    } catch (PDOException $e) {
        jsonResponse(false, 'Error del servidor: ' . $e->getMessage());
    }
}

function getCommunityIdeas() {
    try {
        $pdo = getDBConnection();
        $stmt = $pdo->prepare("
            SELECT i.*, u.nombre as usuario_nombre, 
                   (SELECT COUNT(*) FROM likes WHERE idea_id = i.id) as likes_count
            FROM ideas i 
            JOIN usuarios u ON i.usuario_id = u.id 
            ORDER BY i.fecha_creacion DESC 
            LIMIT 20
        ");
        $stmt->execute();
        $ideas = $stmt->fetchAll();
        
        jsonResponse(true, '', $ideas);
        
    } catch (PDOException $e) {
        jsonResponse(false, 'Error del servidor: ' . $e->getMessage());
    }
}

function handleLike() {
    $ideaId = $_POST['idea_id'] ?? 0;
    
    if (!$ideaId) {
        jsonResponse(false, 'ID de idea no válido');
    }
    
    try {
        $pdo = getDBConnection();
        
        // Verificar si ya dio like
        $stmt = $pdo->prepare("
            SELECT id FROM likes 
            WHERE usuario_id = ? AND idea_id = ?
        ");
        $stmt->execute([$_SESSION['user_id'], $ideaId]);
        
        if ($stmt->fetch()) {
            // Quitar like
            $stmt = $pdo->prepare("
                DELETE FROM likes 
                WHERE usuario_id = ? AND idea_id = ?
            ");
            $stmt->execute([$_SESSION['user_id'], $ideaId]);
            $action = 'unliked';
        } else {
            // Dar like
            $stmt = $pdo->prepare("
                INSERT INTO likes (usuario_id, idea_id) 
                VALUES (?, ?)
            ");
            $stmt->execute([$_SESSION['user_id'], $ideaId]);
            $action = 'liked';
        }
        
        // Obtener nuevo conteo de likes
        $stmt = $pdo->prepare("
            SELECT COUNT(*) as likes_count 
            FROM likes 
            WHERE idea_id = ?
        ");
        $stmt->execute([$ideaId]);
        $likesCount = $stmt->fetch()['likes_count'];
        
        jsonResponse(true, '', [
            'action' => $action,
            'likes_count' => $likesCount
        ]);
        
    } catch (PDOException $e) {
        jsonResponse(false, 'Error del servidor: ' . $e->getMessage());
    }
}
?>