@echo off
title DB Setup - IPD DC Summary
color 0B
cd /d "%~dp0"

where node >nul 2>&1
if errorlevel 1 (
    color 0C
    echo  [ERROR] Node.js not found. Download: https://nodejs.org
    pause
    exit /b
)

if not exist "node_modules\" (
    echo  Installing packages...
    npm install >nul 2>&1
)

echo.
node setup.js
echo.
pause
