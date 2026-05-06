# Retha's Hospital - Staff Management Portal

A comprehensive hospital staff management system built with HTML, CSS, JavaScript, PHP, and MySQL. This portal provides complete management for hospital staff including hiring, filing, processing, and termination workflows.

## Quick Start (Easiest Method)

**Just 3 steps to get started:**

1. **Run the setup script:**
   ```bash
   php setup.php
   ```
   This automatically creates the database, tables, and sample data.

2. **Start the server:**
   Double-click `start.bat` or run:
   ```bash
   php -S localhost:8000
   ```

3. **Open in browser:**
   Navigate to: http://localhost:8000

**Default Login:**
- Username: `admin`
- Password: `admin123`

---

## Features

- **Dashboard**: Real-time statistics showing total staff, active employees, on-leave, terminated, suspended, and department counts
- **Staff Directory**: Complete staff management with search, filtering, and CRUD operations
- **Hiring Process**: Track hiring stages from application through to hiring or rejection
- **Files & Documents**: Manage staff files including resumes, certificates, licenses, and contracts
- **Terminations**: Process and track employee terminations with reason documentation
- **Pre-loaded Data**: 50 sample staff members across various hospital departments

## Requirements

- PHP 7.4 or higher
- MySQL 5.7 or higher
- Apache/Nginx web server
- Modern web browser (Chrome, Firefox, Safari, Edge)

## Installation

### Step 1: Install a Web Server

**Option A: XAMPP (Recommended)**
1. Download and install XAMPP from https://www.apachefriends.org/
2. Start Apache and MySQL from the XAMPP Control Panel

**Option B: WAMP**
1. Download and install WAMP from https://www.wampserver.com/
2. Start WAMP server

**Option C: Manual Installation**
1. Install PHP from https://www.php.net/
2. Install MySQL from https://www.mysql.com/
3. Configure Apache to serve PHP files

### Step 2: Set up the Database

1. Open phpMyAdmin (http://localhost/phpmyadmin)
2. Click on "New" to create a new database
3. Name the database `rethas_hospital`
4. Click "Create"
5. Select the `rethas_hospital` database
6. Click on "Import" tab
7. Choose the `database.sql` file from this project
8. Click "Go" to import

**Or using MySQL command line:**
```bash
mysql -u root -p < database.sql
```

### Step 3: Configure Database Connection

1. Open `config.php` in a text editor
2. Update the database credentials if needed:
```php
$host = 'localhost';
$dbname = 'rethas_hospital';
$username = 'root';  // Change if your MySQL username is different
$password = '';      // Change if your MySQL has a password
```

### Step 4: Deploy the Files

1. Copy all project files to your web server directory:
   - **XAMPP**: `C:\xampp\htdocs\rethas-hospital\`
   - **WAMP**: `C:\wamp64\www\rethas-hospital\`
   - **Manual**: Your configured web root directory

2. Ensure these files are present:
   - `index.html` - Main application interface
   - `style.css` - Styling
   - `script.js` - Frontend JavaScript
   - `api.php` - Backend API
   - `config.php` - Database configuration
   - `database.sql` - Database schema and sample data

### Step 5: Access the Application

Open your web browser and navigate to:
- **XAMPP**: http://localhost/rethas-hospital/index.html
- **WAMP**: http://localhost/rethas-hospital/index.html
- **Manual**: http://your-server/path/index.html

## Usage Guide

### Dashboard
- View overall staff statistics at a glance
- See recent hires in the activity list

### Staff Directory
- **Add Staff**: Click "Add New Staff" button to add a new employee
- **Edit Staff**: Click "Edit" button on any staff member to update their information
- **Delete Staff**: Click "Delete" button to remove a staff member
- **Search**: Use the search box to find staff by name, email, or ID
- **Filter**: Filter by department or employment status

### Hiring Process
- **Start Hiring**: Click "Start New Hiring" to begin tracking a new hire
- **Update Stage**: Click "Update" to change the hiring stage (Application → Interview → Background Check → Reference Check → Offer → Hired/Rejected)
- **Delete Process**: Remove hiring process records

### Files & Documents
- **Select Staff**: Choose a staff member to view their files
- **Upload File**: Click "Upload File" to add documents (Resumes, Certificates, Licenses, Contracts, etc.)
- **Delete File**: Remove uploaded documents

### Terminations
- **Process Termination**: Click "Process Termination" to terminate an employee
- **Record Details**: Include termination date, reason, and exit interview notes
- **Delete Record**: Remove termination records

## Database Schema

### Tables
- **staff**: Employee information and details
- **staff_files**: Document and file management
- **hiring_process**: Hiring workflow tracking
- **terminations**: Termination records
- **users**: System users for authentication

### Sample Data
The system comes pre-loaded with 50 staff members across departments including:
- Emergency Medicine
- Nursing
- Surgery
- Pediatrics
- Radiology
- Pharmacy
- Laboratory
- ICU
- Orthopedics
- Cardiology
- And many more...

## Troubleshooting

### Database Connection Error
- Ensure MySQL is running
- Check database credentials in `config.php`
- Verify the database `rethas_hospital` exists

### 404 Error
- Ensure files are in the correct web directory
- Check the URL path in your browser

### API Errors
- Check browser console for JavaScript errors (F12)
- Verify `api.php` is accessible
- Ensure PHP is properly configured

### Data Not Saving
- Check database permissions
- Verify MySQL user has write access
- Check PHP error logs

## Security Notes

- **Default Admin**: Username `admin`, Password `admin123`
- **Change Passwords**: Update the default admin password in production
- **Database Security**: Use strong MySQL passwords in production
- **HTTPS**: Use HTTPS in production environments
- **File Uploads**: Implement proper file validation for security in production

## File Structure

```
rethas-hospital/
├── index.html          # Main application interface
├── style.css           # Styling and responsive design
├── script.js           # Frontend JavaScript logic
├── api.php             # Backend API endpoints
├── config.php          # Database configuration
├── database.sql        # Database schema and sample data
└── README.md           # This file
```

## Technical Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: PHP 7.4+
- **Database**: MySQL 5.7+
- **Architecture**: RESTful API with JSON responses

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## Support

For issues or questions:
1. Check the Troubleshooting section
2. Review browser console for errors (F12)
3. Verify PHP and MySQL are running correctly
4. Check file permissions

## License

This project is for educational and demonstration purposes.

## Credits

Developed for Retha's Hospital Staff Management System.
