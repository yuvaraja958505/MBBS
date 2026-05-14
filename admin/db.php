<?php
/**
 * Database Configuration and Connection
 * 
 * This file handles the connection to the MySQL database.
 * It uses MySQLi with error handling for a secure and robust connection.
 */

// Database Credentials
if (strpos($_SERVER['HTTP_HOST'] ?? '', 'localhost') !== false || ($_SERVER['SERVER_ADDR'] ?? '') === '127.0.0.1' || ($_SERVER['SERVER_ADDR'] ?? '') === '::1') {
    // Local XAMPP settings
    $host = "localhost";
    $username = "root";
    $password = "";
    $database = "mbbs";
} else {
    // Live Hostinger settings (example - these should be updated by the user if they change)
    // Most hosting environments use 'localhost' for the DB host
    $host = "localhost";
    $username = "u531065604_mbbs"; // Common Hostinger username format
    $password = "MBBS@Expert2026"; // User should set this or use env
    $database = "u531065604_mbbs";
    
    // Note: If Hostinger provides specific credentials, update them here.
}

// Create Connection
$conn = new mysqli($host, $username, $password, $database);

if ($conn->connect_error) {
    die(json_encode(["success" => false, "message" => "Database connection failed: " . $conn->connect_error]));
}

// Set Charset to UTF-8
if (!$conn->set_charset("utf8mb4")) {
    // If utf8mb4 fails, fallback to utf8
    $conn->set_charset("utf8");
}

/**
 * Function to sanitize user input
 * 
 * @param mysqli $conn The database connection
 * @param string $data The input data to sanitize
 * @return string The sanitized data
 */
function sanitize_input($conn, $data) {
    if (!$data) return "";
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data);
    return $conn->real_escape_string($data);
}

// Optional: Define constants for global use
define('DB_HOST', $host);
define('DB_USER', $username);
define('DB_PASS', $password);
define('DB_NAME', $database);
?>
