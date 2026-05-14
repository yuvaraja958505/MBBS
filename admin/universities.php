<?php
/**
 * University Management Handler (CRUD)
 */

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

header("Content-Type: application/json; charset=UTF-8");

require_once 'db.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        // Fetch all universities
        $sql = "SELECT * FROM universities ORDER BY name ASC";
        $result = $conn->query($sql);
        $universities = [];
        
        if ($result) {
            while ($row = $result->fetch_assoc()) {
                $universities[] = $row;
            }
        }
        
        echo json_encode([
            "success" => true,
            "data" => $universities
        ]);
        break;

    case 'POST':
        // Add, Update or Delete university (fallback for servers blocking DELETE)
        $json = file_get_contents('php://input');
        $data = json_decode($json);

        if (!$data) {
            echo json_encode(["success" => false, "message" => "Invalid input data."]);
            exit;
        }

        // Check for delete action
        if (isset($data->action) && $data->action === 'delete' && isset($data->id)) {
            $id = (int)$data->id;
            $sql = "DELETE FROM universities WHERE id = ?";
            $stmt = $conn->prepare($sql);
            $stmt->bind_param("i", $id);
            if ($stmt->execute()) {
                echo json_encode(["success" => true, "message" => "University deleted successfully."]);
            } else {
                echo json_encode(["success" => false, "message" => "Error deleting university: " . $stmt->error]);
            }
            $stmt->close();
            exit;
        }

        if (!isset($data->name) || !isset($data->country)) {
            echo json_encode(["success" => false, "message" => "Invalid input data."]);
            exit;
        }

        $name = sanitize_input($conn, $data->name);
        $slug = sanitize_input($conn, $data->slug ?? '');
        $description = sanitize_input($conn, $data->description ?? '');
        $country = sanitize_input($conn, $data->country);
        $duration = sanitize_input($conn, $data->duration ?? '');
        $fee = sanitize_input($conn, $data->fee ?? '');
        $ranking = sanitize_input($conn, $data->ranking ?? '');
        $students = sanitize_input($conn, $data->students ?? '');
        $image_url = sanitize_input($conn, $data->image_url ?? '');
        $pdf_url = sanitize_input($conn, $data->pdf_url ?? '');
        $is_nmc_approved = isset($data->is_nmc_approved) ? (int)$data->is_nmc_approved : 1;

        if (isset($data->id) && !empty($data->id)) {
            // Update
            $id = (int)$data->id;
            $sql = "UPDATE universities SET name=?, slug=?, description=?, country=?, duration=?, fee=?, ranking=?, students=?, image_url=?, pdf_url=?, is_nmc_approved=? WHERE id=?";
            $stmt = $conn->prepare($sql);
            $stmt->bind_param("ssssssssssii", $name, $slug, $description, $country, $duration, $fee, $ranking, $students, $image_url, $pdf_url, $is_nmc_approved, $id);
        } else {
            // Add
            $sql = "INSERT INTO universities (name, slug, description, country, duration, fee, ranking, students, image_url, pdf_url, is_nmc_approved) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
            $stmt = $conn->prepare($sql);
            $stmt->bind_param("ssssssssssi", $name, $slug, $description, $country, $duration, $fee, $ranking, $students, $image_url, $pdf_url, $is_nmc_approved);
        }

        if ($stmt->execute()) {
            echo json_encode(["success" => true, "message" => "University saved successfully."]);
        } else {
            echo json_encode(["success" => false, "message" => "Error saving university: " . $stmt->error]);
        }
        $stmt->close();
        break;

    case 'DELETE':
        // Delete university
        $id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
        if ($id > 0) {
            $sql = "DELETE FROM universities WHERE id = ?";
            $stmt = $conn->prepare($sql);
            $stmt->bind_param("i", $id);
            if ($stmt->execute()) {
                echo json_encode(["success" => true, "message" => "University deleted successfully."]);
            } else {
                echo json_encode(["success" => false, "message" => "Error deleting university."]);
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
