<?php
/**
 * Simple SMTP Mailer Handler
 */

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

header("Content-Type: application/json; charset=UTF-8");

require_once 'db.php';
require_once 'mail_config.php';

$json = file_get_contents('php://input');
$data = json_decode($json);

if (!$data || !isset($data->to) || !isset($data->subject) || !isset($data->message)) {
    echo json_encode(["success" => false, "message" => "Invalid request data."]);
    exit;
}

$to = $data->to;
$subject = $data->subject;
$message = $data->message;
$inquiry_id = isset($data->inquiry_id) ? (int)$data->inquiry_id : 0;

/**
 * For true SMTP, we recommend using PHPMailer.
 * Here we'll use a placeholder that calls PHPMailer if it exists,
 * or falls back to PHP's mail() function for local testing.
 */

// Basic headers for HTML email
$headers = "MIME-Version: 1.0" . "\r\n";
$headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
$headers .= 'From: ' . SMTP_FROM_NAME . ' <' . SMTP_FROM . '>' . "\r\n";

$html_message = "
<html>
<head>
    <title>$subject</title>
</head>
<body style='font-family: sans-serif; line-height: 1.6; color: #333;'>
    <div style='max-width: 600px; margin: 0 auto; border: 1px solid #eee; padding: 20px; border-radius: 10px;'>
        <h2 style='color: #040464;'>MBBS Admission Expert</h2>
        <div style='padding: 20px; background: #f9f9f9; border-radius: 8px;'>
            " . nl2br($message) . "
        </div>
        <p style='font-size: 12px; color: #999; margin-top: 20px;'>
            This is an automated reply from MBBS Admission Expert Portal.
        </p>
    </div>
</body>
</html>
";

// PHPMailer SMTP Sending
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'vendor/autoload.php';

$mail = new PHPMailer(true);

try {
    // Server settings
    $mail->isSMTP();
    $mail->Host       = SMTP_HOST;
    $mail->SMTPAuth   = true;
    $mail->Username   = SMTP_USER;
    $mail->Password   = SMTP_PASS;
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = SMTP_PORT;

    // Recipients
    $mail->setFrom(SMTP_FROM, SMTP_FROM_NAME);
    $mail->addAddress($to);

    // Content
    $mail->isHTML(true);
    $mail->Subject = $subject;
    $mail->Body    = $html_message;

    $mail->send();
    $success = true;
} catch (Exception $e) {
    $success = false;
    $error_msg = "Mail could not be sent. Mailer Error: {$mail->ErrorInfo}";
}

if ($success) {
    echo json_encode([
        "success" => true, 
        "message" => "Reply sent successfully!"
    ]);
} else {
    echo json_encode([
        "success" => false, 
        "message" => isset($error_msg) ? $error_msg : "Failed to send email. Ensure your SMTP settings are correct."
    ]);
}
?>
