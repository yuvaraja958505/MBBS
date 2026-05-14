<?php
/**
 * Gallery Management Handler (CRUD)
 */

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

header("Content-Type: application/json; charset=UTF-8");

require_once 'db.php';

// Create Gallery Table if it doesn't exist
$table_sql = "CREATE TABLE IF NOT EXISTS gallery (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    image_url TEXT NOT NULL,
    category VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)";
$conn->query($table_sql);

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        // Fetch all gallery items
        $sql = "SELECT * FROM gallery ORDER BY created_at DESC";
        $result = $conn->query($sql);
        $items = [];
        
        if ($result) {
            while ($row = $result->fetch_assoc()) {
                $items[] = $row;
            }
        }
        
        echo json_encode([
            "success" => true,
            "data" => $items
        ]);
        break;

    case 'POST':
        // Add or Update gallery item
        $json = file_get_contents('php://input');
        $data = json_decode($json);

        if (!$data || !isset($data->image_url)) {
            echo json_encode(["success" => false, "message" => "Invalid input data."]);
            exit;
        }

        $title = sanitize_input($conn, $data->title ?? 'Untitled');
        $image_url = sanitize_input($conn, $data->image_url);
        $category = sanitize_input($conn, $data->category ?? 'General');

        if (isset($data->id) && !empty($data->id)) {
            // Update
            $id = (int)$data->id;
            $sql = "UPDATE gallery SET title=?, image_url=?, category=? WHERE id=?";
            $stmt = $conn->prepare($sql);
            $stmt->bind_param("sssi", $title, $image_url, $category, $id);
        } else {
            // Add
            $sql = "INSERT INTO gallery (title, image_url, category) VALUES (?, ?, ?)";
            $stmt = $conn->prepare($sql);
            $stmt->bind_param("sss", $title, $image_url, $category);
        }

        if ($stmt->execute()) {
            echo json_encode(["success" => true, "message" => "Gallery item saved successfully."]);
        } else {
            echo json_encode(["success" => false, "message" => "Error saving gallery item: " . $stmt->error]);
        }
        $stmt->close();
        break;

    case 'DELETE':
        // Delete gallery item
        $id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
        if ($id > 0) {
            $sql = "DELETE FROM gallery WHERE id = ?";
            $stmt = $conn->prepare($sql);
            $stmt->bind_param("i", $id);
            if ($stmt->execute()) {
                echo json_encode(["success" => true, "message" => "Gallery item deleted successfully."]);
            } else {
                echo json_encode(["success" => false, "message" => "Error deleting gallery item."]);
            }
            $stmt->close();
        } else {
            echo json_encode(["success" => false, "message" => "Invalid ID."]);
        }
        break;

    default:
        echo json_encode(["success" => false, "message" => "Method not allowed."]);
        break;
}

$conn->close();
?>
