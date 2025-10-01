@echo off
echo 🚀 Setting up CeyLuxe Backend...

REM Check if .env exists, if not copy from example
if not exist .env (
    echo 📄 Creating .env file from example...
    copy .env.example .env
    echo ✅ .env file created. Please update it with your Firebase credentials.
) else (
    echo 📄 .env file already exists.
)

REM Install dependencies if node_modules doesn't exist
if not exist node_modules (
    echo 📦 Installing dependencies...
    npm install
    echo ✅ Dependencies installed.
) else (
    echo 📦 Dependencies already installed.
)

echo.
echo 🔥 Setup completed!
echo.
echo Next steps:
echo 1. Update the .env file with your Firebase Admin SDK credentials
echo 2. Run 'npm run dev' to start the development server
echo.
echo Get Firebase credentials from:
echo Firebase Console ^> Project Settings ^> Service Accounts ^> Generate new private key
echo.
pause