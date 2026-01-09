#!/bin/bash

echo "🔨 Building application..."

# Clean dist folder
if [ -d "dist" ]; then
    echo "🧹 Cleaning dist folder..."
    rm -rf dist
fi

# Build TypeScript
echo "📦 Compiling TypeScript..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build completed successfully!"
else
    echo "❌ Build failed!"
    exit 1
fi
