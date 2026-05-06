-- Retha's Hospital Database Schema
CREATE DATABASE IF NOT EXISTS rethas_hospital CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE rethas_hospital;

-- Staff table (updated with photo and user_id)
CREATE TABLE IF NOT EXISTS staff (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id VARCHAR(20) UNIQUE NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    phone VARCHAR(20),
    department VARCHAR(100) NOT NULL,
    position VARCHAR(100) NOT NULL,
    hire_date DATE NOT NULL,
    salary DECIMAL(10, 2),
    status ENUM('Active', 'On Leave', 'Terminated', 'Suspended') DEFAULT 'Active',
    address TEXT,
    emergency_contact VARCHAR(100),
    emergency_phone VARCHAR(20),
    qualifications TEXT,
    photo_path VARCHAR(500),
    user_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Staff files/documents table
CREATE TABLE IF NOT EXISTS staff_files (
    id INT AUTO_INCREMENT PRIMARY KEY,
    staff_id INT NOT NULL,
    file_name VARCHAR(255) NOT NULL,
    file_type VARCHAR(50),
    file_path VARCHAR(500),
    description TEXT,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (staff_id) REFERENCES staff(id) ON DELETE CASCADE
);

-- Hiring process tracking
CREATE TABLE IF NOT EXISTS hiring_process (
    id INT AUTO_INCREMENT PRIMARY KEY,
    staff_id INT NOT NULL,
    stage ENUM('Application', 'Interview', 'Background Check', 'Reference Check', 'Offer', 'Hired', 'Rejected') DEFAULT 'Application',
    notes TEXT,
    processed_by VARCHAR(100),
    processed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (staff_id) REFERENCES staff(id) ON DELETE CASCADE
);

-- Termination records
CREATE TABLE IF NOT EXISTS terminations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    staff_id INT NOT NULL,
    termination_date DATE NOT NULL,
    reason TEXT NOT NULL,
    terminated_by VARCHAR(100),
    exit_interview_notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (staff_id) REFERENCES staff(id) ON DELETE CASCADE
);

-- Users table for login
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('Admin', 'HR', 'Manager', 'Supervisor') DEFAULT 'HR',
    full_name VARCHAR(150),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert default admin user (password: admin123)
INSERT INTO users (username, password_hash, role, full_name) VALUES 
('admin', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Admin', 'System Administrator');

-- Sessions table for authentication
CREATE TABLE IF NOT EXISTS sessions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    session_token VARCHAR(255) UNIQUE NOT NULL,
    expires_at DATETIME NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Shift schedules table
CREATE TABLE IF NOT EXISTS shift_schedules (
    id INT AUTO_INCREMENT PRIMARY KEY,
    staff_id INT NOT NULL,
    shift_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    shift_type ENUM('Morning', 'Afternoon', 'Night', 'On Call') DEFAULT 'Morning',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (staff_id) REFERENCES staff(id) ON DELETE CASCADE
);

-- Time off/vacation requests table
CREATE TABLE IF NOT EXISTS time_off_requests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    staff_id INT NOT NULL,
    request_type ENUM('Vacation', 'Sick Leave', 'Personal', 'Bereavement', 'Other') NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    reason TEXT,
    status ENUM('Pending', 'Approved', 'Rejected') DEFAULT 'Pending',
    approved_by INT,
    approved_at DATETIME,
    rejection_reason TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (staff_id) REFERENCES staff(id) ON DELETE CASCADE,
    FOREIGN KEY (approved_by) REFERENCES users(id) ON DELETE SET NULL
);

-- Attendance records table
CREATE TABLE IF NOT EXISTS attendance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    staff_id INT NOT NULL,
    date DATE NOT NULL,
    check_in TIME,
    check_out TIME,
    status ENUM('Present', 'Absent', 'Late', 'Half Day') DEFAULT 'Present',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (staff_id) REFERENCES staff(id) ON DELETE CASCADE
);

-- Performance reviews table
CREATE TABLE IF NOT EXISTS performance_reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    staff_id INT NOT NULL,
    review_date DATE NOT NULL,
    reviewer_id INT NOT NULL,
    overall_rating INT CHECK (overall_rating BETWEEN 1 AND 5),
    strengths TEXT,
    areas_for_improvement TEXT,
    goals TEXT,
    comments TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (staff_id) REFERENCES staff(id) ON DELETE CASCADE,
    FOREIGN KEY (reviewer_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Training and certifications table
CREATE TABLE IF NOT EXISTS training_certifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    staff_id INT NOT NULL,
    training_name VARCHAR(255) NOT NULL,
    training_type ENUM('Certification', 'Course', 'Workshop', 'Seminar', 'Other') NOT NULL,
    provider VARCHAR(255),
    start_date DATE,
    end_date DATE,
    certificate_number VARCHAR(100),
    expiry_date DATE,
    status ENUM('In Progress', 'Completed', 'Expired') DEFAULT 'In Progress',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (staff_id) REFERENCES staff(id) ON DELETE CASCADE
);

-- Salary history table
CREATE TABLE IF NOT EXISTS salary_history (
    id INT AUTO_INCREMENT PRIMARY KEY,
    staff_id INT NOT NULL,
    old_salary DECIMAL(10, 2),
    new_salary DECIMAL(10, 2) NOT NULL,
    change_type ENUM('Hire', 'Raise', 'Promotion', 'Demotion', 'Adjustment') NOT NULL,
    effective_date DATE NOT NULL,
    reason TEXT,
    approved_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (staff_id) REFERENCES staff(id) ON DELETE CASCADE,
    FOREIGN KEY (approved_by) REFERENCES users(id) ON DELETE SET NULL
);

-- Onboarding checklist table
CREATE TABLE IF NOT EXISTS onboarding_checklist (
    id INT AUTO_INCREMENT PRIMARY KEY,
    staff_id INT NOT NULL,
    task_name VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    completed BOOLEAN DEFAULT FALSE,
    completed_by INT,
    completed_at DATETIME,
    notes TEXT,
    due_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (staff_id) REFERENCES staff(id) ON DELETE CASCADE,
    FOREIGN KEY (completed_by) REFERENCES users(id) ON DELETE SET NULL
);

-- Benefits table
CREATE TABLE IF NOT EXISTS benefits (
    id INT AUTO_INCREMENT PRIMARY KEY,
    staff_id INT NOT NULL,
    benefit_type ENUM('Health Insurance', 'Dental', 'Vision', 'Life Insurance', 'Retirement', 'Disability', 'Other') NOT NULL,
    plan_name VARCHAR(255),
    coverage_details TEXT,
    start_date DATE NOT NULL,
    end_date DATE,
    premium DECIMAL(10, 2),
    status ENUM('Active', 'Inactive', 'Pending') DEFAULT 'Active',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (staff_id) REFERENCES staff(id) ON DELETE CASCADE
);

-- Promotion/demotion tracking table
CREATE TABLE IF NOT EXISTS position_changes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    staff_id INT NOT NULL,
    change_type ENUM('Promotion', 'Demotion', 'Transfer') NOT NULL,
    old_position VARCHAR(100),
    old_department VARCHAR(100),
    new_position VARCHAR(100),
    new_department VARCHAR(100),
    effective_date DATE NOT NULL,
    reason TEXT,
    approved_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (staff_id) REFERENCES staff(id) ON DELETE CASCADE,
    FOREIGN KEY (approved_by) REFERENCES users(id) ON DELETE SET NULL
);

-- Messages table
CREATE TABLE IF NOT EXISTS messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    sender_id INT NOT NULL,
    receiver_id INT NOT NULL,
    subject VARCHAR(255),
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    read_at DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (receiver_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Announcements table
CREATE TABLE IF NOT EXISTS announcements (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    priority ENUM('Low', 'Normal', 'High', 'Urgent') DEFAULT 'Normal',
    target_audience ENUM('All', 'Admin', 'HR', 'Managers', 'Supervisors', 'Staff') DEFAULT 'All',
    created_by INT NOT NULL,
    expires_at DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE CASCADE
);

-- Audit logs table
CREATE TABLE IF NOT EXISTS audit_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    action VARCHAR(100) NOT NULL,
    table_name VARCHAR(50),
    record_id INT,
    old_values JSON,
    new_values JSON,
    ip_address VARCHAR(45),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Notifications table
CREATE TABLE IF NOT EXISTS notifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    notification_type VARCHAR(50) NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT,
    is_read BOOLEAN DEFAULT FALSE,
    link VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Reports table
CREATE TABLE IF NOT EXISTS reports (
    id INT AUTO_INCREMENT PRIMARY KEY,
    report_name VARCHAR(255) NOT NULL,
    report_type ENUM('Staff', 'Attendance', 'Performance', 'Salary', 'Departments', 'Custom') NOT NULL,
    parameters JSON,
    generated_by INT NOT NULL,
    file_path VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (generated_by) REFERENCES users(id) ON DELETE CASCADE
);

-- Insert sample staff data (50 employees)
INSERT INTO staff (employee_id, first_name, last_name, email, phone, department, position, hire_date, salary, status, address, emergency_contact, emergency_phone, qualifications) VALUES
('EMP001', 'John', 'Smith', 'john.smith@rethashospital.com', '555-0101', 'Emergency Medicine', 'Head Physician', '2018-03-15', 185000.00, 'Active', '123 Oak Street, Medical City', 'Jane Smith', '555-0102', 'MD, Board Certified in Emergency Medicine'),
('EMP002', 'Sarah', 'Johnson', 'sarah.johnson@rethashospital.com', '555-0103', 'Nursing', 'Chief Nursing Officer', '2017-06-20', 145000.00, 'Active', '456 Pine Avenue, Medical City', 'Michael Johnson', '555-0104', 'BSN, MSN, 15 years experience'),
('EMP003', 'Michael', 'Chen', 'michael.chen@rethashospital.com', '555-0105', 'Surgery', 'Senior Surgeon', '2019-01-10', 220000.00, 'Active', '789 Maple Drive, Medical City', 'Lisa Chen', '555-0106', 'MD, FACS, Specialization in Cardiothoracic Surgery'),
('EMP004', 'Emily', 'Davis', 'emily.davis@rethashospital.com', '555-0107', 'Pediatrics', 'Pediatrician', '2020-04-05', 165000.00, 'Active', '321 Elm Street, Medical City', 'Robert Davis', '555-0108', 'MD, Board Certified in Pediatrics'),
('EMP005', 'Robert', 'Wilson', 'robert.wilson@rethashospital.com', '555-0109', 'Radiology', 'Radiologist', '2018-08-12', 175000.00, 'Active', '654 Cedar Lane, Medical City', 'Mary Wilson', '555-0110', 'MD, Board Certified in Radiology'),
('EMP006', 'Lisa', 'Anderson', 'lisa.anderson@rethashospital.com', '555-0111', 'Pharmacy', 'Pharmacy Director', '2017-09-18', 135000.00, 'Active', '987 Birch Road, Medical City', 'David Anderson', '555-0112', 'PharmD, 12 years hospital pharmacy experience'),
('EMP007', 'David', 'Martinez', 'david.martinez@rethashospital.com', '555-0113', 'Laboratory', 'Lab Manager', '2019-05-22', 95000.00, 'Active', '147 Spruce Way, Medical City', 'Anna Martinez', '555-0114', 'MLS, MBA in Healthcare Administration'),
('EMP008', 'Jennifer', 'Taylor', 'jennifer.taylor@rethashospital.com', '555-0115', 'ICU', 'ICU Nurse Manager', '2018-11-30', 98000.00, 'Active', '258 Willow Court, Medical City', 'Chris Taylor', '555-0116', 'BSN, CCRN, MSN in progress'),
('EMP009', 'Christopher', 'Brown', 'christopher.brown@rethashospital.com', '555-0117', 'Orthopedics', 'Orthopedic Surgeon', '2019-07-14', 210000.00, 'Active', '369 Aspen Circle, Medical City', 'Michelle Brown', '555-0118', 'MD, Fellowship in Orthopedic Surgery'),
('EMP010', 'Amanda', 'Garcia', 'amanda.garcia@rethashospital.com', '555-0119', 'Cardiology', 'Cardiologist', '2020-02-28', 195000.00, 'Active', '753 Redwood Terrace, Medical City', 'James Garcia', '555-0120', 'MD, FACC, Interventional Cardiology'),
('EMP011', 'James', 'Rodriguez', 'james.rodriguez@rethashospital.com', '555-0121', 'Anesthesiology', 'Anesthesiologist', '2017-12-03', 205000.00, 'Active', '159 Sequoia Place, Medical City', 'Laura Rodriguez', '555-0122', 'MD, Board Certified in Anesthesiology'),
('EMP012', 'Jessica', 'Lee', 'jessica.lee@rethashospital.com', '555-0123', 'Oncology', 'Oncologist', '2019-09-09', 190000.00, 'Active', '357 Fir Lane, Medical City', 'Kevin Lee', '555-0124', 'MD, Board Certified in Medical Oncology'),
('EMP013', 'Matthew', 'Walker', 'matthew.walker@rethashospital.com', '555-0125', 'Neurology', 'Neurologist', '2020-06-15', 185000.00, 'Active', '486 Cypress Drive, Medical City', 'Rachel Walker', '555-0126', 'MD, Board Certified in Neurology'),
('EMP014', 'Ashley', 'Hall', 'ashley.hall@rethashospital.com', '555-0127', 'Obstetrics', 'OB/GYN', '2018-04-20', 175000.00, 'Active', '729 Hemlock Street, Medical City', 'Brian Hall', '555-0128', 'MD, Board Certified in Obstetrics and Gynecology'),
('EMP015', 'Daniel', 'Young', 'daniel.young@rethashospital.com', '555-0129', 'Psychiatry', 'Psychiatrist', '2019-11-11', 165000.00, 'Active', '846 Juniper Ave, Medical City', 'Stephanie Young', '555-0130', 'MD, Board Certified in Psychiatry'),
('EMP016', 'Nicole', 'King', 'nicole.king@rethashospital.com', '555-0131', 'Dermatology', 'Dermatologist', '2021-01-25', 170000.00, 'Active', '963 Poplar Road, Medical City', 'Mark King', '555-0132', 'MD, Board Certified in Dermatology'),
('EMP017', 'Ryan', 'Wright', 'ryan.wright@rethashospital.com', '555-0133', 'Urology', 'Urologist', '2018-07-08', 180000.00, 'Active', '159 Magnolia Way, Medical City', 'Tiffany Wright', '555-0134', 'MD, Board Certified in Urology'),
('EMP018', 'Stephanie', 'Lopez', 'stephanie.lopez@rethashospital.com', '555-0135', 'Gastroenterology', 'Gastroenterologist', '2020-08-19', 185000.00, 'Active', '357 Dogwood Court, Medical City', 'Carlos Lopez', '555-0136', 'MD, Board Certified in Gastroenterology'),
('EMP019', 'Kevin', 'Hill', 'kevin.hill@rethashospital.com', '555-0137', 'Pulmonology', 'Pulmonologist', '2019-03-30', 175000.00, 'Active', '486 Locust Lane, Medical City', 'Sandra Hill', '555-0138', 'MD, Board Certified in Pulmonary Medicine'),
('EMP020', 'Rachel', 'Scott', 'rachel.scott@rethashospital.com', '555-0139', 'Endocrinology', 'Endocrinologist', '2021-05-12', 165000.00, 'Active', '729 Sycamore Drive, Medical City', 'Jason Scott', '555-0140', 'MD, Board Certified in Endocrinology'),
('EMP021', 'Jason', 'Green', 'jason.green@rethashospital.com', '555-0141', 'Nephrology', 'Nephrologist', '2018-10-05', 180000.00, 'On Leave', '846 Chestnut Ave, Medical City', 'Angela Green', '555-0142', 'MD, Board Certified in Nephrology'),
('EMP022', 'Angela', 'Adams', 'angela.adams@rethashospital.com', '555-0143', 'Rheumatology', 'Rheumatologist', '2020-12-01', 160000.00, 'Active', '963 Walnut Street, Medical City', 'Paul Adams', '555-0144', 'MD, Board Certified in Rheumatology'),
('EMP023', 'Paul', 'Baker', 'paul.baker@rethashospital.com', '555-0145', 'Hematology', 'Hematologist', '2019-06-18', 170000.00, 'Active', '159 Hickory Place, Medical City', 'Diana Baker', '555-0146', 'MD, Board Certified in Hematology'),
('EMP024', 'Diana', 'Nelson', 'diana.nelson@rethashospital.com', '555-0147', 'Infectious Disease', 'Infectious Disease Specialist', '2021-03-22', 175000.00, 'Active', '357 Teak Road, Medical City', 'George Nelson', '555-0148', 'MD, MPH, Board Certified in Infectious Disease'),
('EMP025', 'Mark', 'Carter', 'mark.carter@rethashospital.com', '555-0149', 'Physical Therapy', 'PT Director', '2018-01-15', 92000.00, 'Active', '486 Mahogany Lane, Medical City', 'Karen Carter', '555-0150', 'DPT, OCS, 10 years experience'),
('EMP026', 'Karen', 'Mitchell', 'karen.mitchell@rethashospital.com', '555-0151', 'Occupational Therapy', 'OT Supervisor', '2019-08-07', 78000.00, 'Active', '729 Rosewood Drive, Medical City', 'Thomas Mitchell', '555-0152', 'MSOT, Certified Hand Therapist'),
('EMP027', 'Thomas', 'Perez', 'thomas.perez@rethashospital.com', '555-0153', 'Speech Therapy', 'Speech Pathologist', '2020-10-30', 72000.00, 'Active', '846 Ebony Court, Medical City', 'Maria Perez', '555-0154', 'MS-SLP, CCC-SLP'),
('EMP028', 'Sandra', 'Roberts', 'sandra.roberts@rethashospital.com', '555-0155', 'Nutrition', 'Clinical Dietitian', '2017-04-12', 65000.00, 'Active', '963 Beech Lane, Medical City', 'John Roberts', '555-0156', 'RD, CNSC, Certified Nutrition Support Clinician'),
('EMP029', 'George', 'Turner', 'george.turner@rethashospital.com', '555-0157', 'Social Work', 'Medical Social Worker', '2019-12-20', 58000.00, 'Active', '159 Ash Street, Medical City', 'Nancy Turner', '555-0158', 'MSW, LCSW'),
('EMP030', 'Nancy', 'Phillips', 'nancy.phillips@rethashospital.com', '555-0159', 'Respiratory Therapy', 'RT Supervisor', '2018-05-25', 68000.00, 'Active', '357 Cottonwood Ave, Medical City', 'Peter Phillips', '555-0160', 'RRT, RRT-NPS, 8 years experience'),
('EMP031', 'Brian', 'Campbell', 'brian.campbell@rethashospital.com', '555-0161', 'Radiology', 'Radiologic Technologist', '2021-07-03', 62000.00, 'Active', '486 Palm Drive, Medical City', 'Linda Campbell', '555-0162', 'ARRT(R), CT certified'),
('EMP032', 'Linda', 'Parker', 'linda.parker@rethashospital.com', '555-0163', 'MRI', 'MRI Technologist', '2020-11-17', 68000.00, 'Active', '729 Coconut Lane, Medical City', 'Steven Parker', '555-0164', 'ARRT(MR), 5 years experience'),
('EMP033', 'Steven', 'Evans', 'steven.evans@rethashospital.com', '555-0165', 'CT Scan', 'CT Technologist', '2019-02-14', 65000.00, 'Active', '846 Bamboo Road, Medical City', 'Donna Evans', '555-0166', 'ARRT(CT)'),
('EMP034', 'Donna', 'Edwards', 'donna.edwards@rethashospital.com', '555-0167', 'Ultrasound', 'Sonographer', '2018-09-28', 70000.00, 'Active', '963 Cactus Court, Medical City', 'Ronald Edwards', '555-0168', 'RDMS, RVT, OB/GYN and Vascular certified'),
('EMP035', 'Ronald', 'Collins', 'ronald.collins@rethashospital.com', '555-0169', 'Nuclear Medicine', 'Nuclear Medicine Tech', '2020-04-10', 75000.00, 'Active', '159 Fern Lane, Medical City', 'Betty Collins', '555-0170', 'CNMT, NMTCB certified'),
('EMP036', 'Betty', 'Stewart', 'betty.stewart@rethashospital.com', '555-0171', 'Emergency Medicine', 'ER Nurse', '2019-01-30', 72000.00, 'Active', '357 Ivy Street, Medical City', 'Kenneth Stewart', '555-0172', 'BSN, CEN, 6 years ER experience'),
('EMP037', 'Kenneth', 'Sanchez', 'kenneth.sanchez@rethashospital.com', '555-0173', 'ICU', 'ICU Nurse', '2018-06-08', 75000.00, 'Active', '486 Vine Drive, Medical City', 'Shirley Sanchez', '555-0174', 'BSN, CCRN, Progressive Care certified'),
('EMP038', 'Shirley', 'Morris', 'shirley.morris@rethashospital.com', '555-0175', 'Med-Surg', 'Medical Surgical Nurse', '2021-02-22', 65000.00, 'Active', '729 Moss Lane, Medical City', 'Joseph Morris', '555-0176', 'BSN, CMSRN'),
('EMP039', 'Joseph', 'Rogers', 'joseph.rogers@rethashospital.com', '555-0177', 'OR', 'Operating Room Nurse', '2019-10-15', 78000.00, 'Active', '846 Algae Ave, Medical City', 'Maria Rogers', '555-0178', 'BSN, CNOR'),
('EMP040', 'Maria', 'Reed', 'maria.reed@rethashospital.com', '555-0179', 'PACU', 'PACU Nurse', '2020-07-07', 76000.00, 'Active', '963 Seaweed Street, Medical City', 'Charles Reed', '555-0180', 'BSN, CPAN'),
('EMP041', 'Charles', 'Cook', 'charles.cook@rethashospital.com', '555-0181', 'Labor & Delivery', 'L&D Nurse', '2018-03-19', 74000.00, 'Active', '159 Coral Drive, Medical City', 'Catherine Cook', '555-0182', 'BSN, RNC-OB'),
('EMP042', 'Catherine', 'Morgan', 'catherine.morgan@rethashospital.com', '555-0183', 'NICU', 'NICU Nurse', '2020-09-01', 80000.00, 'Active', '357 Pearl Lane, Medical City', 'Wayne Morgan', '555-0184', 'BSN, RNC-NIC'),
('EMP043', 'Wayne', 'Bell', 'wayne.bell@rethashospital.com', '555-0185', 'Psychiatry', 'Psychiatric Nurse', '2019-05-12', 68000.00, 'Suspended', '486 Shell Road, Medical City', 'Katherine Bell', '555-0186', 'BSN, PMH-BC'),
('EMP044', 'Katherine', 'Murphy', 'katherine.murphy@rethashospital.com', '555-0187', 'Home Health', 'Home Health Nurse', '2021-08-30', 70000.00, 'Active', '729 Tide Court, Medical City', 'Arthur Murphy', '555-0188', 'BSN, CHPN'),
('EMP045', 'Arthur', 'Rivera', 'arthur.rivera@rethashospital.com', '555-0189', 'Case Management', 'Case Manager', '2018-12-05', 85000.00, 'Active', '846 Wave Avenue, Medical City', 'Christine Rivera', '555-0190', 'BSN, CCM'),
('EMP046', 'Christine', 'Cooper', 'christine.cooper@rethashospital.com', '555-0191', 'Quality', 'Quality Improvement Coordinator', '2020-03-14', 82000.00, 'Active', '963 Surf Lane, Medical City', 'Ralph Cooper', '555-0192', 'BSN, CPHQ, MHA'),
('EMP047', 'Ralph', 'Richardson', 'ralph.richardson@rethashospital.com', '555-0193', 'Infection Control', 'Infection Control Nurse', '2019-07-21', 78000.00, 'Active', '159 Beach Road, Medical City', 'Janet Richardson', '555-0194', 'BSN, CIC'),
('EMP048', 'Janet', 'Cox', 'janet.cox@rethashospital.com', '555-0195', 'Wound Care', 'Wound Care Nurse', '2021-06-10', 72000.00, 'Active', '357 Sand Street, Medical City', 'Bruce Cox', '555-0196', 'BSN, WCC, CWCN'),
('EMP049', 'Bruce', 'Howard', 'bruce.howard@rethashospital.com', '555-0197', 'Education', 'Nurse Educator', '2018-11-28', 90000.00, 'Active', '486 Dune Drive, Medical City', 'Carolyn Howard', '555-0198', 'MSN, RN-BC, Nursing Professional Development'),
('EMP050', 'Carolyn', 'Ward', 'carolyn.ward@rethashospital.com', '555-0199', 'Administration', 'Hospital Administrator', '2017-02-10', 250000.00, 'Active', '729 Coast Lane, Medical City', 'Harold Ward', '555-0200', 'MHA, FACHE, 20 years healthcare administration');
