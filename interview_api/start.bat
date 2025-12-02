@echo off
REM Quick test script for Interview API

echo Checking if Node.js is installed...
node --version
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Download from: https://nodejs.org/
    pause
    exit /b 1
)

echo.
echo Installing dependencies...
call npm install

echo.
echo Starting Interview API server...
echo Open browser at: http://localhost:3001/categories
echo.
call npm start
