import fs from 'fs';
import path from 'path';

function replaceColorInFiles(dir) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      replaceColorInFiles(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.css')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      // Replace hardcoded light gray colors with var(--text-muted) for better dark/light theme support
      const newContent = content
        .replace(/#a1a1aa/g, 'var(--text-muted)')
        .replace(/#d4d4d8/g, 'var(--text-muted)');
        
      if (content !== newContent) {
        fs.writeFileSync(fullPath, newContent);
        console.log("Updated " + fullPath);
      }
    }
  });
}

replaceColorInFiles('./src');
console.log('All colors updated to CSS variables.');
