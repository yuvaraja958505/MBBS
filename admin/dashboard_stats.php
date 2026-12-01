<?php
require_once 'db.php';

header('Content-Type: application/json');

try {
    // 1. Get Inquiry stats
    $inquiry_count = $conn->query("SELECT COUNT(*) as count FROM inquiries")->fetch_assoc()['count'];
    $pending_count = $conn->query("SELECT COUNT(*) as count FROM inquiries WHERE status = 'pending'")->fetch_assoc()['count'];
    $contacted_count = $conn->query("SELECT COUNT(*) as count FROM inquiries WHERE status = 'contacted'")->fetch_assoc()['count'];
    
    // 2. Get University stats
    $uni_count = $conn->query("SELECT COUNT(*) as count FROM universities")->fetch_assoc()['count'];
    
    // 3. Get Gallery stats
    $gallery_count = $conn->query("SELECT COUNT(*) as count FROM gallery")->fetch_assoc()['count'];
    
    // 4. Get Recent Inquiries
    $recent_inquiries = [];
    $result = $conn->query("SELECT name, course, status, created_at FROM inquiries ORDER BY created_at DESC LIMIT 5");
    while($row = $result->fetch_assoc()) {
        $recent_inquiries[] = $row;
    }

    echo json_encode([
        "success" => true,
        "stats" => [
            "total_inquiries" => (int)$inquiry_count,
            "pending_inquiries" => (int)$pending_count,
            "contacted_inquiries" => (int)$contacted_count,
            "total_universities" => (int)$uni_count,
            "total_gallery" => (int)$gallery_count
        ],
        "recent_inquiries" => $recent_inquiries,
        "db_info" => [
            "database" => DB_NAME,
            "host" => DB_HOST,
            "user" => DB_USER
        ]
    ]);

} catch (Exception $e) {
    echo json_encode([
        "success" => false,
        "message" => "Failed to fetch stats: " . $e->getMessage()
    ]);
}
?>
