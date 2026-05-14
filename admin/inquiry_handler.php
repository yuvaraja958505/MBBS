<?php
/**
 * Inquiry Management Handler
 */

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, DELETE, PUT, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

header("Content-Type: application/json; charset=UTF-8");

require_once 'db.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        // Fetch all inquiries for admin panel
        $sql = "SELECT * FROM inquiries ORDER BY created_at DESC";
        $result = $conn->query($sql);
        $inquiries = [];
        
        if ($result) {
            while ($row = $result->fetch_assoc()) {
                $inquiries[] = $row;
            }
        }
        
        echo json_encode([
            "success" => true,
            "data" => $inquiries
        ]);
        break;

    case 'POST':
        // Add new inquiry or delete inquiry (fallback for servers blocking DELETE)
        $json = file_get_contents('php://input');
        $data = json_decode($json);

        if (!$data) {
            echo json_encode(["success" => false, "message" => "Invalid input data."]);
            exit;
        }

        // Check for delete action
        if (isset($data->action) && $data->action === 'delete' && isset($data->id)) {
            $id = (int)$data->id;
            $sql = "DELETE FROM inquiries WHERE id = ?";
            $stmt = $conn->prepare($sql);
            $stmt->bind_param("i", $id);
            if ($stmt->execute()) {
                echo json_encode(["success" => true, "message" => "Inquiry deleted successfully."]);
            } else {
                echo json_encode(["success" => false, "message" => "Error deleting inquiry: " . $stmt->error]);
            }
            $stmt->close();
            exit;
        }

        // Standard Add Inquiry Logic
        if (!isset($data->name) || !isset($data->phone) || !isset($data->email) || !isset($data->course)) {
            echo json_encode(["success" => false, "message" => "Invalid input data. Please fill all fields."]);
            exit;
        }

        $name = sanitize_input($conn, $data->name);
        $phone = sanitize_input($conn, $data->phone);
        $email = sanitize_input($conn, $data->email);
        $course = sanitize_input($conn, $data->course);

        $sql = "INSERT INTO inquiries (name, phone, email, course) VALUES (?, ?, ?, ?)";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param("ssss", $name, $phone, $email, $course);

        if ($stmt->execute()) {
            echo json_encode(["success" => true, "message" => "Thank you! Your inquiry has been submitted."]);
        } else {
            echo json_encode(["success" => false, "message" => "Error submitting inquiry: " . $stmt->error]);
        }
        $stmt->close();
        break;

    case 'PUT':
        // Update inquiry status (for admin)
        $json = file_get_contents('php://input');
        $data = json_decode($json);

        if (!$data || !isset($data->id) || !isset($data->status)) {
            echo json_encode(["success" => false, "message" => "Invalid input data."]);
            exit;
        }

        $id = (int)$data->id;
        $status = sanitize_input($conn, $data->status);

        $sql = "UPDATE inquiries SET status = ? WHERE id = ?";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param("si", $status, $id);

        if ($stmt->execute()) {
            echo json_encode(["success" => true, "message" => "Inquiry status updated."]);
        } else {
            echo json_encode(["success" => false, "message" => "Error updating status."]);
        }
        $stmt->close();
        break;

    case 'DELETE':
        // Delete inquiry
        $id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
        if ($id > 0) {
            $sql = "DELETE FROM inquiries WHERE id = ?";
            $stmt = $conn->prepare($sql);
            $stmt->bind_param("i", $id);
            if ($stmt->execute()) {
                echo json_encode(["success" => true, "message" => "Inquiry deleted successfully."]);
            } else {
                echo json_encode(["success" => false, "message" => "Error deleting inquiry."]);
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
