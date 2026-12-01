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
require_once 'mail_config.php';
require 'vendor/autoload.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;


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
            // Send Email Notification to Admin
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
                $mail->setFrom(SMTP_FROM, $name);
                $mail->addReplyTo($email, $name);
                $mail->addAddress(SMTP_USER); // Sending to the admin email

                // Content
                $mail->isHTML(true);
                $mail->Subject = "New Customer Inquiry: $name";
                
                $mail_body = "
                <div style='font-family: sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 10px; max-width: 600px;'>
                    <h2 style='color: #040464;'>New Inquiry Received</h2>
                    <p>You have received a new inquiry from the website.</p>
                    <hr style='border: 0; border-top: 1px solid #eee; margin: 20px 0;'>
                    <table style='width: 100%; border-collapse: collapse;'>
                        <tr>
                            <td style='padding: 8px 0; font-weight: bold; width: 120px;'>Name:</td>
                            <td style='padding: 8px 0;'>$name</td>
                        </tr>
                        <tr>
                            <td style='padding: 8px 0; font-weight: bold;'>Phone:</td>
                            <td style='padding: 8px 0;'>$phone</td>
                        </tr>
                        <tr>
                            <td style='padding: 8px 0; font-weight: bold;'>Email:</td>
                            <td style='padding: 8px 0;'>$email</td>
                        </tr>
                        <tr>
                            <td style='padding: 8px 0; font-weight: bold;'>Interest:</td>
                            <td style='padding: 8px 0;'>$course</td>
                        </tr>
                    </table>
                    <p style='margin-top: 30px; font-size: 12px; color: #999;'>
                        Sent from MBBS Admission Expert Portal
                    </p>
                </div>";
                
                $mail->Body = $mail_body;
                $mail->send();

                // 2. Send Thank You Email to Customer
                $customerMail = new PHPMailer(true);
                try {
                    $customerMail->isSMTP();
                    $customerMail->Host       = SMTP_HOST;
                    $customerMail->SMTPAuth   = true;
                    $customerMail->Username   = SMTP_USER;
                    $customerMail->Password   = SMTP_PASS;
                    $customerMail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
                    $customerMail->Port       = SMTP_PORT;

                    $customerMail->setFrom(SMTP_FROM, SMTP_FROM_NAME);
                    $customerMail->addAddress($email, $name);

                    $customerMail->isHTML(true);
                    $customerMail->Subject = "Thank you for your inquiry - MBBS Admission Expert";
                    
                    $customer_body = "
                    <div style='font-family: sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 10px; max-width: 600px;'>
                        <h2 style='color: #040464;'>Hello $name,</h2>
                        <p>Thank you for reaching out to <strong>MBBS Admission Expert</strong>.</p>
                        <p>We have received your inquiry regarding <strong>$course</strong>. One of our senior counselors will contact you within the next 24 hours to provide free guidance and answer your questions.</p>
                        <div style='background: #f9f9f9; padding: 15px; border-radius: 8px; margin: 20px 0;'>
                            <p style='margin: 0;'><strong>Need immediate help?</strong></p>
                            <p style='margin: 5px 0;'>Call us at: +91 9655020304</p>
                        </div>
                        <p>Best Regards,<br>Team MBBS Admission Expert</p>
                        <hr style='border: 0; border-top: 1px solid #eee; margin: 20px 0;'>
                        <p style='font-size: 11px; color: #999;'>
                            This is an automated confirmation of your inquiry submission.
                        </p>
                    </div>";
                    
                    $customerMail->Body = $customer_body;
                    $customerMail->send();
                } catch (Exception $e) {
                    // Fail silently for customer email
                }

            } catch (Exception $e) {
                // We don't want to fail the whole request if email fails, 
                // but we could log it or handle it.
            }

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
