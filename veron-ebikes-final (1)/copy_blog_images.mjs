import fs from 'fs';
import path from 'path';

const artifactsDir = 'C:\\Users\\marcs\\.gemini\\antigravity\\brain\\c3f0ca81-71f9-4807-80ed-33860f889e22';
const targetDir = 'public\\images';

if (!fs.existsSync(targetDir)){
    fs.mkdirSync(targetDir, { recursive: true });
}

const files = fs.readdirSync(artifactsDir);

for (let i = 4; i <= 12; i++) {
  const prefix = `blog_${i}_`;
  const matchingFile = files.find(f => f.startsWith(prefix) && f.endsWith('.png'));
  if (matchingFile) {
    fs.copyFileSync(
      path.join(artifactsDir, matchingFile), 
      path.join(targetDir, `blog-${i}.png`)
    );
    console.log(`Copied ${matchingFile} to blog-${i}.png`);
  } else {
    console.log(`No match found for blog_${i}`);
  }
}
