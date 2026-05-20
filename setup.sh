#!/bin/bash

# Reelax Assignment - Quick Start Script
# This script automates the project setup

echo "🚀 Reelax Assignment - Quick Start"
echo "===================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed."
    echo "📥 Please download and install Node.js from: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"
echo "✅ npm version: $(npm -v)"
echo ""

# Check if we're in the correct directory
if [ ! -f "package.json" ]; then
    echo "❌ package.json not found!"
    echo "📁 Please run this script from the project root directory."
    exit 1
fi

echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies."
    exit 1
fi

echo ""
echo "✅ Installation complete!"
echo ""
echo "🎉 Ready to start development!"
echo ""
echo "Next steps:"
echo "1. Run: npm start"
echo "2. Open: http://localhost:3000"
echo "3. Start editing components in src/"
echo ""
echo "📚 Documentation:"
echo "- README.md - Project overview"
echo "- COMPONENTS.md - Component architecture"
echo "- GITHUB_SETUP.md - GitHub deployment steps"
echo ""
