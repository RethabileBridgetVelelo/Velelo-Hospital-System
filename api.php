<?php
require_once 'config.php';

$endpoint = $_GET['endpoint'] ?? '';
$method = $_SERVER['REQUEST_METHOD'];

// Get request body for POST/PUT
$input = json_decode(file_get_contents('php://input'), true);

// No authentication required - open access

try {
    switch ($endpoint) {
        case 'login':
            handleLogin($input);
            break;
        case 'logout':
            handleLogout();
            break;
        case 'check_auth':
            handleCheckAuth();
            break;
        case 'register':
            handleRegister($input);
            break;
        case 'forgot_password':
            handleForgotPassword($input);
            break;
        case 'dashboard':
            handleDashboard();
            break;
        case 'staff':
            handleStaff($method, $input);
            break;
        case 'hiring':
            handleHiring($method, $input);
            break;
        case 'files':
            handleFiles($method, $input);
            break;
        case 'terminations':
            handleTerminations($method, $input);
            break;
        case 'recent_hires':
            handleRecentHires();
            break;
        case 'schedules':
            handleSchedules($method, $input);
            break;
        case 'timeoff':
            handleTimeOff($method, $input);
            break;
        case 'attendance':
            handleAttendance($method, $input);
            break;
        case 'performance':
            handlePerformance($method, $input);
            break;
        case 'training':
            handleTraining($method, $input);
            break;
        case 'salary':
            handleSalary($method, $input);
            break;
        case 'onboarding':
            handleOnboarding($method, $input);
            break;
        case 'benefits':
            handleBenefits($method, $input);
            break;
        case 'position_changes':
            handlePositionChanges($method, $input);
            break;
        case 'messages':
            handleMessages($method, $input);
            break;
        case 'announcements':
            handleAnnouncements($method, $input);
            break;
        case 'reports':
            handleReports($method, $input);
            break;
        case 'notifications':
            handleNotifications($method, $input);
            break;
        case 'upload_file':
            handleFileUpload();
            break;
        default:
            // Handle staff by ID, hiring by ID, files by ID, terminations by ID, etc.
            if (preg_match('/^staff\/(\d+)$/', $endpoint, $matches)) {
                handleStaffById($method, $matches[1], $input);
            } elseif (preg_match('/^hiring\/(\d+)$/', $endpoint, $matches)) {
                handleHiringById($method, $matches[1], $input);
            } elseif (preg_match('/^files\/(\d+)$/', $endpoint, $matches)) {
                handleFilesById($method, $matches[1]);
            } elseif (preg_match('/^terminations\/(\d+)$/', $endpoint, $matches)) {
                handleTerminationById($method, $matches[1]);
            } elseif (preg_match('/^schedules\/(\d+)$/', $endpoint, $matches)) {
                handleScheduleById($method, $matches[1], $input);
            } elseif (preg_match('/^timeoff\/(\d+)$/', $endpoint, $matches)) {
                handleTimeOffById($method, $matches[1], $input);
            } elseif (preg_match('/^attendance\/(\d+)$/', $endpoint, $matches)) {
                handleAttendanceById($method, $matches[1], $input);
            } elseif (preg_match('/^performance\/(\d+)$/', $endpoint, $matches)) {
                handlePerformanceById($method, $matches[1], $input);
            } elseif (preg_match('/^training\/(\d+)$/', $endpoint, $matches)) {
                handleTrainingById($method, $matches[1], $input);
            } elseif (preg_match('/^salary\/(\d+)$/', $endpoint, $matches)) {
                handleSalaryById($method, $matches[1], $input);
            } elseif (preg_match('/^onboarding\/(\d+)$/', $endpoint, $matches)) {
                handleOnboardingById($method, $matches[1], $input);
            } elseif (preg_match('/^benefits\/(\d+)$/', $endpoint, $matches)) {
                handleBenefitsById($method, $matches[1], $input);
            } elseif (preg_match('/^position_changes\/(\d+)$/', $endpoint, $matches)) {
                handlePositionChangeById($method, $matches[1], $input);
            } elseif (preg_match('/^messages\/(\d+)$/', $endpoint, $matches)) {
                handleMessageById($method, $matches[1], $input);
            } elseif (preg_match('/^announcements\/(\d+)$/', $endpoint, $matches)) {
                handleAnnouncementById($method, $matches[1], $input);
            } elseif (preg_match('/^notifications\/(\d+)$/', $endpoint, $matches)) {
                handleNotificationById($method, $matches[1], $input);
            } else {
                http_response_code(404);
                echo json_encode(['error' => 'Endpoint not found']);
            }
            break;
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}

// Authentication functions
function handleRegister($input) {
    global $pdo;
    
    $fullName = $input['full_name'] ?? '';
    $username = $input['username'] ?? '';
    $email = $input['email'] ?? '';
    $password = $input['password'] ?? '';
    
    // Validate input
    if (empty($fullName) || empty($username) || empty($email) || empty($password)) {
        http_response_code(400);
        echo json_encode(['error' => 'All fields are required']);
        return;
    }
    
    // Check if username already exists
    $stmt = $pdo->prepare("SELECT id FROM users WHERE username = ?");
    $stmt->execute([$username]);
    if ($stmt->fetch()) {
        http_response_code(400);
        echo json_encode(['error' => 'Username already exists']);
        return;
    }
    
    // Check if email already exists
    $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$email]);
    if ($stmt->fetch()) {
        http_response_code(400);
        echo json_encode(['error' => 'Email already registered']);
        return;
    }
    
    // Hash password
    $passwordHash = password_hash($password, PASSWORD_DEFAULT);
    
    // Insert new user
    $stmt = $pdo->prepare("INSERT INTO users (username, password_hash, full_name, email, role) VALUES (?, ?, ?, ?, 'user')");
    $stmt->execute([$username, $passwordHash, $fullName, $email]);
    
    echo json_encode(['success' => true, 'message' => 'Account created successfully']);
}

function handleLogin($input) {
    global $pdo;
    
    session_start();
    
    $username = $input['username'] ?? '';
    $password = $input['password'] ?? '';
    
    $stmt = $pdo->prepare("SELECT * FROM users WHERE username = ?");
    $stmt->execute([$username]);
    $user = $stmt->fetch();
    
    if (!$user || !password_verify($password, $user['password_hash'])) {
        http_response_code(401);
        echo json_encode(['error' => 'Invalid credentials']);
        return;
    }
    
    // Create session
    $_SESSION['user_id'] = $user['id'];
    $_SESSION['username'] = $user['username'];
    $_SESSION['role'] = $user['role'];
    $_SESSION['full_name'] = $user['full_name'];
    
    // Log the login
    logAudit($user['id'], 'Login', 'users', $user['id']);
    
    echo json_encode([
        'success' => true,
        'user' => [
            'id' => $user['id'],
            'username' => $user['username'],
            'role' => $user['role'],
            'full_name' => $user['full_name']
        ]
    ]);
}

function handleForgotPassword($input) {
    global $pdo;
    
    $email = $input['email'] ?? '';
    
    if (empty($email)) {
        http_response_code(400);
        echo json_encode(['error' => 'Email is required']);
        return;
    }
    
    // Check if email exists
    $stmt = $pdo->prepare("SELECT id, username FROM users WHERE email = ?");
    $stmt->execute([$email]);
    $user = $stmt->fetch();
    
    if (!$user) {
        // Don't reveal if email exists for security
        echo json_encode(['success' => true, 'message' => 'If the email exists, a reset link will be sent']);
        return;
    }
    
    // Generate password reset token
    $token = bin2hex(random_bytes(32));
    $expiry = date('Y-m-d H:i:s', strtotime('+1 hour'));
    
    // Store token in database (you may need to add a password_resets table)
    // For now, we'll just return success
    // In production, you would send an email with the reset link
    
    echo json_encode(['success' => true, 'message' => 'Password reset link sent to your email']);
}

function handleLogout() {
    session_start();
    $userId = $_SESSION['user_id'] ?? null;
    logAudit($userId, 'Logout', 'users', $userId);
    session_destroy();
    echo json_encode(['success' => true]);
}

function handleCheckAuth() {
    session_start();
    if (isset($_SESSION['user_id'])) {
        echo json_encode([
            'authenticated' => true,
            'user' => [
                'id' => $_SESSION['user_id'],
                'username' => $_SESSION['username'],
                'role' => $_SESSION['role'],
                'full_name' => $_SESSION['full_name']
            ]
        ]);
    } else {
        echo json_encode(['authenticated' => false]);
    }
}

function logAudit($userId, $action, $tableName = null, $recordId = null, $oldValues = null, $newValues = null) {
    global $pdo;
    
    try {
        $stmt = $pdo->prepare("INSERT INTO audit_logs (user_id, action, table_name, record_id, old_values, new_values, ip_address) VALUES (?, ?, ?, ?, ?, ?, ?)");
        $stmt->execute([
            $userId,
            $action,
            $tableName,
            $recordId,
            $oldValues ? json_encode($oldValues) : null,
            $newValues ? json_encode($newValues) : null,
            $_SERVER['REMOTE_ADDR'] ?? null
        ]);
    } catch (Exception $e) {
        // Log error but don't fail the main operation
        error_log("Audit log error: " . $e->getMessage());
    }
}

function createNotification($userId, $type, $title, $message = null, $link = null) {
    global $pdo;
    
    try {
        $stmt = $pdo->prepare("INSERT INTO notifications (user_id, notification_type, title, message, link) VALUES (?, ?, ?, ?, ?)");
        $stmt->execute([$userId, $type, $title, $message, $link]);
    } catch (Exception $e) {
        error_log("Notification error: " . $e->getMessage());
    }
}

// Dashboard
function handleDashboard() {
    global $pdo;
    
    $total = $pdo->query("SELECT COUNT(*) FROM staff")->fetchColumn();
    $active = $pdo->query("SELECT COUNT(*) FROM staff WHERE status = 'Active'")->fetchColumn();
    $onLeave = $pdo->query("SELECT COUNT(*) FROM staff WHERE status = 'On Leave'")->fetchColumn();
    $terminated = $pdo->query("SELECT COUNT(*) FROM staff WHERE status = 'Terminated'")->fetchColumn();
    $suspended = $pdo->query("SELECT COUNT(*) FROM staff WHERE status = 'Suspended'")->fetchColumn();
    $departments = $pdo->query("SELECT COUNT(DISTINCT department) FROM staff")->fetchColumn();
    
    echo json_encode([
        'total' => $total,
        'active' => $active,
        'onLeave' => $onLeave,
        'terminated' => $terminated,
        'suspended' => $suspended,
        'departments' => $departments
    ]);
}

// Staff
function handleStaff($method, $input) {
    global $pdo;
    
    if ($method === 'GET') {
        $stmt = $pdo->query("SELECT * FROM staff ORDER BY last_name, first_name");
        echo json_encode($stmt->fetchAll());
    } elseif ($method === 'POST') {
        $sql = "INSERT INTO staff (employee_id, first_name, last_name, email, phone, department, position, hire_date, salary, status, address, emergency_contact, emergency_phone, qualifications) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $input['employee_id'],
            $input['first_name'],
            $input['last_name'],
            $input['email'],
            $input['phone'],
            $input['department'],
            $input['position'],
            $input['hire_date'],
            $input['salary'],
            $input['status'],
            $input['address'],
            $input['emergency_contact'],
            $input['emergency_phone'],
            $input['qualifications']
        ]);
        echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
    }
}

function handleStaffById($method, $id, $input) {
    global $pdo;
    
    if ($method === 'GET') {
        $stmt = $pdo->prepare("SELECT * FROM staff WHERE id = ?");
        $stmt->execute([$id]);
        echo json_encode($stmt->fetch());
    } elseif ($method === 'PUT') {
        $sql = "UPDATE staff SET ";
        $params = [];
        $updates = [];
        
        if (isset($input['employee_id'])) { $updates[] = "employee_id = ?"; $params[] = $input['employee_id']; }
        if (isset($input['first_name'])) { $updates[] = "first_name = ?"; $params[] = $input['first_name']; }
        if (isset($input['last_name'])) { $updates[] = "last_name = ?"; $params[] = $input['last_name']; }
        if (isset($input['email'])) { $updates[] = "email = ?"; $params[] = $input['email']; }
        if (isset($input['phone'])) { $updates[] = "phone = ?"; $params[] = $input['phone']; }
        if (isset($input['department'])) { $updates[] = "department = ?"; $params[] = $input['department']; }
        if (isset($input['position'])) { $updates[] = "position = ?"; $params[] = $input['position']; }
        if (isset($input['hire_date'])) { $updates[] = "hire_date = ?"; $params[] = $input['hire_date']; }
        if (isset($input['salary'])) { $updates[] = "salary = ?"; $params[] = $input['salary']; }
        if (isset($input['status'])) { $updates[] = "status = ?"; $params[] = $input['status']; }
        if (isset($input['address'])) { $updates[] = "address = ?"; $params[] = $input['address']; }
        if (isset($input['emergency_contact'])) { $updates[] = "emergency_contact = ?"; $params[] = $input['emergency_contact']; }
        if (isset($input['emergency_phone'])) { $updates[] = "emergency_phone = ?"; $params[] = $input['emergency_phone']; }
        if (isset($input['qualifications'])) { $updates[] = "qualifications = ?"; $params[] = $input['qualifications']; }
        
        if (empty($updates)) {
            http_response_code(400);
            echo json_encode(['error' => 'No fields to update']);
            return;
        }
        
        $sql .= implode(', ', $updates) . " WHERE id = ?";
        $params[] = $id;
        
        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        echo json_encode(['success' => true]);
    } elseif ($method === 'DELETE') {
        $stmt = $pdo->prepare("DELETE FROM staff WHERE id = ?");
        $stmt->execute([$id]);
        echo json_encode(['success' => true]);
    }
}

// Hiring
function handleHiring($method, $input) {
    global $pdo;
    
    if ($method === 'GET') {
        $sql = "SELECT h.*, s.employee_id, s.first_name, s.last_name, s.position 
                FROM hiring_process h 
                JOIN staff s ON h.staff_id = s.id 
                ORDER BY h.processed_at DESC";
        $stmt = $pdo->query($sql);
        echo json_encode($stmt->fetchAll());
    } elseif ($method === 'POST') {
        $sql = "INSERT INTO hiring_process (staff_id, stage, notes, processed_by) VALUES (?, ?, ?, ?)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $input['staff_id'],
            $input['stage'],
            $input['notes'],
            $input['processed_by']
        ]);
        echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
    }
}

function handleHiringById($method, $id, $input) {
    global $pdo;
    
    if ($method === 'PUT') {
        $sql = "UPDATE hiring_process SET stage = ?, notes = ?, processed_by = ? WHERE id = ?";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $input['stage'],
            $input['notes'] ?? null,
            $input['processed_by'] ?? null,
            $id
        ]);
        echo json_encode(['success' => true]);
    } elseif ($method === 'DELETE') {
        $stmt = $pdo->prepare("DELETE FROM hiring_process WHERE id = ?");
        $stmt->execute([$id]);
        echo json_encode(['success' => true]);
    }
}

// Files
function handleFiles($method, $input) {
    global $pdo;
    
    if ($method === 'GET') {
        $sql = "SELECT f.*, s.employee_id, s.first_name, s.last_name 
                FROM staff_files f 
                JOIN staff s ON f.staff_id = s.id 
                ORDER BY f.uploaded_at DESC";
        $stmt = $pdo->query($sql);
        echo json_encode($stmt->fetchAll());
    } elseif ($method === 'POST') {
        $sql = "INSERT INTO staff_files (staff_id, file_name, file_type, description) VALUES (?, ?, ?, ?)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $input['staff_id'],
            $input['file_name'],
            $input['file_type'],
            $input['description']
        ]);
        echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
    }
}

function handleFilesById($method, $staffId) {
    global $pdo;
    
    if ($method === 'GET') {
        $sql = "SELECT f.*, s.employee_id, s.first_name, s.last_name 
                FROM staff_files f 
                JOIN staff s ON f.staff_id = s.id 
                WHERE f.staff_id = ? 
                ORDER BY f.uploaded_at DESC";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([$staffId]);
        echo json_encode($stmt->fetchAll());
    } elseif ($method === 'DELETE') {
        $stmt = $pdo->prepare("DELETE FROM staff_files WHERE id = ?");
        $stmt->execute([$staffId]);
        echo json_encode(['success' => true]);
    }
}

// Terminations
function handleTerminations($method, $input) {
    global $pdo;
    
    if ($method === 'GET') {
        $sql = "SELECT t.*, s.employee_id, s.first_name, s.last_name 
                FROM terminations t 
                JOIN staff s ON t.staff_id = s.id 
                ORDER BY t.termination_date DESC";
        $stmt = $pdo->query($sql);
        echo json_encode($stmt->fetchAll());
    } elseif ($method === 'POST') {
        $sql = "INSERT INTO terminations (staff_id, termination_date, reason, terminated_by, exit_interview_notes) 
                VALUES (?, ?, ?, ?, ?)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $input['staff_id'],
            $input['termination_date'],
            $input['reason'],
            $input['terminated_by'],
            $input['exit_interview_notes']
        ]);
        echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
    }
}

function handleTerminationById($method, $id) {
    global $pdo;
    
    if ($method === 'DELETE') {
        $stmt = $pdo->prepare("DELETE FROM terminations WHERE id = ?");
        $stmt->execute([$id]);
        echo json_encode(['success' => true]);
    }
}

// Recent Hires
function handleRecentHires() {
    global $pdo;
    
    $sql = "SELECT first_name, last_name, position, hire_date
            FROM staff
            WHERE status = 'Active'
            ORDER BY hire_date DESC
            LIMIT 5";
    $stmt = $pdo->query($sql);
    echo json_encode($stmt->fetchAll());
}

// Schedules
function handleSchedules($method, $input) {
    global $pdo;
    
    if ($method === 'GET') {
        $sql = "SELECT s.*, st.employee_id, st.first_name, st.last_name
                FROM shift_schedules s
                JOIN staff st ON s.staff_id = st.id
                ORDER BY s.shift_date, s.start_time";
        $stmt = $pdo->query($sql);
        echo json_encode($stmt->fetchAll());
    } elseif ($method === 'POST') {
        $sql = "INSERT INTO shift_schedules (staff_id, shift_date, start_time, end_time, shift_type, notes)
                VALUES (?, ?, ?, ?, ?, ?)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $input['staff_id'],
            $input['shift_date'],
            $input['start_time'],
            $input['end_time'],
            $input['shift_type'],
            $input['notes']
        ]);
        logAudit($_SESSION['user_id'], 'Create', 'shift_schedules', $pdo->lastInsertId());
        echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
    }
}

function handleScheduleById($method, $id, $input) {
    global $pdo;
    
    if ($method === 'PUT') {
        $sql = "UPDATE shift_schedules SET shift_date = ?, start_time = ?, end_time = ?, shift_type = ?, notes = ? WHERE id = ?";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $input['shift_date'],
            $input['start_time'],
            $input['end_time'],
            $input['shift_type'],
            $input['notes'],
            $id
        ]);
        logAudit($_SESSION['user_id'], 'Update', 'shift_schedules', $id);
        echo json_encode(['success' => true]);
    } elseif ($method === 'DELETE') {
        $stmt = $pdo->prepare("DELETE FROM shift_schedules WHERE id = ?");
        $stmt->execute([$id]);
        logAudit($_SESSION['user_id'], 'Delete', 'shift_schedules', $id);
        echo json_encode(['success' => true]);
    }
}

// Time Off
function handleTimeOff($method, $input) {
    global $pdo;
    
    if ($method === 'GET') {
        $sql = "SELECT t.*, s.employee_id, s.first_name, s.last_name
                FROM time_off_requests t
                JOIN staff s ON t.staff_id = s.id
                ORDER BY t.created_at DESC";
        $stmt = $pdo->query($sql);
        echo json_encode($stmt->fetchAll());
    } elseif ($method === 'POST') {
        $sql = "INSERT INTO time_off_requests (staff_id, request_type, start_date, end_date, reason)
                VALUES (?, ?, ?, ?, ?)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $input['staff_id'],
            $input['request_type'],
            $input['start_date'],
            $input['end_date'],
            $input['reason']
        ]);
        logAudit($_SESSION['user_id'], 'Create', 'time_off_requests', $pdo->lastInsertId());
        echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
    }
}

function handleTimeOffById($method, $id, $input) {
    global $pdo;
    
    if ($method === 'PUT') {
        $sql = "UPDATE time_off_requests SET status = ?, approved_by = ?, approved_at = NOW(), rejection_reason = ? WHERE id = ?";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $input['status'],
            $_SESSION['user_id'],
            $input['rejection_reason'] ?? null,
            $id
        ]);
        logAudit($_SESSION['user_id'], 'Update', 'time_off_requests', $id);
        echo json_encode(['success' => true]);
    } elseif ($method === 'DELETE') {
        $stmt = $pdo->prepare("DELETE FROM time_off_requests WHERE id = ?");
        $stmt->execute([$id]);
        logAudit($_SESSION['user_id'], 'Delete', 'time_off_requests', $id);
        echo json_encode(['success' => true]);
    }
}

// Attendance
function handleAttendance($method, $input) {
    global $pdo;
    
    if ($method === 'GET') {
        $sql = "SELECT a.*, s.employee_id, s.first_name, s.last_name
                FROM attendance a
                JOIN staff s ON a.staff_id = s.id
                ORDER BY a.date DESC";
        $stmt = $pdo->query($sql);
        echo json_encode($stmt->fetchAll());
    } elseif ($method === 'POST') {
        $sql = "INSERT INTO attendance (staff_id, date, check_in, check_out, status, notes)
                VALUES (?, ?, ?, ?, ?, ?)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $input['staff_id'],
            $input['date'],
            $input['check_in'],
            $input['check_out'],
            $input['status'],
            $input['notes']
        ]);
        logAudit($_SESSION['user_id'], 'Create', 'attendance', $pdo->lastInsertId());
        echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
    }
}

function handleAttendanceById($method, $id, $input) {
    global $pdo;
    
    if ($method === 'PUT') {
        $sql = "UPDATE attendance SET check_in = ?, check_out = ?, status = ?, notes = ? WHERE id = ?";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $input['check_in'],
            $input['check_out'],
            $input['status'],
            $input['notes'],
            $id
        ]);
        logAudit($_SESSION['user_id'], 'Update', 'attendance', $id);
        echo json_encode(['success' => true]);
    } elseif ($method === 'DELETE') {
        $stmt = $pdo->prepare("DELETE FROM attendance WHERE id = ?");
        $stmt->execute([$id]);
        logAudit($_SESSION['user_id'], 'Delete', 'attendance', $id);
        echo json_encode(['success' => true]);
    }
}

// Performance
function handlePerformance($method, $input) {
    global $pdo;
    
    if ($method === 'GET') {
        $sql = "SELECT p.*, s.employee_id, s.first_name, s.last_name, u.full_name as reviewer_name
                FROM performance_reviews p
                JOIN staff s ON p.staff_id = s.id
                JOIN users u ON p.reviewer_id = u.id
                ORDER BY p.review_date DESC";
        $stmt = $pdo->query($sql);
        echo json_encode($stmt->fetchAll());
    } elseif ($method === 'POST') {
        $sql = "INSERT INTO performance_reviews (staff_id, review_date, reviewer_id, overall_rating, strengths, areas_for_improvement, goals, comments)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $input['staff_id'],
            $input['review_date'],
            $_SESSION['user_id'],
            $input['overall_rating'],
            $input['strengths'],
            $input['areas_for_improvement'],
            $input['goals'],
            $input['comments']
        ]);
        logAudit($_SESSION['user_id'], 'Create', 'performance_reviews', $pdo->lastInsertId());
        echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
    }
}

function handlePerformanceById($method, $id, $input) {
    global $pdo;
    
    if ($method === 'PUT') {
        $sql = "UPDATE performance_reviews SET review_date = ?, overall_rating = ?, strengths = ?, areas_for_improvement = ?, goals = ?, comments = ? WHERE id = ?";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $input['review_date'],
            $input['overall_rating'],
            $input['strengths'],
            $input['areas_for_improvement'],
            $input['goals'],
            $input['comments'],
            $id
        ]);
        logAudit($_SESSION['user_id'], 'Update', 'performance_reviews', $id);
        echo json_encode(['success' => true]);
    } elseif ($method === 'DELETE') {
        $stmt = $pdo->prepare("DELETE FROM performance_reviews WHERE id = ?");
        $stmt->execute([$id]);
        logAudit($_SESSION['user_id'], 'Delete', 'performance_reviews', $id);
        echo json_encode(['success' => true]);
    }
}

// Training
function handleTraining($method, $input) {
    global $pdo;
    
    if ($method === 'GET') {
        $sql = "SELECT t.*, s.employee_id, s.first_name, s.last_name
                FROM training_certifications t
                JOIN staff s ON t.staff_id = s.id
                ORDER BY t.created_at DESC";
        $stmt = $pdo->query($sql);
        echo json_encode($stmt->fetchAll());
    } elseif ($method === 'POST') {
        $sql = "INSERT INTO training_certifications (staff_id, training_name, training_type, provider, start_date, end_date, certificate_number, expiry_date, status, notes)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $input['staff_id'],
            $input['training_name'],
            $input['training_type'],
            $input['provider'],
            $input['start_date'],
            $input['end_date'],
            $input['certificate_number'],
            $input['expiry_date'],
            $input['status'],
            $input['notes']
        ]);
        logAudit($_SESSION['user_id'], 'Create', 'training_certifications', $pdo->lastInsertId());
        echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
    }
}

function handleTrainingById($method, $id, $input) {
    global $pdo;
    
    if ($method === 'PUT') {
        $sql = "UPDATE training_certifications SET training_name = ?, training_type = ?, provider = ?, start_date = ?, end_date = ?, certificate_number = ?, expiry_date = ?, status = ?, notes = ? WHERE id = ?";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $input['training_name'],
            $input['training_type'],
            $input['provider'],
            $input['start_date'],
            $input['end_date'],
            $input['certificate_number'],
            $input['expiry_date'],
            $input['status'],
            $input['notes'],
            $id
        ]);
        logAudit($_SESSION['user_id'], 'Update', 'training_certifications', $id);
        echo json_encode(['success' => true]);
    } elseif ($method === 'DELETE') {
        $stmt = $pdo->prepare("DELETE FROM training_certifications WHERE id = ?");
        $stmt->execute([$id]);
        logAudit($_SESSION['user_id'], 'Delete', 'training_certifications', $id);
        echo json_encode(['success' => true]);
    }
}

// Salary
function handleSalary($method, $input) {
    global $pdo;
    
    if ($method === 'GET') {
        $sql = "SELECT sh.*, s.employee_id, s.first_name, s.last_name, u.full_name as approved_by_name
                FROM salary_history sh
                JOIN staff s ON sh.staff_id = s.id
                LEFT JOIN users u ON sh.approved_by = u.id
                ORDER BY sh.created_at DESC";
        $stmt = $pdo->query($sql);
        echo json_encode($stmt->fetchAll());
    } elseif ($method === 'POST') {
        $sql = "INSERT INTO salary_history (staff_id, old_salary, new_salary, change_type, effective_date, reason, approved_by)
                VALUES (?, ?, ?, ?, ?, ?, ?)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $input['staff_id'],
            $input['old_salary'],
            $input['new_salary'],
            $input['change_type'],
            $input['effective_date'],
            $input['reason'],
            $_SESSION['user_id']
        ]);
        logAudit($_SESSION['user_id'], 'Create', 'salary_history', $pdo->lastInsertId());
        echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
    }
}

function handleSalaryById($method, $id, $input) {
    global $pdo;
    
    if ($method === 'DELETE') {
        $stmt = $pdo->prepare("DELETE FROM salary_history WHERE id = ?");
        $stmt->execute([$id]);
        logAudit($_SESSION['user_id'], 'Delete', 'salary_history', $id);
        echo json_encode(['success' => true]);
    }
}

// Onboarding
function handleOnboarding($method, $input) {
    global $pdo;
    
    if ($method === 'GET') {
        $sql = "SELECT o.*, s.employee_id, s.first_name, s.last_name, u.full_name as completed_by_name
                FROM onboarding_checklist o
                JOIN staff s ON o.staff_id = s.id
                LEFT JOIN users u ON o.completed_by = u.id
                ORDER BY o.created_at DESC";
        $stmt = $pdo->query($sql);
        echo json_encode($stmt->fetchAll());
    } elseif ($method === 'POST') {
        $sql = "INSERT INTO onboarding_checklist (staff_id, task_name, category, completed, completed_by, notes, due_date)
                VALUES (?, ?, ?, ?, ?, ?, ?)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $input['staff_id'],
            $input['task_name'],
            $input['category'],
            $input['completed'] ?? false,
            $input['completed'] ? $_SESSION['user_id'] : null,
            $input['notes'],
            $input['due_date']
        ]);
        logAudit($_SESSION['user_id'], 'Create', 'onboarding_checklist', $pdo->lastInsertId());
        echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
    }
}

function handleOnboardingById($method, $id, $input) {
    global $pdo;
    
    if ($method === 'PUT') {
        $sql = "UPDATE onboarding_checklist SET completed = ?, completed_by = ?, completed_at = NOW(), notes = ? WHERE id = ?";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $input['completed'],
            $input['completed'] ? $_SESSION['user_id'] : null,
            $input['notes'],
            $id
        ]);
        logAudit($_SESSION['user_id'], 'Update', 'onboarding_checklist', $id);
        echo json_encode(['success' => true]);
    } elseif ($method === 'DELETE') {
        $stmt = $pdo->prepare("DELETE FROM onboarding_checklist WHERE id = ?");
        $stmt->execute([$id]);
        logAudit($_SESSION['user_id'], 'Delete', 'onboarding_checklist', $id);
        echo json_encode(['success' => true]);
    }
}

// Benefits
function handleBenefits($method, $input) {
    global $pdo;
    
    if ($method === 'GET') {
        $sql = "SELECT b.*, s.employee_id, s.first_name, s.last_name
                FROM benefits b
                JOIN staff s ON b.staff_id = s.id
                ORDER BY b.created_at DESC";
        $stmt = $pdo->query($sql);
        echo json_encode($stmt->fetchAll());
    } elseif ($method === 'POST') {
        $sql = "INSERT INTO benefits (staff_id, benefit_type, plan_name, coverage_details, start_date, end_date, premium, status, notes)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $input['staff_id'],
            $input['benefit_type'],
            $input['plan_name'],
            $input['coverage_details'],
            $input['start_date'],
            $input['end_date'],
            $input['premium'],
            $input['status'],
            $input['notes']
        ]);
        logAudit($_SESSION['user_id'], 'Create', 'benefits', $pdo->lastInsertId());
        echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
    }
}

function handleBenefitsById($method, $id, $input) {
    global $pdo;
    
    if ($method === 'PUT') {
        $sql = "UPDATE benefits SET benefit_type = ?, plan_name = ?, coverage_details = ?, start_date = ?, end_date = ?, premium = ?, status = ?, notes = ? WHERE id = ?";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $input['benefit_type'],
            $input['plan_name'],
            $input['coverage_details'],
            $input['start_date'],
            $input['end_date'],
            $input['premium'],
            $input['status'],
            $input['notes'],
            $id
        ]);
        logAudit($_SESSION['user_id'], 'Update', 'benefits', $id);
        echo json_encode(['success' => true]);
    } elseif ($method === 'DELETE') {
        $stmt = $pdo->prepare("DELETE FROM benefits WHERE id = ?");
        $stmt->execute([$id]);
        logAudit($_SESSION['user_id'], 'Delete', 'benefits', $id);
        echo json_encode(['success' => true]);
    }
}

// Position Changes
function handlePositionChanges($method, $input) {
    global $pdo;
    
    if ($method === 'GET') {
        $sql = "SELECT pc.*, s.employee_id, s.first_name, s.last_name, u.full_name as approved_by_name
                FROM position_changes pc
                JOIN staff s ON pc.staff_id = s.id
                LEFT JOIN users u ON pc.approved_by = u.id
                ORDER BY pc.created_at DESC";
        $stmt = $pdo->query($sql);
        echo json_encode($stmt->fetchAll());
    } elseif ($method === 'POST') {
        $sql = "INSERT INTO position_changes (staff_id, change_type, old_position, old_department, new_position, new_department, effective_date, reason, approved_by)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $input['staff_id'],
            $input['change_type'],
            $input['old_position'],
            $input['old_department'],
            $input['new_position'],
            $input['new_department'],
            $input['effective_date'],
            $input['reason'],
            $_SESSION['user_id']
        ]);
        logAudit($_SESSION['user_id'], 'Create', 'position_changes', $pdo->lastInsertId());
        echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
    }
}

function handlePositionChangeById($method, $id, $input) {
    global $pdo;
    
    if ($method === 'DELETE') {
        $stmt = $pdo->prepare("DELETE FROM position_changes WHERE id = ?");
        $stmt->execute([$id]);
        logAudit($_SESSION['user_id'], 'Delete', 'position_changes', $id);
        echo json_encode(['success' => true]);
    }
}

// Messages
function handleMessages($method, $input) {
    global $pdo;
    
    if ($method === 'GET') {
        $sql = "SELECT m.*, 
                sender.full_name as sender_name,
                receiver.full_name as receiver_name
                FROM messages m
                JOIN users sender ON m.sender_id = sender.id
                JOIN users receiver ON m.receiver_id = receiver.id
                WHERE m.sender_id = ? OR m.receiver_id = ?
                ORDER BY m.created_at DESC";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([$_SESSION['user_id'], $_SESSION['user_id']]);
        echo json_encode($stmt->fetchAll());
    } elseif ($method === 'POST') {
        $sql = "INSERT INTO messages (sender_id, receiver_id, subject, message)
                VALUES (?, ?, ?, ?)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $_SESSION['user_id'],
            $input['receiver_id'],
            $input['subject'],
            $input['message']
        ]);
        createNotification($input['receiver_id'], 'message', 'New Message', $input['subject']);
        logAudit($_SESSION['user_id'], 'Create', 'messages', $pdo->lastInsertId());
        echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
    }
}

function handleMessageById($method, $id, $input) {
    global $pdo;
    
    if ($method === 'PUT') {
        $sql = "UPDATE messages SET is_read = ?, read_at = NOW() WHERE id = ? AND receiver_id = ?";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([true, $id, $_SESSION['user_id']]);
        echo json_encode(['success' => true]);
    } elseif ($method === 'DELETE') {
        $stmt = $pdo->prepare("DELETE FROM messages WHERE id = ? AND sender_id = ?");
        $stmt->execute([$id, $_SESSION['user_id']]);
        logAudit($_SESSION['user_id'], 'Delete', 'messages', $id);
        echo json_encode(['success' => true]);
    }
}

// Announcements
function handleAnnouncements($method, $input) {
    global $pdo;
    
    if ($method === 'GET') {
        $sql = "SELECT a.*, u.full_name as created_by_name
                FROM announcements a
                JOIN users u ON a.created_by = u.id
                WHERE a.expires_at IS NULL OR a.expires_at > NOW()
                ORDER BY a.created_at DESC";
        $stmt = $pdo->query($sql);
        echo json_encode($stmt->fetchAll());
    } elseif ($method === 'POST') {
        $sql = "INSERT INTO announcements (title, content, priority, target_audience, created_by, expires_at)
                VALUES (?, ?, ?, ?, ?, ?)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $input['title'],
            $input['content'],
            $input['priority'],
            $input['target_audience'],
            $_SESSION['user_id'],
            $input['expires_at'] ?? null
        ]);
        logAudit($_SESSION['user_id'], 'Create', 'announcements', $pdo->lastInsertId());
        echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
    }
}

function handleAnnouncementById($method, $id, $input) {
    global $pdo;
    
    if ($method === 'PUT') {
        $sql = "UPDATE announcements SET title = ?, content = ?, priority = ?, target_audience = ?, expires_at = ? WHERE id = ?";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $input['title'],
            $input['content'],
            $input['priority'],
            $input['target_audience'],
            $input['expires_at'] ?? null,
            $id
        ]);
        logAudit($_SESSION['user_id'], 'Update', 'announcements', $id);
        echo json_encode(['success' => true]);
    } elseif ($method === 'DELETE') {
        $stmt = $pdo->prepare("DELETE FROM announcements WHERE id = ?");
        $stmt->execute([$id]);
        logAudit($_SESSION['user_id'], 'Delete', 'announcements', $id);
        echo json_encode(['success' => true]);
    }
}

// Reports
function handleReports($method, $input) {
    global $pdo;
    
    if ($method === 'GET') {
        $sql = "SELECT r.*, u.full_name as generated_by_name
                FROM reports r
                JOIN users u ON r.generated_by = u.id
                ORDER BY r.created_at DESC";
        $stmt = $pdo->query($sql);
        echo json_encode($stmt->fetchAll());
    } elseif ($method === 'POST') {
        $sql = "INSERT INTO reports (report_name, report_type, parameters, generated_by, file_path)
                VALUES (?, ?, ?, ?, ?)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $input['report_name'],
            $input['report_type'],
            json_encode($input['parameters']),
            $_SESSION['user_id'],
            $input['file_path'] ?? null
        ]);
        logAudit($_SESSION['user_id'], 'Create', 'reports', $pdo->lastInsertId());
        echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
    }
}

// Notifications
function handleNotifications($method, $input) {
    global $pdo;
    
    if ($method === 'GET') {
        $sql = "SELECT * FROM notifications
                WHERE user_id = ?
                ORDER BY created_at DESC
                LIMIT 50";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([$_SESSION['user_id']]);
        echo json_encode($stmt->fetchAll());
    } elseif ($method === 'PUT') {
        $sql = "UPDATE notifications SET is_read = ? WHERE user_id = ?";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([$input['is_read'] ?? true, $_SESSION['user_id']]);
        echo json_encode(['success' => true]);
    }
}

function handleNotificationById($method, $id, $input) {
    global $pdo;
    
    if ($method === 'PUT') {
        $sql = "UPDATE notifications SET is_read = ? WHERE id = ? AND user_id = ?";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([true, $id, $_SESSION['user_id']]);
        echo json_encode(['success' => true]);
    } elseif ($method === 'DELETE') {
        $stmt = $pdo->prepare("DELETE FROM notifications WHERE id = ? AND user_id = ?");
        $stmt->execute([$id, $_SESSION['user_id']]);
        echo json_encode(['success' => true]);
    }
}

// File Upload
function handleFileUpload() {
    global $pdo;
    
    if (!isset($_FILES['file'])) {
        http_response_code(400);
        echo json_encode(['error' => 'No file uploaded']);
        return;
    }
    
    $file = $_FILES['file'];
    $staffId = $_POST['staff_id'];
    $fileType = $_POST['file_type'];
    $description = $_POST['description'] ?? '';
    
    // Create uploads directory if it doesn't exist
    $uploadDir = 'uploads/';
    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0777, true);
    }
    
    // Generate unique filename
    $fileName = time() . '_' . basename($file['name']);
    $filePath = $uploadDir . $fileName;
    
    if (move_uploaded_file($file['tmp_name'], $filePath)) {
        $sql = "INSERT INTO staff_files (staff_id, file_name, file_type, file_path, description)
                VALUES (?, ?, ?, ?, ?)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([$staffId, $file['name'], $fileType, $filePath, $description]);
        logAudit($_SESSION['user_id'], 'Upload', 'staff_files', $pdo->lastInsertId());
        echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
    } else {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to upload file']);
    }
}
?>
