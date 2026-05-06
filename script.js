// Demo Data Store
const demoData = {
    staff: [
        { id: 1, employee_id: 'EMP001', first_name: 'John', last_name: 'Smith', email: 'john.smith@rethashospital.com', phone: '555-0101', department: 'Emergency Medicine', position: 'Head Physician', hire_date: '2018-03-15', salary: 185000, status: 'Active', address: '123 Oak Street, Medical City', emergency_contact: 'Jane Smith', emergency_phone: '555-0102', qualifications: 'MD, Board Certified in Emergency Medicine' },
        { id: 2, employee_id: 'EMP002', first_name: 'Sarah', last_name: 'Johnson', email: 'sarah.johnson@rethashospital.com', phone: '555-0103', department: 'Nursing', position: 'Chief Nursing Officer', hire_date: '2017-06-20', salary: 145000, status: 'Active', address: '456 Pine Avenue, Medical City', emergency_contact: 'Michael Johnson', emergency_phone: '555-0104', qualifications: 'BSN, MSN, 15 years experience' },
        { id: 3, employee_id: 'EMP003', first_name: 'Michael', last_name: 'Chen', email: 'michael.chen@rethashospital.com', phone: '555-0105', department: 'Surgery', position: 'Senior Surgeon', hire_date: '2019-01-10', salary: 220000, status: 'Active', address: '789 Maple Drive, Medical City', emergency_contact: 'Lisa Chen', emergency_phone: '555-0106', qualifications: 'MD, FACS, Cardiothoracic Surgery' },
        { id: 4, employee_id: 'EMP004', first_name: 'Emily', last_name: 'Davis', email: 'emily.davis@rethashospital.com', phone: '555-0107', department: 'Pediatrics', position: 'Pediatrician', hire_date: '2020-04-05', salary: 165000, status: 'Active', address: '321 Elm Street, Medical City', emergency_contact: 'Robert Davis', emergency_phone: '555-0108', qualifications: 'MD, Board Certified in Pediatrics' },
        { id: 5, employee_id: 'EMP005', first_name: 'Robert', last_name: 'Wilson', email: 'robert.wilson@rethashospital.com', phone: '555-0109', department: 'Radiology', position: 'Radiologist', hire_date: '2018-08-12', salary: 175000, status: 'Active', address: '654 Cedar Lane, Medical City', emergency_contact: 'Mary Wilson', emergency_phone: '555-0110', qualifications: 'MD, Board Certified in Radiology' },
        { id: 6, employee_id: 'EMP006', first_name: 'Lisa', last_name: 'Anderson', email: 'lisa.anderson@rethashospital.com', phone: '555-0111', department: 'Pharmacy', position: 'Pharmacy Director', hire_date: '2017-09-18', salary: 135000, status: 'Active', address: '987 Birch Road, Medical City', emergency_contact: 'David Anderson', emergency_phone: '555-0112', qualifications: 'PharmD, 12 years hospital pharmacy experience' },
        { id: 7, employee_id: 'EMP007', first_name: 'David', last_name: 'Martinez', email: 'david.martinez@rethashospital.com', phone: '555-0113', department: 'Laboratory', position: 'Lab Manager', hire_date: '2019-05-22', salary: 95000, status: 'Active', address: '147 Spruce Way, Medical City', emergency_contact: 'Anna Martinez', emergency_phone: '555-0114', qualifications: 'MLS, MBA in Healthcare Administration' },
        { id: 8, employee_id: 'EMP008', first_name: 'Jennifer', last_name: 'Taylor', email: 'jennifer.taylor@rethashospital.com', phone: '555-0115', department: 'ICU', position: 'ICU Nurse Manager', hire_date: '2018-11-30', salary: 98000, status: 'Active', address: '258 Willow Court, Medical City', emergency_contact: 'Chris Taylor', emergency_phone: '555-0116', qualifications: 'BSN, CCRN, MSN in progress' },
        { id: 9, employee_id: 'EMP009', first_name: 'Christopher', last_name: 'Brown', email: 'christopher.brown@rethashospital.com', phone: '555-0117', department: 'Orthopedics', position: 'Orthopedic Surgeon', hire_date: '2019-07-14', salary: 210000, status: 'Active', address: '369 Aspen Circle, Medical City', emergency_contact: 'Michelle Brown', emergency_phone: '555-0118', qualifications: 'MD, Fellowship in Orthopedic Surgery' },
        { id: 10, employee_id: 'EMP010', first_name: 'Amanda', last_name: 'Garcia', email: 'amanda.garcia@rethashospital.com', phone: '555-0119', department: 'Cardiology', position: 'Cardiologist', hire_date: '2020-02-28', salary: 195000, status: 'Active', address: '753 Redwood Terrace, Medical City', emergency_contact: 'James Garcia', emergency_phone: '555-0120', qualifications: 'MD, FACC, Interventional Cardiology' }
    ],
    hiring: [
        { id: 1, employee_id: 'EMP011', first_name: 'James', last_name: 'Rodriguez', position: 'Anesthesiologist', stage: 'Interview', notes: 'Excellent candidate with 10+ years experience', hire_date: '2024-01-15' },
        { id: 2, employee_id: 'EMP012', first_name: 'Jessica', last_name: 'Lee', position: 'Oncologist', stage: 'Background Check', notes: 'References verified, waiting for background check', hire_date: '2024-02-01' },
        { id: 3, employee_id: 'EMP013', first_name: 'Matthew', last_name: 'Walker', position: 'Neurologist', stage: 'Application', notes: 'Recent grad from Johns Hopkins', hire_date: '2024-03-10' }
    ],
    files: [
        { id: 1, file_name: 'John_Smith_Resume.pdf', file_type: 'Resume', description: 'Updated resume 2023', uploaded_at: '2023-12-01', staff_id: 1 },
        { id: 2, file_name: 'Sarah_Johnson_Cert.pdf', file_type: 'Certificate', description: 'Nursing certification renewal', uploaded_at: '2023-11-15', staff_id: 2 },
        { id: 3, file_name: 'Michael_Chen_License.pdf', file_type: 'License', description: 'Medical license verification', uploaded_at: '2024-01-10', staff_id: 3 },
        { id: 4, file_name: 'Emily_Davis_Contract.pdf', file_type: 'Contract', description: 'Employment contract 2020', uploaded_at: '2020-04-05', staff_id: 4 }
    ],
    terminations: [
        { id: 1, employee_id: 'EMP020', first_name: 'Rachel', last_name: 'Scott', termination_date: '2023-12-01', reason: 'Resigned - pursuing private practice', terminated_by: 'Admin', exit_interview_notes: 'Positive departure, would rehire' },
        { id: 2, employee_id: 'EMP021', first_name: 'Jason', last_name: 'Green', termination_date: '2024-01-15', reason: 'Medical leave - extended', terminated_by: 'Admin', exit_interview_notes: 'Health reasons, benefits extended' }
    ],
    schedules: [
        { id: 1, employee_id: 'EMP001', first_name: 'John', last_name: 'Smith', shift_date: '2024-05-06', start_time: '08:00', end_time: '16:00', shift_type: 'Day', notes: 'ER shift' },
        { id: 2, employee_id: 'EMP002', first_name: 'Sarah', last_name: 'Johnson', shift_date: '2024-05-06', start_time: '16:00', end_time: '00:00', shift_type: 'Evening', notes: 'Nursing supervisor' },
        { id: 3, employee_id: 'EMP003', first_name: 'Michael', last_name: 'Chen', shift_date: '2024-05-07', start_time: '07:00', end_time: '19:00', shift_type: 'Day', notes: 'Surgery schedule' },
        { id: 4, employee_id: 'EMP004', first_name: 'Emily', last_name: 'Davis', shift_date: '2024-05-07', start_time: '09:00', end_time: '17:00', shift_type: 'Day', notes: 'Pediatrics rounds' },
        { id: 5, employee_id: 'EMP005', first_name: 'Robert', last_name: 'Wilson', shift_date: '2024-05-08', start_time: '08:00', end_time: '16:00', shift_type: 'Day', notes: 'Radiology department' }
    ],
    timeoff: [
        { id: 1, employee_id: 'EMP006', first_name: 'Lisa', last_name: 'Anderson', request_type: 'Vacation', start_date: '2024-05-15', end_date: '2024-05-22', reason: 'Family vacation to Hawaii', status: 'Approved' },
        { id: 2, employee_id: 'EMP007', first_name: 'David', last_name: 'Martinez', request_type: 'Sick Leave', start_date: '2024-05-10', end_date: '2024-05-12', reason: 'Flu symptoms', status: 'Approved' },
        { id: 3, employee_id: 'EMP008', first_name: 'Jennifer', last_name: 'Taylor', request_type: 'Personal', start_date: '2024-05-20', end_date: '2024-05-21', reason: 'Child school event', status: 'Pending' },
        { id: 4, employee_id: 'EMP009', first_name: 'Christopher', last_name: 'Brown', request_type: 'Vacation', start_date: '2024-06-01', end_date: '2024-06-10', reason: 'Summer break', status: 'Pending' }
    ],
    attendance: [
        { id: 1, employee_id: 'EMP001', first_name: 'John', last_name: 'Smith', date: '2024-05-06', check_in: '07:55', check_out: '16:05', status: 'Present', notes: '' },
        { id: 2, employee_id: 'EMP002', first_name: 'Sarah', last_name: 'Johnson', date: '2024-05-06', check_in: '15:50', check_out: '00:10', status: 'Present', notes: 'Night shift supervisor' },
        { id: 3, employee_id: 'EMP003', first_name: 'Michael', last_name: 'Chen', date: '2024-05-06', check_in: '07:00', check_out: '19:30', status: 'Present', notes: 'Emergency surgery overtime' },
        { id: 4, employee_id: 'EMP004', first_name: 'Emily', last_name: 'Davis', date: '2024-05-06', check_in: null, check_out: null, status: 'Absent', notes: 'Called in sick' },
        { id: 5, employee_id: 'EMP005', first_name: 'Robert', last_name: 'Wilson', date: '2024-05-06', check_in: '08:15', check_out: '16:00', status: 'Late', notes: 'Traffic delay' }
    ],
    performance: [
        { id: 1, employee_id: 'EMP001', first_name: 'John', last_name: 'Smith', review_date: '2023-12-15', reviewer_name: 'Dr. Williams', overall_rating: 5, strengths: 'Exceptional patient care, leadership skills, mentoring junior doctors', areas_for_improvement: 'Work on delegation', goals: 'Complete advanced trauma certification', comments: 'Outstanding performance this year' },
        { id: 2, employee_id: 'EMP002', first_name: 'Sarah', last_name: 'Johnson', review_date: '2023-12-10', reviewer_name: 'Admin', overall_rating: 4, strengths: 'Strong team management, policy implementation', areas_for_improvement: 'Budget planning', goals: 'Reduce nursing turnover by 10%', comments: 'Very effective nursing director' },
        { id: 3, employee_id: 'EMP003', first_name: 'Michael', last_name: 'Chen', review_date: '2023-11-20', reviewer_name: 'Dr. Patel', overall_rating: 5, strengths: 'Surgical precision, innovative techniques', areas_for_improvement: 'Research publications', goals: 'Publish 2 papers this year', comments: 'Top surgeon in the department' }
    ],
    training: [
        { id: 1, employee_id: 'EMP001', first_name: 'John', last_name: 'Smith', training_name: 'Advanced Trauma Life Support', training_type: 'Certification', provider: 'American College of Surgeons', status: 'Completed', expiry_date: '2025-03-15' },
        { id: 2, employee_id: 'EMP002', first_name: 'Sarah', last_name: 'Johnson', training_name: 'Leadership in Healthcare', training_type: 'Workshop', provider: 'Harvard Medical School', status: 'In Progress', expiry_date: null },
        { id: 3, employee_id: 'EMP003', first_name: 'Michael', last_name: 'Chen', training_name: 'Robotic Surgery Certification', training_type: 'Certification', provider: 'Intuitive Surgical', status: 'Completed', expiry_date: '2025-06-01' },
        { id: 4, employee_id: 'EMP004', first_name: 'Emily', last_name: 'Davis', training_name: 'Pediatric Emergency Care', training_type: 'Course', provider: 'AAP', status: 'Scheduled', expiry_date: null }
    ],
    salary: [
        { id: 1, employee_id: 'EMP001', first_name: 'John', last_name: 'Smith', old_salary: 170000, new_salary: 185000, change_type: 'Annual Raise', effective_date: '2024-01-01', reason: 'Merit increase - exceeded goals' },
        { id: 2, employee_id: 'EMP002', first_name: 'Sarah', last_name: 'Johnson', old_salary: 135000, new_salary: 145000, change_type: 'Promotion', effective_date: '2023-06-15', reason: 'Promoted to Chief Nursing Officer' },
        { id: 3, employee_id: 'EMP003', first_name: 'Michael', last_name: 'Chen', old_salary: 200000, new_salary: 220000, change_type: 'Annual Raise', effective_date: '2024-01-01', reason: 'Retention bonus' }
    ],
    onboarding: [
        { id: 1, employee_id: 'EMP010', first_name: 'Amanda', last_name: 'Garcia', task_name: 'Complete HR paperwork', category: 'HR', due_date: '2020-03-01', completed: true, completed_by_name: 'HR Manager' },
        { id: 2, employee_id: 'EMP010', first_name: 'Amanda', last_name: 'Garcia', task_name: 'IT system access setup', category: 'IT', due_date: '2020-03-05', completed: true, completed_by_name: 'IT Admin' },
        { id: 3, employee_id: 'EMP010', first_name: 'Amanda', last_name: 'Garcia', task_name: 'Department orientation', category: 'Training', due_date: '2020-03-10', completed: true, completed_by_name: 'Dr. Williams' },
        { id: 4, employee_id: 'EMP010', first_name: 'Amanda', last_name: 'Garcia', task_name: 'Benefits enrollment', category: 'HR', due_date: '2020-03-15', completed: false, completed_by_name: null },
        { id: 5, employee_id: 'EMP011', first_name: 'James', last_name: 'Rodriguez', task_name: 'Complete HR paperwork', category: 'HR', due_date: '2024-02-01', completed: true, completed_by_name: 'HR Manager' },
        { id: 6, employee_id: 'EMP011', first_name: 'James', last_name: 'Rodriguez', task_name: 'Credential verification', category: 'Compliance', due_date: '2024-02-15', completed: false, completed_by_name: null }
    ],
    benefits: [
        { id: 1, employee_id: 'EMP001', first_name: 'John', last_name: 'Smith', benefit_type: 'Health Insurance', plan_name: 'Gold Plan PPO', start_date: '2018-04-01', end_date: null, status: 'Active' },
        { id: 2, employee_id: 'EMP001', first_name: 'John', last_name: 'Smith', benefit_type: '401(k)', plan_name: 'Retirement Plan', start_date: '2018-04-01', end_date: null, status: 'Active' },
        { id: 3, employee_id: 'EMP002', first_name: 'Sarah', last_name: 'Johnson', benefit_type: 'Health Insurance', plan_name: 'Gold Plan PPO', start_date: '2017-07-01', end_date: null, status: 'Active' },
        { id: 4, employee_id: 'EMP002', first_name: 'Sarah', last_name: 'Johnson', benefit_type: 'Dental', plan_name: 'Dental Plus', start_date: '2017-07-01', end_date: null, status: 'Active' }
    ],
    position_changes: [
        { id: 1, employee_id: 'EMP002', first_name: 'Sarah', last_name: 'Johnson', change_type: 'Promotion', old_position: 'Nurse Manager', old_department: 'Nursing', new_position: 'Chief Nursing Officer', new_department: 'Nursing', effective_date: '2023-06-15', reason: 'Exemplary leadership and 15 years experience' },
        { id: 2, employee_id: 'EMP007', first_name: 'David', last_name: 'Martinez', change_type: 'Transfer', old_position: 'Lab Technician', old_department: 'Pathology', new_position: 'Lab Manager', new_department: 'Laboratory', effective_date: '2019-05-22', reason: 'Department reorganization' }
    ],
    messages: [
        { id: 1, sender_name: 'Admin', receiver_name: 'John Smith', subject: 'Schedule Change', message: 'Your shift on Friday has been moved to Saturday.', created_at: '2024-05-05T10:00:00', is_read: true },
        { id: 2, sender_name: 'Sarah Johnson', receiver_name: 'Admin', subject: 'Time Off Request', message: 'Please approve my vacation request for next month.', created_at: '2024-05-04T14:30:00', is_read: false },
        { id: 3, sender_name: 'Dr. Williams', receiver_name: 'All Staff', subject: 'Department Meeting', message: 'Monthly department meeting tomorrow at 9 AM.', created_at: '2024-05-06T08:00:00', is_read: false }
    ],
    announcements: [
        { id: 1, title: 'New COVID-19 Protocols', content: 'Updated guidelines for patient screening and PPE usage effective immediately. All staff must complete online training by Friday.', priority: 'High', target_audience: 'All Staff', created_by_name: 'Admin', expires_at: '2024-05-15' },
        { id: 2, title: 'Employee of the Month', content: 'Congratulations to Sarah Johnson for being selected as Employee of the Month for April 2024!', priority: 'Medium', target_audience: 'All Staff', created_by_name: 'HR Department', expires_at: '2024-06-01' },
        { id: 3, title: 'Cafeteria Menu Update', content: 'New healthy options added to the cafeteria menu including vegan and gluten-free meals.', priority: 'Low', target_audience: 'All Staff', created_by_name: 'Facilities', expires_at: null }
    ],
    reports: [
        { id: 1, report_name: 'Q1 2024 Staffing Report', report_type: 'Quarterly', generated_by_name: 'Admin', created_at: '2024-04-01T09:00:00' },
        { id: 2, report_name: 'Turnover Analysis 2023', report_type: 'Annual', generated_by_name: 'HR Manager', created_at: '2024-01-15T11:00:00' },
        { id: 3, report_name: 'Salary Benchmark Report', report_type: 'Analytics', generated_by_name: 'Finance', created_at: '2024-03-20T14:00:00' }
    ],
    notifications: [
        { id: 1, title: 'Time Off Approved', message: 'Your vacation request for May 15-22 has been approved.', created_at: '2024-05-05T16:00:00', is_read: false },
        { id: 2, title: 'New Hire Alert', message: 'James Rodriguez has completed onboarding.', created_at: '2024-05-04T10:00:00', is_read: false },
        { id: 3, title: 'Training Due', message: 'Advanced Trauma Life Support certification expires in 30 days.', created_at: '2024-05-06T08:00:00', is_read: true }
    ]
};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadDashboard();
    loadDepartments();
});

// Navigation
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
        
        const section = this.dataset.section;
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        document.getElementById(section).classList.add('active');
        
        // Load data for the section
        if (section === 'dashboard') loadDashboard();
        if (section === 'staff') loadStaff();
        if (section === 'scheduling') loadSchedules();
        if (section === 'timeoff') loadTimeOff();
        if (section === 'attendance') loadAttendance();
        if (section === 'performance') loadPerformance();
        if (section === 'training') loadTraining();
        if (section === 'salary') loadSalary();
        if (section === 'onboarding') loadOnboarding();
        if (section === 'benefits') loadBenefits();
        if (section === 'position') loadPositionChanges();
        if (section === 'hiring') loadHiring();
        if (section === 'files') loadFiles();
        if (section === 'termination') loadTerminations();
        if (section === 'messages') loadMessages();
        if (section === 'announcements') loadAnnouncements();
        if (section === 'reports') loadReports();
    });
});

// Dashboard
function loadDashboard() {
    const staff = demoData.staff;
    const stats = {
        total: staff.length,
        active: staff.filter(s => s.status === 'Active').length,
        onLeave: staff.filter(s => s.status === 'On Leave').length,
        terminated: demoData.terminations.length,
        suspended: staff.filter(s => s.status === 'Suspended').length,
        departments: [...new Set(staff.map(s => s.department))].length
    };
    
    document.getElementById('totalStaff').textContent = stats.total || 0;
    document.getElementById('activeStaff').textContent = stats.active || 0;
    document.getElementById('onLeaveStaff').textContent = stats.onLeave || 0;
    document.getElementById('terminatedStaff').textContent = stats.terminated || 0;
    document.getElementById('suspendedStaff').textContent = stats.suspended || 0;
    document.getElementById('totalDepartments').textContent = stats.departments || 0;
    
    // Load recent hires
    const recentHires = staff.slice(0, 5);
    const recentHiresContainer = document.getElementById('recentHires');
    recentHiresContainer.innerHTML = '';
    
    if (recentHires.length === 0) {
        recentHiresContainer.innerHTML = '<p class="empty-state">No recent hires</p>';
    } else {
        recentHires.forEach(hire => {
            const item = document.createElement('div');
            item.className = 'activity-item';
            item.innerHTML = `
                <div>
                    <span class="name">${hire.first_name} ${hire.last_name}</span>
                    <span class="position"> - ${hire.position}</span>
                </div>
                <small>${hire.hire_date}</small>
            `;
            recentHiresContainer.appendChild(item);
        });
    }
}

// Staff
function loadStaff() {
    const staff = demoData.staff;
    renderStaffTable(staff);
    populateStaffSelects(staff);
}

function renderStaffTable(staff) {
    const tbody = document.getElementById('staffTableBody');
    tbody.innerHTML = '';
    
    if (staff.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="empty-state">No staff found</td></tr>';
        return;
    }
    
    staff.forEach(member => {
        const statusClass = member.status.toLowerCase().replace(' ', '-');
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><input type="checkbox" class="staff-checkbox" value="${member.id}"></td>
            <td>${member.employee_id}</td>
            <td>${member.first_name} ${member.last_name}</td>
            <td>${member.email}</td>
            <td>${member.department}</td>
            <td>${member.position}</td>
            <td><span class="status-badge status-${statusClass}">${member.status}</span></td>
            <td class="actions">
                <button class="btn btn-sm btn-info" onclick="editStaff(${member.id})">Edit</button>
                <button class="btn btn-sm btn-danger" onclick="confirmDeleteStaff(${member.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function loadDepartments() {
    const staff = demoData.staff;
    const departments = [...new Set(staff.map(s => s.department))];
    const select = document.getElementById('filterDepartment');
    select.innerHTML = '<option value="">All Departments</option>';
    departments.forEach(dept => {
        const option = document.createElement('option');
        option.value = dept;
        option.textContent = dept;
        select.appendChild(option);
    });
}

function populateStaffSelects(staff) {
    const selects = [
        document.getElementById('hiringStaff'),
        document.getElementById('fileStaff'),
        document.getElementById('staffFileSelect'),
        document.getElementById('terminationStaff'),
        document.getElementById('scheduleStaff'),
        document.getElementById('timeOffStaff'),
        document.getElementById('attendanceStaff'),
        document.getElementById('performanceStaff'),
        document.getElementById('trainingStaff'),
        document.getElementById('salaryStaff'),
        document.getElementById('onboardingStaff'),
        document.getElementById('benefitsStaff'),
        document.getElementById('positionStaff'),
        document.getElementById('receiverStaff')
    ];
    
    selects.forEach(select => {
        if (!select) return;
        const currentValue = select.value;
        select.innerHTML = '<option value="">Select Staff Member</option>';
        
        staff.forEach(member => {
            const option = document.createElement('option');
            option.value = member.id;
            option.textContent = `${member.employee_id} - ${member.first_name} ${member.last_name}`;
            select.appendChild(option);
        });
        
        if (currentValue) select.value = currentValue;
    });
}

function openAddStaffModal() {
    document.getElementById('staffModalTitle').textContent = 'Add New Staff';
    document.getElementById('staffForm').reset();
    document.getElementById('staffId').value = '';
    document.getElementById('staffModal').style.display = 'block';
}

function editStaff(id) {
    const staff = demoData.staff.find(s => s.id === id);
    if (!staff) return;
    
    document.getElementById('staffModalTitle').textContent = 'Edit Staff';
    document.getElementById('staffId').value = staff.id;
    document.getElementById('employeeId').value = staff.employee_id;
    document.getElementById('firstName').value = staff.first_name;
    document.getElementById('lastName').value = staff.last_name;
    document.getElementById('email').value = staff.email;
    document.getElementById('phone').value = staff.phone || '';
    document.getElementById('department').value = staff.department;
    document.getElementById('position').value = staff.position;
    document.getElementById('hireDate').value = staff.hire_date;
    document.getElementById('salary').value = staff.salary || '';
    document.getElementById('status').value = staff.status;
    document.getElementById('address').value = staff.address || '';
    document.getElementById('emergencyContact').value = staff.emergency_contact || '';
    document.getElementById('emergencyPhone').value = staff.emergency_phone || '';
    document.getElementById('qualifications').value = staff.qualifications || '';
    
    document.getElementById('staffModal').style.display = 'block';
}

function saveStaff(e) {
    e.preventDefault();
    
    const id = document.getElementById('staffId').value;
    const data = {
        id: id ? parseInt(id) : demoData.staff.length + 1,
        employee_id: document.getElementById('employeeId').value,
        first_name: document.getElementById('firstName').value,
        last_name: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        department: document.getElementById('department').value,
        position: document.getElementById('position').value,
        hire_date: document.getElementById('hireDate').value,
        salary: parseFloat(document.getElementById('salary').value) || 0,
        status: document.getElementById('status').value,
        address: document.getElementById('address').value,
        emergency_contact: document.getElementById('emergencyContact').value,
        emergency_phone: document.getElementById('emergencyPhone').value,
        qualifications: document.getElementById('qualifications').value
    };
    
    if (id) {
        const index = demoData.staff.findIndex(s => s.id === parseInt(id));
        if (index !== -1) demoData.staff[index] = data;
    } else {
        demoData.staff.push(data);
    }
    
    closeModal('staffModal');
    loadStaff();
    loadDepartments();
    alert('Staff saved successfully!');
}

function deleteStaff(id) {
    if (!confirm('Are you sure you want to delete this staff member?')) return;
    
    demoData.staff = demoData.staff.filter(s => s.id !== id);
    loadStaff();
    loadDepartments();
    alert('Staff deleted successfully!');
}

function searchStaff() {
    const search = document.getElementById('searchStaff').value.toLowerCase();
    const rows = document.querySelectorAll('#staffTableBody tr');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(search) ? '' : 'none';
    });
}

function filterStaff() {
    const department = document.getElementById('filterDepartment').value;
    const status = document.getElementById('filterStatus')?.value || '';
    
    let staff = [...demoData.staff];
    
    if (department) {
        staff = staff.filter(s => s.department === department);
    }
    if (status) {
        staff = staff.filter(s => s.status === status);
    }
    
    renderStaffTable(staff);
}

function toggleSelectAll() {
    const selectAll = document.getElementById('selectAllStaff').checked;
    document.querySelectorAll('#staffTableBody input[type="checkbox"]').forEach(cb => {
        cb.checked = selectAll;
    });
}

function bulkDeleteStaff() {
    const selected = [];
    document.querySelectorAll('#staffTableBody input[type="checkbox"]:checked').forEach(cb => {
        selected.push(parseInt(cb.value));
    });
    
    if (selected.length === 0) {
        alert('No staff selected');
        return;
    }
    
    if (!confirm(`Delete ${selected.length} staff members?`)) return;
    
    demoData.staff = demoData.staff.filter(s => !selected.includes(s.id));
    loadStaff();
    alert(`${selected.length} staff members deleted!`);
}

function confirmDeleteStaff(id) {
    document.getElementById('confirmMessage').textContent = 'Are you sure you want to delete this staff member?';
    document.getElementById('confirmModal').style.display = 'block';
    document.getElementById('confirmButton').onclick = () => {
        deleteStaff(id);
        closeModal('confirmModal');
    };
}

// Hiring
function loadHiring() {
    const hiring = demoData.hiring;
    const tbody = document.getElementById('hiringTableBody');
    tbody.innerHTML = '';
    
    if (hiring.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="empty-state">No hiring processes</td></tr>';
        return;
    }
    
    hiring.forEach(process => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${process.employee_id}</td>
            <td>${process.first_name} ${process.last_name}</td>
            <td>${process.position}</td>
            <td><span class="status-badge status-active">${process.stage}</span></td>
            <td>${process.notes || '-'}</td>
            <td class="actions">
                <button class="btn btn-sm btn-info" onclick="updateHiringStage(${process.id})">Update</button>
                <button class="btn btn-sm btn-danger" onclick="deleteHiring(${process.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function openHiringModal() {
    document.getElementById('hiringForm').reset();
    document.getElementById('hiringModal').style.display = 'block';
}

function saveHiring(e) {
    e.preventDefault();
    
    const staffId = parseInt(document.getElementById('hiringStaff').value);
    const staff = demoData.staff.find(s => s.id === staffId);
    
    const data = {
        id: demoData.hiring.length + 1,
        employee_id: staff ? staff.employee_id : 'NEW',
        first_name: staff ? staff.first_name : 'New',
        last_name: staff ? staff.last_name : 'Hire',
        position: document.getElementById('hiringStage').value,
        stage: document.getElementById('hiringStage').value,
        notes: document.getElementById('hiringNotes').value,
        hire_date: new Date().toISOString().split('T')[0]
    };
    
    demoData.hiring.push(data);
    closeModal('hiringModal');
    loadHiring();
    alert('Hiring process saved successfully!');
}

function updateHiringStage(id) {
    const newStage = prompt('Enter new stage (Application, Interview, Background Check, Reference Check, Offer, Hired, Rejected):');
    if (!newStage) return;
    
    const index = demoData.hiring.findIndex(h => h.id === id);
    if (index !== -1) {
        demoData.hiring[index].stage = newStage;
        loadHiring();
        alert('Hiring stage updated!');
    }
}

function deleteHiring(id) {
    if (!confirm('Are you sure you want to delete this hiring process?')) return;
    demoData.hiring = demoData.hiring.filter(h => h.id !== id);
    loadHiring();
    alert('Hiring process deleted!');
}

// Files
function loadFiles() {
    const files = demoData.files;
    const tbody = document.getElementById('filesTableBody');
    tbody.innerHTML = '';
    
    if (files.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="empty-state">No files uploaded</td></tr>';
        return;
    }
    
    files.forEach(file => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${file.file_name}</td>
            <td>${file.file_type}</td>
            <td>${file.description || '-'}</td>
            <td>${new Date(file.uploaded_at).toLocaleDateString()}</td>
            <td class="actions">
                <button class="btn btn-sm btn-danger" onclick="deleteFile(${file.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function loadStaffFiles() {
    const staffId = document.getElementById('staffFileSelect').value;
    if (!staffId) {
        loadFiles();
        return;
    }
    
    const files = demoData.files.filter(f => f.staff_id === parseInt(staffId));
    const tbody = document.getElementById('filesTableBody');
    tbody.innerHTML = '';
    
    if (files.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="empty-state">No files for this staff member</td></tr>';
        return;
    }
    
    files.forEach(file => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${file.file_name}</td>
            <td>${file.file_type}</td>
            <td>${file.description || '-'}</td>
            <td>${new Date(file.uploaded_at).toLocaleDateString()}</td>
            <td class="actions">
                <button class="btn btn-sm btn-danger" onclick="deleteFile(${file.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function openFileModal() {
    document.getElementById('fileForm').reset();
    document.getElementById('fileModal').style.display = 'block';
}

function saveFile(e) {
    e.preventDefault();
    
    const data = {
        id: demoData.files.length + 1,
        staff_id: parseInt(document.getElementById('fileStaff').value),
        file_name: document.getElementById('fileName').value,
        file_type: document.getElementById('fileType').value,
        description: document.getElementById('fileDescription').value,
        uploaded_at: new Date().toISOString().split('T')[0]
    };
    
    demoData.files.push(data);
    closeModal('fileModal');
    loadFiles();
    alert('File uploaded successfully!');
}

function deleteFile(id) {
    if (!confirm('Are you sure you want to delete this file?')) return;
    demoData.files = demoData.files.filter(f => f.id !== id);
    loadFiles();
    alert('File deleted!');
}

// Terminations
function loadTerminations() {
    const terminations = demoData.terminations;
    const tbody = document.getElementById('terminationTableBody');
    tbody.innerHTML = '';
    
    if (terminations.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="empty-state">No terminations recorded</td></tr>';
        return;
    }
    
    terminations.forEach(term => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${term.employee_id}</td>
            <td>${term.first_name} ${term.last_name}</td>
            <td>${term.termination_date}</td>
            <td>${term.reason}</td>
            <td>${term.terminated_by}</td>
            <td class="actions">
                <button class="btn btn-sm btn-danger" onclick="deleteTermination(${term.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function openTerminationModal() {
    document.getElementById('terminationForm').reset();
    document.getElementById('terminationModal').style.display = 'block';
}

function saveTermination(e) {
    e.preventDefault();
    
    const staffId = parseInt(document.getElementById('terminationStaff').value);
    const staff = demoData.staff.find(s => s.id === staffId);
    
    const data = {
        id: demoData.terminations.length + 1,
        employee_id: staff ? staff.employee_id : 'N/A',
        first_name: staff ? staff.first_name : 'Unknown',
        last_name: staff ? staff.last_name : '',
        staff_id: staffId,
        termination_date: document.getElementById('terminationDate').value,
        reason: document.getElementById('terminationReason').value,
        terminated_by: document.getElementById('terminatedBy').value,
        exit_interview_notes: document.getElementById('exitInterviewNotes').value
    };
    
    demoData.terminations.push(data);
    
    // Update staff status
    if (staff) staff.status = 'Terminated';
    
    closeModal('terminationModal');
    loadTerminations();
    loadStaff();
    alert('Termination processed successfully!');
}

function deleteTermination(id) {
    if (!confirm('Are you sure you want to delete this termination record?')) return;
    demoData.terminations = demoData.terminations.filter(t => t.id !== id);
    loadTerminations();
    alert('Termination record deleted!');
}

// Modal functions
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}

// Scheduling
function loadSchedules() {
    const schedules = demoData.schedules;
    const tbody = document.getElementById('scheduleTableBody');
    tbody.innerHTML = '';
    
    if (schedules.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="empty-state">No schedules found</td></tr>';
        return;
    }
    
    schedules.forEach(s => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${s.employee_id} - ${s.first_name} ${s.last_name}</td>
            <td>${s.shift_date}</td>
            <td>${s.start_time}</td>
            <td>${s.end_time}</td>
            <td>${s.shift_type}</td>
            <td>${s.notes || '-'}</td>
            <td class="actions">
                <button class="btn btn-sm btn-danger" onclick="deleteSchedule(${s.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function openScheduleModal() {
    document.getElementById('scheduleForm').reset();
    document.getElementById('scheduleModal').style.display = 'block';
}

function saveSchedule(e) {
    e.preventDefault();
    const staffId = parseInt(document.getElementById('scheduleStaff').value);
    const staff = demoData.staff.find(s => s.id === staffId);
    const data = {
        id: demoData.schedules.length + 1,
        employee_id: staff ? staff.employee_id : 'N/A',
        first_name: staff ? staff.first_name : 'Unknown',
        last_name: staff ? staff.last_name : '',
        staff_id: staffId,
        shift_date: document.getElementById('shiftDate').value,
        start_time: document.getElementById('startTime').value,
        end_time: document.getElementById('endTime').value,
        shift_type: document.getElementById('shiftType').value,
        notes: document.getElementById('scheduleNotes').value
    };
    demoData.schedules.push(data);
    closeModal('scheduleModal');
    loadSchedules();
    alert('Schedule saved!');
}

function deleteSchedule(id) {
    if (!confirm('Delete this schedule?')) return;
    demoData.schedules = demoData.schedules.filter(s => s.id !== id);
    loadSchedules();
}

// Time Off
function loadTimeOff() {
    const timeoff = demoData.timeoff;
    const tbody = document.getElementById('timeOffTableBody');
    tbody.innerHTML = '';
    
    if (timeoff.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="empty-state">No time off requests</td></tr>';
        return;
    }
    
    timeoff.forEach(t => {
        const statusClass = t.status.toLowerCase();
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${t.employee_id} - ${t.first_name} ${t.last_name}</td>
            <td>${t.request_type}</td>
            <td>${t.start_date}</td>
            <td>${t.end_date}</td>
            <td>${t.reason || '-'}</td>
            <td><span class="status-badge status-${statusClass}">${t.status}</span></td>
            <td class="actions">
                ${t.status === 'Pending' ? `
                    <button class="btn btn-sm btn-info" onclick="approveTimeOff(${t.id}, 'Approved')">Approve</button>
                    <button class="btn btn-sm btn-warning" onclick="approveTimeOff(${t.id}, 'Rejected')">Reject</button>
                ` : ''}
                <button class="btn btn-sm btn-danger" onclick="deleteTimeOff(${t.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function openTimeOffModal() {
    document.getElementById('timeOffForm').reset();
    document.getElementById('timeOffModal').style.display = 'block';
}

function saveTimeOff(e) {
    e.preventDefault();
    const staffId = parseInt(document.getElementById('timeOffStaff').value);
    const staff = demoData.staff.find(s => s.id === staffId);
    const data = {
        id: demoData.timeoff.length + 1,
        employee_id: staff ? staff.employee_id : 'N/A',
        first_name: staff ? staff.first_name : 'Unknown',
        last_name: staff ? staff.last_name : '',
        staff_id: staffId,
        request_type: document.getElementById('requestType').value,
        start_date: document.getElementById('timeOffStartDate').value,
        end_date: document.getElementById('timeOffEndDate').value,
        reason: document.getElementById('timeOffReason').value,
        status: 'Pending',
        requested_at: new Date().toISOString().split('T')[0]
    };
    demoData.timeoff.push(data);
    closeModal('timeOffModal');
    loadTimeOff();
    alert('Time off request submitted!');
}

function approveTimeOff(id, status) {
    const index = demoData.timeoff.findIndex(t => t.id === id);
    if (index !== -1) {
        demoData.timeoff[index].status = status;
        loadTimeOff();
    }
}

function deleteTimeOff(id) {
    if (!confirm('Delete this request?')) return;
    demoData.timeoff = demoData.timeoff.filter(t => t.id !== id);
    loadTimeOff();
}

// Attendance
function loadAttendance() {
    const attendance = demoData.attendance;
    const tbody = document.getElementById('attendanceTableBody');
    tbody.innerHTML = '';
    
    if (attendance.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="empty-state">No attendance records</td></tr>';
        return;
    }
    
    attendance.forEach(a => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${a.employee_id} - ${a.first_name} ${a.last_name}</td>
            <td>${a.date}</td>
            <td>${a.check_in || '-'}</td>
            <td>${a.check_out || '-'}</td>
            <td>${a.status}</td>
            <td>${a.notes || '-'}</td>
            <td class="actions">
                <button class="btn btn-sm btn-danger" onclick="deleteAttendance(${a.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function openAttendanceModal() {
    document.getElementById('attendanceForm').reset();
    document.getElementById('attendanceModal').style.display = 'block';
}

function saveAttendance(e) {
    e.preventDefault();
    const staffId = parseInt(document.getElementById('attendanceStaff').value);
    const staff = demoData.staff.find(s => s.id === staffId);
    const data = {
        id: demoData.attendance.length + 1,
        employee_id: staff ? staff.employee_id : 'N/A',
        first_name: staff ? staff.first_name : 'Unknown',
        last_name: staff ? staff.last_name : '',
        staff_id: staffId,
        date: document.getElementById('attendanceDate').value,
        check_in: document.getElementById('checkIn').value,
        check_out: document.getElementById('checkOut').value,
        status: document.getElementById('attendanceStatus').value,
        notes: document.getElementById('attendanceNotes').value
    };
    demoData.attendance.push(data);
    closeModal('attendanceModal');
    loadAttendance();
    alert('Attendance recorded!');
}

function deleteAttendance(id) {
    if (!confirm('Delete this record?')) return;
    demoData.attendance = demoData.attendance.filter(a => a.id !== id);
    loadAttendance();
}

// Performance
function loadPerformance() {
    const performance = demoData.performance;
    const tbody = document.getElementById('performanceTableBody');
    tbody.innerHTML = '';
    
    if (performance.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="empty-state">No performance reviews</td></tr>';
        return;
    }
    
    performance.forEach(p => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${p.employee_id} - ${p.first_name} ${p.last_name}</td>
            <td>${p.review_date}</td>
            <td>${p.reviewer_name}</td>
            <td>${'★'.repeat(p.overall_rating)}</td>
            <td>${p.strengths?.substring(0, 50) || '-'}</td>
            <td class="actions">
                <button class="btn btn-sm btn-danger" onclick="deletePerformance(${p.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function openPerformanceModal() {
    document.getElementById('performanceForm').reset();
    document.getElementById('performanceModal').style.display = 'block';
}

function savePerformance(e) {
    e.preventDefault();
    const staffId = parseInt(document.getElementById('performanceStaff').value);
    const staff = demoData.staff.find(s => s.id === staffId);
    const data = {
        id: demoData.performance.length + 1,
        employee_id: staff ? staff.employee_id : 'N/A',
        first_name: staff ? staff.first_name : 'Unknown',
        last_name: staff ? staff.last_name : '',
        staff_id: staffId,
        review_date: document.getElementById('reviewDate').value,
        reviewer_name: document.getElementById('reviewerName').value,
        overall_rating: parseInt(document.getElementById('overallRating').value),
        strengths: document.getElementById('strengths').value,
        areas_for_improvement: document.getElementById('areasForImprovement').value,
        goals: document.getElementById('goals').value,
        comments: document.getElementById('comments').value
    };
    demoData.performance.push(data);
    closeModal('performanceModal');
    loadPerformance();
    alert('Performance review saved!');
}

function deletePerformance(id) {
    if (!confirm('Delete this review?')) return;
    demoData.performance = demoData.performance.filter(p => p.id !== id);
    loadPerformance();
}

// Training
function loadTraining() {
    const training = demoData.training;
    const tbody = document.getElementById('trainingTableBody');
    tbody.innerHTML = '';
    
    if (training.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="empty-state">No training records</td></tr>';
        return;
    }
    
    training.forEach(t => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${t.employee_id} - ${t.first_name} ${t.last_name}</td>
            <td>${t.training_name}</td>
            <td>${t.training_type}</td>
            <td>${t.provider || '-'}</td>
            <td>${t.status}</td>
            <td>${t.expiry_date || '-'}</td>
            <td class="actions">
                <button class="btn btn-sm btn-danger" onclick="deleteTraining(${t.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function openTrainingModal() {
    document.getElementById('trainingForm').reset();
    document.getElementById('trainingModal').style.display = 'block';
}

function saveTraining(e) {
    e.preventDefault();
    const staffId = parseInt(document.getElementById('trainingStaff').value);
    const staff = demoData.staff.find(s => s.id === staffId);
    const data = {
        id: demoData.training.length + 1,
        employee_id: staff ? staff.employee_id : 'N/A',
        first_name: staff ? staff.first_name : 'Unknown',
        last_name: staff ? staff.last_name : '',
        staff_id: staffId,
        training_name: document.getElementById('trainingName').value,
        training_type: document.getElementById('trainingType').value,
        provider: document.getElementById('provider').value,
        status: document.getElementById('trainingStatus').value,
        expiry_date: document.getElementById('expiryDate').value
    };
    demoData.training.push(data);
    closeModal('trainingModal');
    loadTraining();
    alert('Training record saved!');
}

function deleteTraining(id) {
    if (!confirm('Delete this training?')) return;
    demoData.training = demoData.training.filter(t => t.id !== id);
    loadTraining();
}

// Salary
function loadSalary() {
    const salary = demoData.salary;
    const tbody = document.getElementById('salaryTableBody');
    tbody.innerHTML = '';
    
    if (salary.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="empty-state">No salary history</td></tr>';
        return;
    }
    
    salary.forEach(s => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${s.employee_id} - ${s.first_name} ${s.last_name}</td>
            <td>$${s.old_salary || 0}</td>
            <td>$${s.new_salary}</td>
            <td>${s.change_type}</td>
            <td>${s.effective_date}</td>
            <td>${s.reason || '-'}</td>
            <td class="actions">
                <button class="btn btn-sm btn-danger" onclick="deleteSalary(${s.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function openSalaryModal() {
    document.getElementById('salaryForm').reset();
    document.getElementById('salaryModal').style.display = 'block';
}

function saveSalary(e) {
    e.preventDefault();
    const staffId = parseInt(document.getElementById('salaryStaff').value);
    const staff = demoData.staff.find(s => s.id === staffId);
    const data = {
        id: demoData.salary.length + 1,
        employee_id: staff ? staff.employee_id : 'N/A',
        first_name: staff ? staff.first_name : 'Unknown',
        last_name: staff ? staff.last_name : '',
        staff_id: staffId,
        old_salary: parseFloat(document.getElementById('oldSalary').value),
        new_salary: parseFloat(document.getElementById('newSalary').value),
        change_type: document.getElementById('changeType').value,
        effective_date: document.getElementById('effectiveDate').value,
        reason: document.getElementById('salaryReason').value
    };
    demoData.salary.push(data);
    closeModal('salaryModal');
    loadSalary();
    alert('Salary change recorded!');
}

function deleteSalary(id) {
    if (!confirm('Delete this record?')) return;
    demoData.salary = demoData.salary.filter(s => s.id !== id);
    loadSalary();
}

// Onboarding
function loadOnboarding() {
    const onboarding = demoData.onboarding;
    const tbody = document.getElementById('onboardingTableBody');
    tbody.innerHTML = '';
    
    if (onboarding.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="empty-state">No onboarding tasks</td></tr>';
        return;
    }
    
    onboarding.forEach(o => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${o.employee_id} - ${o.first_name} ${o.last_name}</td>
            <td>${o.task_name}</td>
            <td>${o.category || '-'}</td>
            <td>${o.due_date || '-'}</td>
            <td>${o.completed ? '✓' : '○'}</td>
            <td>${o.completed_by_name || '-'}</td>
            <td class="actions">
                <button class="btn btn-sm btn-info" onclick="toggleOnboarding(${o.id})">Toggle</button>
                <button class="btn btn-sm btn-danger" onclick="deleteOnboarding(${o.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function openOnboardingModal() {
    document.getElementById('onboardingForm').reset();
    document.getElementById('onboardingModal').style.display = 'block';
}

function saveOnboarding(e) {
    e.preventDefault();
    const staffId = parseInt(document.getElementById('onboardingStaff').value);
    const staff = demoData.staff.find(s => s.id === staffId);
    const data = {
        id: demoData.onboarding.length + 1,
        employee_id: staff ? staff.employee_id : 'N/A',
        first_name: staff ? staff.first_name : 'Unknown',
        last_name: staff ? staff.last_name : '',
        staff_id: staffId,
        task_name: document.getElementById('taskName').value,
        category: document.getElementById('taskCategory').value,
        due_date: document.getElementById('dueDate').value,
        completed: false,
        completed_by_name: null
    };
    demoData.onboarding.push(data);
    closeModal('onboardingModal');
    loadOnboarding();
    alert('Onboarding task added!');
}

function toggleOnboarding(id) {
    const index = demoData.onboarding.findIndex(o => o.id === id);
    if (index !== -1) {
        demoData.onboarding[index].completed = !demoData.onboarding[index].completed;
        demoData.onboarding[index].completed_by_name = demoData.onboarding[index].completed ? 'Admin' : null;
        loadOnboarding();
    }
}

function deleteOnboarding(id) {
    if (!confirm('Delete this task?')) return;
    demoData.onboarding = demoData.onboarding.filter(o => o.id !== id);
    loadOnboarding();
}

// Benefits
function loadBenefits() {
    const benefits = demoData.benefits;
    const tbody = document.getElementById('benefitsTableBody');
    tbody.innerHTML = '';
    
    if (benefits.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="empty-state">No benefits records</td></tr>';
        return;
    }
    
    benefits.forEach(b => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${b.employee_id} - ${b.first_name} ${b.last_name}</td>
            <td>${b.benefit_type}</td>
            <td>${b.plan_name || '-'}</td>
            <td>${b.start_date}</td>
            <td>${b.end_date || '-'}</td>
            <td>${b.status}</td>
            <td class="actions">
                <button class="btn btn-sm btn-danger" onclick="deleteBenefits(${b.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function openBenefitsModal() {
    document.getElementById('benefitsForm').reset();
    document.getElementById('benefitsModal').style.display = 'block';
}

function saveBenefits(e) {
    e.preventDefault();
    const staffId = parseInt(document.getElementById('benefitsStaff').value);
    const staff = demoData.staff.find(s => s.id === staffId);
    const data = {
        id: demoData.benefits.length + 1,
        employee_id: staff ? staff.employee_id : 'N/A',
        first_name: staff ? staff.first_name : 'Unknown',
        last_name: staff ? staff.last_name : '',
        staff_id: staffId,
        benefit_type: document.getElementById('benefitType').value,
        plan_name: document.getElementById('planName').value,
        start_date: document.getElementById('benefitStartDate').value,
        end_date: document.getElementById('benefitEndDate').value,
        status: document.getElementById('benefitStatus').value
    };
    demoData.benefits.push(data);
    closeModal('benefitsModal');
    loadBenefits();
    alert('Benefit record saved!');
}

function deleteBenefits(id) {
    if (!confirm('Delete this benefit?')) return;
    demoData.benefits = demoData.benefits.filter(b => b.id !== id);
    loadBenefits();
}

// Position Changes
function loadPositionChanges() {
    const positions = demoData.position_changes;
    const tbody = document.getElementById('positionTableBody');
    tbody.innerHTML = '';
    
    if (positions.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="empty-state">No position changes</td></tr>';
        return;
    }
    
    positions.forEach(p => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${p.employee_id} - ${p.first_name} ${p.last_name}</td>
            <td>${p.change_type}</td>
            <td>${p.old_position} (${p.old_department || '-'})</td>
            <td>${p.new_position} (${p.new_department || '-'})</td>
            <td>${p.effective_date}</td>
            <td>${p.reason || '-'}</td>
            <td class="actions">
                <button class="btn btn-sm btn-danger" onclick="deletePositionChange(${p.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function openPositionModal() {
    document.getElementById('positionForm').reset();
    document.getElementById('positionModal').style.display = 'block';
}

function savePositionChange(e) {
    e.preventDefault();
    const staffId = parseInt(document.getElementById('positionStaff').value);
    const staff = demoData.staff.find(s => s.id === staffId);
    const data = {
        id: demoData.position_changes.length + 1,
        employee_id: staff ? staff.employee_id : 'N/A',
        first_name: staff ? staff.first_name : 'Unknown',
        last_name: staff ? staff.last_name : '',
        staff_id: staffId,
        change_type: document.getElementById('changeType').value,
        old_position: document.getElementById('oldPosition').value,
        old_department: document.getElementById('oldDepartment').value,
        new_position: document.getElementById('newPosition').value,
        new_department: document.getElementById('newDepartment').value,
        effective_date: document.getElementById('positionEffectiveDate').value,
        reason: document.getElementById('positionReason').value
    };
    demoData.position_changes.push(data);
    closeModal('positionModal');
    loadPositionChanges();
    alert('Position change recorded!');
}

function deletePositionChange(id) {
    if (!confirm('Delete this record?')) return;
    demoData.position_changes = demoData.position_changes.filter(p => p.id !== id);
    loadPositionChanges();
}

// Messages
function loadMessages() {
    const messages = demoData.messages;
    const tbody = document.getElementById('messagesTableBody');
    tbody.innerHTML = '';
    
    if (messages.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="empty-state">No messages</td></tr>';
        return;
    }
    
    messages.forEach(m => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${m.sender_name}</td>
            <td>${m.receiver_name}</td>
            <td>${m.subject || '-'}</td>
            <td>${new Date(m.created_at).toLocaleDateString()}</td>
            <td>${m.is_read ? 'Read' : 'Unread'}</td>
            <td class="actions">
                <button class="btn btn-sm btn-danger" onclick="deleteMessage(${m.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function openMessageModal() {
    document.getElementById('messageForm').reset();
    document.getElementById('messageModal').style.display = 'block';
}

function saveMessage(e) {
    e.preventDefault();
    const staffId = parseInt(document.getElementById('receiverStaff').value);
    const staff = demoData.staff.find(s => s.id === staffId);
    const data = {
        id: demoData.messages.length + 1,
        sender_name: document.getElementById('senderName').value,
        receiver_name: staff ? `${staff.first_name} ${staff.last_name}` : 'Unknown',
        staff_id: staffId,
        subject: document.getElementById('messageSubject').value,
        message_body: document.getElementById('messageBody').value,
        is_read: false,
        created_at: new Date().toISOString()
    };
    demoData.messages.push(data);
    closeModal('messageModal');
    loadMessages();
    alert('Message sent!');
}

function deleteMessage(id) {
    if (!confirm('Delete this message?')) return;
    demoData.messages = demoData.messages.filter(m => m.id !== id);
    loadMessages();
}

// Announcements
function loadAnnouncements() {
    const announcements = demoData.announcements;
    const tbody = document.getElementById('announcementsTableBody');
    tbody.innerHTML = '';
    
    if (announcements.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="empty-state">No announcements</td></tr>';
        return;
    }
    
    announcements.forEach(a => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${a.title}</td>
            <td>${a.content?.substring(0, 50) || '-'}...</td>
            <td>${a.priority}</td>
            <td>${a.target_audience}</td>
            <td>${a.created_by_name}</td>
            <td>${a.expires_at || '-'}</td>
            <td class="actions">
                <button class="btn btn-sm btn-danger" onclick="deleteAnnouncement(${a.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function openAnnouncementModal() {
    document.getElementById('announcementForm').reset();
    document.getElementById('announcementModal').style.display = 'block';
}

function saveAnnouncement(e) {
    e.preventDefault();
    const data = {
        id: demoData.announcements.length + 1,
        title: document.getElementById('announcementTitle').value,
        content: document.getElementById('announcementContent').value,
        priority: document.getElementById('announcementPriority').value,
        target_audience: document.getElementById('targetAudience').value,
        created_by_name: 'Admin',
        expires_at: document.getElementById('announcementExpires').value,
        created_at: new Date().toISOString()
    };
    demoData.announcements.push(data);
    closeModal('announcementModal');
    loadAnnouncements();
    alert('Announcement posted!');
}

function deleteAnnouncement(id) {
    if (!confirm('Delete this announcement?')) return;
    demoData.announcements = demoData.announcements.filter(a => a.id !== id);
    loadAnnouncements();
}

// Reports
function loadReports() {
    const reports = demoData.reports;
    const tbody = document.getElementById('reportsTableBody');
    tbody.innerHTML = '';
    
    if (reports.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="empty-state">No reports</td></tr>';
        return;
    }
    
    reports.forEach(r => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${r.report_name}</td>
            <td>${r.report_type}</td>
            <td>${r.generated_by_name}</td>
            <td>${new Date(r.created_at).toLocaleDateString()}</td>
            <td class="actions">
                <button class="btn btn-sm btn-danger" onclick="deleteReport(${r.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function openReportModal() {
    document.getElementById('reportForm').reset();
    document.getElementById('reportModal').style.display = 'block';
}

function saveReport(e) {
    e.preventDefault();
    const data = {
        id: demoData.reports.length + 1,
        report_name: document.getElementById('reportName').value,
        report_type: document.getElementById('reportType').value,
        generated_by_name: 'Admin',
        created_at: new Date().toISOString()
    };
    demoData.reports.push(data);
    closeModal('reportModal');
    loadReports();
    alert('Report generated!');
}

function deleteReport(id) {
    if (!confirm('Delete this report?')) return;
    demoData.reports = demoData.reports.filter(r => r.id !== id);
    loadReports();
}

// Notifications
function loadNotifications() {
    const notifications = demoData.notifications;
    const unread = notifications.filter(n => !n.is_read).length;
    document.getElementById('notificationCount').textContent = unread;
    
    const list = document.getElementById('notificationsList');
    list.innerHTML = '';
    
    if (notifications.length === 0) {
        list.innerHTML = '<p style="padding: 20px; text-align: center; color: #666;">No notifications</p>';
        return;
    }
    
    notifications.forEach(n => {
        const item = document.createElement('div');
        item.className = `notification-item ${n.is_read ? '' : 'unread'}`;
        item.innerHTML = `
            <h4>${n.title}</h4>
            <p>${n.message || ''}</p>
            <span class="time">${new Date(n.created_at).toLocaleString()}</span>
        `;
        item.onclick = () => markNotificationRead(n.id);
        list.appendChild(item);
    });
}

function showNotifications() {
    document.getElementById('notificationsPanel').style.display = 'block';
}

function closeNotifications() {
    document.getElementById('notificationsPanel').style.display = 'none';
}

function markNotificationRead(id) {
    const index = demoData.notifications.findIndex(n => n.id === id);
    if (index !== -1) {
        demoData.notifications[index].is_read = true;
        loadNotifications();
    }
}

function markAllNotificationsRead() {
    demoData.notifications.forEach(n => n.is_read = true);
    loadNotifications();
}

// Dark Mode
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Load dark mode preference
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}

// Pagination
function renderPagination(total, current, perPage) {
    const totalPages = Math.ceil(total / perPage);
    const pagination = document.getElementById('staffPagination');
    pagination.innerHTML = '';
    
    if (totalPages <= 1) return;
    
    pagination.innerHTML = `
        <button ${current === 1 ? 'disabled' : ''} onclick="changePage(${current - 1})">Previous</button>
        ${Array.from({length: totalPages}, (_, i) => 
            `<button class="${current === i + 1 ? 'active' : ''}" onclick="changePage(${i + 1})">${i + 1}</button>`
        ).join('')}
        <button ${current === totalPages ? 'disabled' : ''} onclick="changePage(${current + 1})">Next</button>
    `;
}

function changePage(page) {
    console.log('Page:', page);
}
