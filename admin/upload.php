<?php
/**
 * File Upload Handler
 */

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

header("Content-Type: application/json; charset=UTF-8");

$target_dir = "uploads/";
if (!file_exists($target_dir)) {
    mkdir($target_dir, 0777, true);
}

if (!isset($_FILES["image"])) {
    echo json_encode(["success" => false, "message" => "No file uploaded."]);
    exit;
}

$file = $_FILES["image"];
$target_file = $target_dir . time() . "_" . basename($file["name"]);
$imageFileType = strtolower(pathinfo($target_file, PATHINFO_EXTENSION));

// Check if image file is a actual image or fake image
if ($imageFileType != "pdf") {
    $check = getimagesize($file["tmp_name"]);
    if($check === false) {
        echo json_encode(["success" => false, "message" => "File is not an image."]);
        exit;
    }
}

// Check file size (limit to 50MB for large brochures)
if ($file["size"] > 50000000) {
    echo json_encode(["success" => false, "message" => "File is too large (max 50MB)."]);
    exit;
}

// Allow certain file formats
if($imageFileType != "jpg" && $imageFileType != "png" && $imageFileType != "jpeg" && $imageFileType != "gif" && $imageFileType != "webp" && $imageFileType != "pdf" ) {
    echo json_encode(["success" => false, "message" => "Sorry, only JPG, JPEG, PNG, GIF, WEBP & PDF files are allowed."]);
    exit;
}

if (move_uploaded_file($file["tmp_name"], $target_file)) {
    // Return the URL to the uploaded file
    // Dynamically detect the protocol, host and path
    $protocol = isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on' ? "https" : "http";
    $host = $_SERVER['HTTP_HOST'];
    $currentDir = rtrim(dirname($_SERVER['PHP_SELF']), '/\\');
    $baseUrl = $protocol . "://" . $host . $currentDir . "/";
    
    echo json_encode([
        "success" => true, 
        "message" => "File uploaded successfully.",
        "url" => $baseUrl . $target_file
    ]);
} else {
    echo json_encode(["success" => false, "message" => "Sorry, there was an error uploading your file."]);
}
?>
