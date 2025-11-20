<?php
// Backend functionality for portfolio website
// Email handling and database storage

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Database configuration
class Database {
    private $host = 'localhost';
    private $db_name = 'portfolio_db';
    private $username = 'root';
    private $password = '';
    private $conn;

    public function connect() {
        $this->conn = null;

        try {
            $this->conn = new PDO(
                'mysql:host=' . $this->host . ';dbname=' . $this->db_name,
                $this->username,
                $this->password
            );
            $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        } catch(PDOException $e) {
            echo json_encode(['error' => 'Database connection failed: ' . $e->getMessage()]);
            exit();
        }

        return $this->conn;
    }
}

// Email configuration
class EmailSender {
    private $to_email = 'moinulislamx@gmail.com';
    private $subject_prefix = '[Portfolio Website]';

    public function sendEmail($data) {
        $subject = $this->subject_prefix . ' ' . $data['subject'];
        $message = $this->formatEmailBody($data);
        $headers = $this->getHeaders($data);

        return mail($this->to_email, $subject, $message, $headers);
    }

    private function formatEmailBody($data) {
        $body = "New contact form submission from your portfolio website:\n\n";
        $body .= "Name: " . $data['name'] . "\n";
        $body .= "Email: " . $data['email'] . "\n";
        if (isset($data['phone'])) {
            $body .= "Phone: " . $data['phone'] . "\n";
        }
        if (isset($data['company'])) {
            $body .= "Company: " . $data['company'] . "\n";
        }
        $body .= "\nMessage:\n" . $data['message'] . "\n\n";
        $body .= "---\n";
        $body .= "Timestamp: " . date('Y-m-d H:i:s') . "\n";
        $body .= "IP Address: " . $_SERVER['REMOTE_ADDR'] . "\n";
        
        return $body;
    }

    private function getHeaders($data) {
        $headers = "From: " . $data['email'] . "\r\n";
        $headers .= "Reply-To: " . $data['email'] . "\r\n";
        $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
        
        return $headers;
    }
}

// Contact form handler
class ContactHandler {
    private $db;
    private $emailSender;

    public function __construct() {
        $this->db = new Database();
        $this->emailSender = new EmailSender();
    }

    public function handleContact() {
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            echo json_encode(['error' => 'Method not allowed']);
            exit();
        }

        // Get and validate data
        $data = $this->getContactData();
        if (!$this->validateData($data)) {
            echo json_encode(['error' => 'Please fill in all required fields']);
            exit();
        }

        // Save to database
        if ($this->saveToDatabase($data)) {
            // Send email
            $emailSent = $this->emailSender->sendEmail($data);
            
            echo json_encode([
                'success' => true,
                'message' => 'Your message has been sent successfully!',
                'email_sent' => $emailSent
            ]);
        } else {
            echo json_encode(['error' => 'Failed to save your message. Please try again.']);
        }
    }

    private function getContactData() {
        $data = [
            'name' => isset($_POST['name']) ? trim($_POST['name']) : '',
            'email' => isset($_POST['email']) ? trim($_POST['email']) : '',
            'phone' => isset($_POST['phone']) ? trim($_POST['phone']) : '',
            'company' => isset($_POST['company']) ? trim($_POST['company']) : '',
            'subject' => isset($_POST['subject']) ? trim($_POST['subject']) : 'Contact Form',
            'message' => isset($_POST['message']) ? trim($_POST['message']) : '',
            'ip_address' => $_SERVER['REMOTE_ADDR'],
            'timestamp' => date('Y-m-d H:i:s')
        ];

        return $data;
    }

    private function validateData($data) {
        return !empty($data['name']) && !empty($data['email']) && !empty($data['message']);
    }

    private function saveToDatabase($data) {
        try {
            $conn = $this->db->connect();
            
            $query = "INSERT INTO contacts (name, email, phone, company, subject, message, ip_address, created_at) 
                      VALUES (:name, :email, :phone, :company, :subject, :message, :ip_address, :timestamp)";
            
            $stmt = $conn->prepare($query);
            $stmt->execute($data);
            
            return true;
        } catch(PDOException $e) {
            error_log('Database error: ' . $e->getMessage());
            return false;
        }
    }
}

// Service request handler for Rabeya Electric Shop
class ServiceRequestHandler {
    private $db;
    private $emailSender;

    public function __construct() {
        $this->db = new Database();
        $this->emailSender = new EmailSender();
    }

    public function handleServiceRequest() {
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            echo json_encode(['error' => 'Method not allowed']);
            exit();
        }

        $data = $this->getServiceData();
        if (!$this->validateServiceData($data)) {
            echo json_encode(['error' => 'Please fill in all required fields']);
            exit();
        }

        if ($this->saveServiceToDatabase($data)) {
            $this->sendServiceEmail($data);
            
            echo json_encode([
                'success' => true,
                'message' => 'Service request submitted successfully! We will contact you soon.'
            ]);
        } else {
            echo json_encode(['error' => 'Failed to submit service request. Please try again.']);
        }
    }

    private function getServiceData() {
        return [
            'service_type' => isset($_POST['serviceType']) ? $_POST['serviceType'] : '',
            'equipment_type' => isset($_POST['equipmentType']) ? $_POST['equipmentType'] : '',
            'power_rating' => isset($_POST['powerRating']) ? $_POST['powerRating'] : '',
            'urgency' => isset($_POST['urgency']) ? $_POST['urgency'] : 'standard',
            'customer_name' => isset($_POST['customerName']) ? $_POST['customerName'] : '',
            'customer_phone' => isset($_POST['customerPhone']) ? $_POST['customerPhone'] : '',
            'customer_email' => isset($_POST['customerEmail']) ? $_POST['customerEmail'] : '',
            'service_address' => isset($_POST['serviceAddress']) ? $_POST['serviceAddress'] : '',
            'problem_description' => isset($_POST['problemDescription']) ? $_POST['problemDescription'] : '',
            'service_time' => isset($_POST['serviceTime']) ? $_POST['serviceTime'] : 'flexible',
            'additional_notes' => isset($_POST['additionalNotes']) ? $_POST['additionalNotes'] : '',
            'ip_address' => $_SERVER['REMOTE_ADDR'],
            'timestamp' => date('Y-m-d H:i:s')
        ];
    }

    private function validateServiceData($data) {
        return !empty($data['customer_name']) && !empty($data['customer_phone']) && 
               !empty($data['service_address']) && !empty($data['problem_description']);
    }

    private function saveServiceToDatabase($data) {
        try {
            $conn = $this->db->connect();
            
            $query = "INSERT INTO service_requests 
                      (service_type, equipment_type, power_rating, urgency, customer_name, customer_phone, 
                       customer_email, service_address, problem_description, service_time, additional_notes, 
                       ip_address, created_at) 
                      VALUES (:service_type, :equipment_type, :power_rating, :urgency, :customer_name, 
                              :customer_phone, :customer_email, :service_address, :problem_description, 
                              :service_time, :additional_notes, :ip_address, :timestamp)";
            
            $stmt = $conn->prepare($query);
            $stmt->execute($data);
            
            return true;
        } catch(PDOException $e) {
            error_log('Database error: ' . $e->getMessage());
            return false;
        }
    }

    private function sendServiceEmail($data) {
        $emailData = [
            'name' => $data['customer_name'],
            'email' => $data['customer_email'] ?: 'rabeyaelectric@shop.com',
            'subject' => 'New Service Request - ' . $data['service_type'],
            'message' => $this->formatServiceEmailBody($data)
        ];
        
        return $this->emailSender->sendEmail($emailData);
    }

    private function formatServiceEmailBody($data) {
        $body = "New service request from Rabeya Electric Shop website:\n\n";
        $body .= "Customer: " . $data['customer_name'] . "\n";
        $body .= "Phone: " . $data['customer_phone'] . "\n";
        if ($data['customer_email']) {
            $body .= "Email: " . $data['customer_email'] . "\n";
        }
        $body .= "Service Type: " . $data['service_type'] . "\n";
        $body .= "Address: " . $data['service_address'] . "\n";
        $body .= "Urgency: " . $data['urgency'] . "\n\n";
        $body .= "Problem Description:\n" . $data['problem_description'] . "\n\n";
        if ($data['additional_notes']) {
            $body .= "Additional Notes:\n" . $data['additional_notes'] . "\n\n";
        }
        $body .= "---\n";
        $body .= "Timestamp: " . $data['timestamp'] . "\n";
        $body .= "IP Address: " . $data['ip_address'] . "\n";
        
        return $body;
    }
}

// Handle different request types
$action = isset($_GET['action']) ? $_GET['action'] : '';

switch($action) {
    case 'contact':
        $handler = new ContactHandler();
        $handler->handleContact();
        break;
        
    case 'service':
        $handler = new ServiceRequestHandler();
        $handler->handleServiceRequest();
        break;
        
    default:
        echo json_encode(['error' => 'Invalid action']);
        break;
}
?>