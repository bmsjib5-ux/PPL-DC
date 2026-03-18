@echo off
title IPD DC Summary - Server
color 0A
cd /d "%~dp0"

echo.
echo  =====================================================
echo   IPD DC Summary Registry - HOSxP XE
echo  =====================================================
echo.

:: Check Node.js
where node >nul 2>&1
if errorlevel 1 (
    color 0C
    echo  [ERROR] Node.js not found. Download: https://nodejs.org
    pause
    exit /b
)
echo  [OK] Node.js found

:: Stop old node processes
echo  Stopping old server...
taskkill /F /IM node.exe >nul 2>&1
timeout /t 2 /nobreak >nul

:: Install packages (first time only)
if not exist "node_modules\" (
    echo  Installing packages...
    npm install
    if errorlevel 1 (
        echo  [ERROR] npm install failed
        pause
        exit /b
    )
)
echo  [OK] Packages ready

:: Open browser after 3 seconds
start /B cmd /c "timeout /t 3 /nobreak >nul && start http://localhost:3001/IPD_DC_Summary_Registry.html"

echo.
echo  =====================================================
echo   Server : http://localhost:3001
echo   Browser: http://localhost:3001/IPD_DC_Summary_Registry.html
echo.
echo   *** Do NOT close this window while using ***
echo   Press Ctrl+C to stop server
echo  =====================================================
echo.

:: Start server
node server.js

echo.
echo  Server stopped.
pause
