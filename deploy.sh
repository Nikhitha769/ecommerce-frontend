#!/bin/bash

# Deployment script for e-commerce frontend

echo "🚀 Starting deployment process..."

# Check if dist folder exists
if [ ! -d "dist" ]; then
    echo "❌ dist folder not found. Running build first..."
    npm run build
fi

# Check if build was successful
if [ ! -d "dist" ]; then
    echo "❌ Build failed. Please check the errors above."
    exit 1
fi

echo "✅ Build completed successfully!"
echo "📦 Deployment files are ready in the 'dist' folder"
echo ""
echo "🌐 To deploy your application, you can:"
echo "   1. Upload the 'dist' folder to any static hosting service"
echo "   2. Use Netlify: drag and drop the 'dist' folder"
echo "   3. Use Vercel: vercel --prod"
echo "   4. Use GitHub Pages: gh-pages -d dist"
echo "   5. Use Firebase: firebase deploy"
echo ""
echo "📁 The 'dist' folder contains:"
echo "   - index.html (main entry point)"
echo "   - assets/ (CSS and JS files)"
echo ""
echo "🔗 Your application will be live once deployed!"
