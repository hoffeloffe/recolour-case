@echo off
echo ========================================
echo Recolour App - Automated Setup
echo ========================================
echo.

echo [1/4] Installing Backend Dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Backend dependencies installation failed!
    pause
    exit /b %errorlevel%
)
echo Backend dependencies installed successfully!
echo.

echo [2/4] Installing Frontend Dependencies...
cd ..\frontend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Frontend dependencies installation failed!
    pause
    exit /b %errorlevel%
)
echo Frontend dependencies installed successfully!
echo.

echo [3/4] Setup Complete!
echo.
echo ========================================
echo Starting Servers...
echo ========================================
echo.
echo Backend: http://localhost:3000
echo Frontend: http://localhost:5173
echo.
echo Press Ctrl+C to stop the servers
echo.

cd ..

echo [4/4] Starting Backend Server...
start "Recolour Backend" cmd /k "cd backend && npm start"

timeout /t 3 /nobreak > nul

echo Starting Frontend Server...
start "Recolour Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo ========================================
echo Servers are starting...
echo.
echo Please wait a few seconds, then open:
echo http://localhost:5173
echo.
echo Login credentials:
echo   Manager: manager / manager123
echo   Operator: operator / operator123
echo ========================================
echo.

pause
