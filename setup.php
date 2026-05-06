<?php
/**
 * Automated Setup Script for Retha's Hospital Staff Portal
 * Run this file to automatically set up the database and initial data
 */

echo "=====================================\n";
echo "Retha's Hospital - Setup Script\n";
echo "=====================================\n\n";

// Step 1: Connect to MySQL without database
echo "Step 1: Connecting to MySQL...\n";
try {
    $pdo = new PDO("mysql:host=localhost", 'root', '');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    echo "✓ Connected to MySQL\n\n";
} catch (PDOException $e) {
    die("✗ Failed to connect to MySQL: " . $e->getMessage() . "\n");
    echo "Please ensure MySQL is running and your credentials are correct in config.php\n";
}

// Step 2: Create database if it doesn't exist
echo "Step 2: Creating database...\n";
try {
    $pdo->exec("CREATE DATABASE IF NOT EXISTS rethas_hospital CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
    $pdo->exec("USE rethas_hospital");
    echo "✓ Database created/selected\n\n";
} catch (PDOException $e) {
    die("✗ Failed to create database: " . $e->getMessage() . "\n");
}

// Step 3: Read and execute SQL file
echo "Step 3: Running database.sql...\n";
$sqlFile = __DIR__ . '/database.sql';
if (!file_exists($sqlFile)) {
    die("✗ database.sql file not found!\n");
}

$sql = file_get_contents($sqlFile);
if ($sql === false) {
    die("✗ Failed to read database.sql\n");
}

// Split SQL into individual statements
$statements = explode(';', $sql);
$errorCount = 0;

foreach ($statements as $statement) {
    $statement = trim($statement);
    if (empty($statement)) continue;
    
    try {
        $pdo->exec($statement);
    } catch (PDOException $e) {
        // Ignore errors for CREATE TABLE IF NOT EXISTS (table might already exist)
        if (strpos($statement, 'CREATE TABLE') !== false && strpos($statement, 'IF NOT EXISTS') !== false) {
            continue;
        }
        // Ignore errors for INSERT if data already exists
        if (strpos($statement, 'INSERT') !== false) {
            continue;
        }
        $errorCount++;
        echo "Warning: " . $e->getMessage() . "\n";
    }
}

echo "✓ Database setup completed\n\n";

// Step 4: Verify admin user exists
echo "Step 4: Verifying admin user...\n";
try {
    $stmt = $pdo->prepare("SELECT COUNT(*) FROM users WHERE username = 'admin'");
    $stmt->execute();
    $count = $stmt->fetchColumn();
    
    if ($count == 0) {
        echo "✗ Admin user not found. Creating...\n";
        $passwordHash = password_hash('admin123', PASSWORD_DEFAULT);
        $stmt = $pdo->prepare("INSERT INTO users (username, password_hash, role, full_name) VALUES (?, ?, ?, ?)");
        $stmt->execute(['admin', $passwordHash, 'Admin', 'System Administrator']);
        echo "✓ Admin user created\n";
    } else {
        echo "✓ Admin user exists\n";
    }
} catch (PDOException $e) {
    echo "Warning: Could not verify admin user: " . $e->getMessage() . "\n";
}

echo "\n=====================================\n";
echo "Setup Complete!\n";
echo "=====================================\n";
echo "\nAdmin Credentials:\n";
echo "Username: admin\n";
echo "Password: admin123\n";
echo "\nTo start the application:\n";
echo "1. Run 'start.bat' or run 'php -S localhost:8000' in this directory\n";
echo "2. Open http://localhost:8000 in your browser\n";
echo "=====================================\n";
?>
