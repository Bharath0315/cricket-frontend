const fs = require('fs');
const path = require('path');
const { minify } = require('terser');

const jsDir = path.join(__dirname, 'cricket', 'js');
const outputDir = path.join(__dirname, 'cricket', 'js', 'dist');

// Create dist directory if it doesn't exist
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

// Bundle order (dependencies first)
const files = [
    'config.js',
    'auth.js',
    'script.js'
];

async function bundleAndMinify() {
    console.log('📦 Bundling JavaScript files...\n');
    
    let bundledCode = '';
    
    // Read and concatenate files
    for (const file of files) {
        const filePath = path.join(jsDir, file);
        if (fs.existsSync(filePath)) {
            const content = fs.readFileSync(filePath, 'utf8');
            bundledCode += `\n/* ===== ${file} ===== */\n`;
            bundledCode += content;
            console.log(`✓ Added: ${file}`);
        } else {
            console.log(`✗ Skipped: ${file} (not found)`);
        }
    }
    
    // Write unminified bundle
    const bundlePath = path.join(outputDir, 'bundle.js');
    fs.writeFileSync(bundlePath, bundledCode);
    console.log(`\n📄 Created: ${bundlePath}`);
    
    // Minify
    try {
        const result = await minify(bundledCode, {
            compress: {
                drop_console: true,
                drop_debugger: true,
                pure_funcs: ['console.log', 'console.info', 'console.debug']
            },
            mangle: true,
            format: {
                comments: false
            }
        });
        
        if (result.code) {
            const minifiedPath = path.join(outputDir, 'bundle.min.js');
            fs.writeFileSync(minifiedPath, result.code);
            
            const originalSize = Buffer.byteLength(bundledCode, 'utf8');
            const minifiedSize = Buffer.byteLength(result.code, 'utf8');
            const savings = ((originalSize - minifiedSize) / originalSize * 100).toFixed(1);
            
            console.log(`📄 Created: ${minifiedPath}`);
            console.log(`\n📊 Size Comparison:`);
            console.log(`   Original:  ${(originalSize / 1024).toFixed(2)} KB`);
            console.log(`   Minified:  ${(minifiedSize / 1024).toFixed(2)} KB`);
            console.log(`   Savings:   ${savings}%`);
        }
    } catch (error) {
        console.error('❌ Minification failed:', error);
    }
    
    console.log('\n✨ Build complete!\n');
}

bundleAndMinify();
