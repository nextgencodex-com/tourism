#!/bin/bash

echo "🚀 Setting up CeyLuxe Backend..."

# Check if .env exists, if not copy from example
if [ ! -f .env ]; then
    echo "📄 Creating .env file from example..."
    cp .env.example .env
    echo "✅ .env file created. Please update it with your Firebase credentials."
else
    echo "📄 .env file already exists."
fi

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo "✅ Dependencies installed."
else
    echo "📦 Dependencies already installed."
fi

echo ""
echo "🔥 Setup completed!"
echo ""
echo "Next steps:"
echo "1. Update the .env file with your Firebase Admin SDK credentials"
echo "2. Run 'npm run dev' to start the development server"
echo ""
echo "Get Firebase credentials from:"
echo "Firebase Console > Project Settings > Service Accounts > Generate new private key"
echo ""