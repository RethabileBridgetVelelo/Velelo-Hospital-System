@echo off
echo =====================================
echo Retha's Hospital - Starting Server
echo =====================================
echo.

REM Check if setup has been run
if not exist "setup.php" (
    echo ERROR: setup.php not found!
    echo Please run setup.php first: php setup.php
    pause
    exit /b 1
)

echo Starting PHP server on http://localhost:8000
echo Press Ctrl+C to stop the server
echo.
php -S localhost:8000
