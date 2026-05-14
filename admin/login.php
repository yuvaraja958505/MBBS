<?php
/**
 * Admin Login Handler
 * 
 * This script processes the login request from the frontend.
 * It verifies the username and password against the 'admins' table.
 */

// Enable CORS for development (Vite usually runs on port 8080)
// Enable error reporting for debugging
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

header("Content-Type: application/json; charset=UTF-8");

require_once 'db.php';

// Get JSON input
$json = file_get_contents('php://input');
$data = json_decode($json);

if (!$data || !isset($data->username) || !isset($data->password)) {
    echo json_encode([
        "success" => false,
        "message" => "Invalid input data."
    ]);
    exit;
}

$username = sanitize_input($conn, $data->username);
$password = $data->password; // Don't sanitize password before verification

// Fetch user from database
$sql = "SELECT id, username, password FROM admins WHERE username = ?";
$stmt = $conn->prepare($sql);
if (!$stmt) {
    echo json_encode(["success" => false, "message" => "SQL Prepare failed: " . $conn->error]);
    exit;
}
$stmt->bind_param("s", $username);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 1) {
    $user = $result->fetch_assoc();
    
    // Verify password
    if (password_verify($password, $user['password'])) {
        echo json_encode([
            "success" => true,
            "message" => "Login successful",
            "user" => ["id" => $user['id'], "username" => $user['username']]
        ]);
    } else {
        // Debugging: return password mismatch (remove in production)
        echo json_encode([
            "success" => false,
            "message" => "Password mismatch. Please check your password."
        ]);
    }
} else {
    // Debugging: return user not found (remove in production)
    echo json_encode([
        "success" => false,
        "message" => "User '" . $username . "' not found in database."
    ]);
}

$stmt->close();
$conn->close();
?>
