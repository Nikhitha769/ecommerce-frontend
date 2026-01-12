const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Starting GitHub Pages deployment...');

// Build the project
console.log('📦 Building project...');
try {
  execSync('npm run build', { stdio: 'inherit' });
  console.log('✅ Build successful!');
} catch (error) {
  console.error('❌ Build failed:', error.message);
  process.exit(1);
}

// Create 404.html for SPA routing
console.log('📄 Creating 404.html...');
const indexPath = path.join(__dirname, 'dist', 'index.html');
const notFoundPath = path.join(__dirname, 'dist', '404.html');

if (fs.existsSync(indexPath)) {
  fs.copyFileSync(indexPath, notFoundPath);
  console.log('✅ 404.html created for SPA routing!');
}

// Create .nojekyll file
console.log('📄 Creating .nojekyll file...');
const nojekyllPath = path.join(__dirname, 'dist', '.nojekyll');
fs.writeFileSync(nojekyllPath, '');
console.log('✅ .nojekyll file created!');

console.log('\n🎉 Deployment files are ready!');
console.log('\n📋 Next steps:');
console.log('1. Push this repository to GitHub');
console.log('2. Go to repository Settings > Pages');
console.log('3. Select "Deploy from a branch"');
console.log('4. Choose "main" branch and "/dist" folder');
console.log('5. Save and wait for deployment');
console.log('\n📁 Your dist folder is ready for GitHub Pages deployment!');
