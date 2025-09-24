#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 TimeCapsule Deployment Script');
console.log('=================================');

// Build the project
console.log('📦 Building project...');
try {
    execSync('npm run build', { stdio: 'inherit' });
    console.log('✅ Build successful!');
} catch (error) {
    console.error('❌ Build failed:', error.message);
    process.exit(1);
}

// Check if dist folder exists
const distPath = path.join(__dirname, 'dist');
if (!fs.existsSync(distPath)) {
    console.error('❌ Dist folder not found after build');
    process.exit(1);
}

// Create a simple deployment info file
const deployInfo = {
    project: 'TimeCapsule',
    version: '1.0.0',
    buildDate: new Date().toISOString(),
    description: 'Digital Scrapbook Card Generator',
    features: [
        'Private card generation',
        'No login required',
        'Download as PNG/PDF',
        'Responsive design',
        'Dark mode support'
    ]
};

fs.writeFileSync(
    path.join(distPath, 'deploy-info.json'),
    JSON.stringify(deployInfo, null, 2)
);

console.log('📋 Deployment info created');
console.log('🎉 Project is ready for deployment!');
console.log('');
console.log('📁 Deployment files are in: ./dist');
console.log('');
console.log('🌐 Deployment Options:');
console.log('   • Netlify: Drag dist folder to Netlify drop zone');
console.log('   • GitHub Pages: Copy dist contents to gh-pages branch');
console.log('   • Vercel: Connect your Git repository');
console.log('   • Any static hosting service');
console.log('');
console.log('🔒 Remember: This is a client-side only application!');
console.log('   No server required - perfect for static hosting.');