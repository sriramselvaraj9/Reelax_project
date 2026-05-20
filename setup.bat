@echo off
REM Reelax Assignment - Quick Start Script for Windows
REM This script automates the project setup

echo.
echo 🚀 Reelax Assignment - Quick Start
echo ====================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed.
    echo 📥 Please download and install Node.js from: https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js version:
node -v
echo ✅ npm version:
npm -v
echo.

REM Check if package.json exists
if not exist "package.json" (
    echo ❌ package.json not found!
    echo 📁 Please run this script from the project root directory.
    pause
    exit /b 1
)

echo 📦 Installing dependencies...
echo.
npm install

if %ERRORLEVEL% NEQ 0 (
    echo ❌ Failed to install dependencies.
    pause
    exit /b 1
)

echo.
echo ✅ Installation complete!
echo.
echo 🎉 Ready to start development!
echo.
echo Next steps:
echo 1. Run: npm start
echo 2. Open: http://localhost:3000
echo 3. Start editing components in src/
echo.
echo 📚 Documentation:
echo - README.md - Project overview
echo - COMPONENTS.md - Component architecture
echo - GITHUB_SETUP.md - GitHub deployment steps
echo.
pause
