import fs from 'fs';
import https from 'https';

const images = [
  { url: 'https://kommodo.ai/i/v9MVSvfqRhRLMsDXQ0fp', dest: 'public/images/veron-mountain.jpg' },
  { url: 'https://kommodo.ai/i/GqMHp4HgEbdoankdFf1p', dest: 'public/images/veron-mountain-2.jpg' },
  { url: 'https://kommodo.ai/i/sQ3BwbPMHYP7Qoz8qFeL', dest: 'public/images/veron-mountain-3.jpg' },
  { url: 'https://kommodo.ai/i/k0PJTNafCZcffQIrtGQp', dest: 'public/images/veron-mountain-4.jpg' },
  { url: 'https://kommodo.ai/i/Uoivt0D9WVfO6fxNeUZM', dest: 'public/images/veron-fold.jpg' },
  { url: 'https://kommodo.ai/i/XU0vQNtxjL7e10jReMxY', dest: 'public/images/veron-fold-2.jpg' },
  { url: 'https://kommodo.ai/i/NyeouIraIpwzQvz28vCi', dest: 'public/images/veron-fold-3.jpg' },
  { url: 'https://kommodo.ai/i/WaZy65JTAKustK3Cjucf', dest: 'public/images/veron-fold-4.jpg' },
  { url: 'https://kommodo.ai/i/Bx2eTcjzDE8YnMaxciJ4', dest: 'public/images/logo.png' },
  { url: 'https://kommodo.ai/i/P8Fh73CFtb07i2jGLVSo', dest: 'src/app/icon.png' },
];

async function fetchHtml(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

async function downloadImage(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (res) => {
      res.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => reject(err));
    });
  });
}

async function main() {
  for (const img of images) {
    console.log(`Processing ${img.url}`);
    const html = await fetchHtml(img.url);
    const match = html.match(/<meta property="og:image" content="([^"]+)"/);
    if (match && match[1]) {
      const realUrl = match[1];
      console.log(`Downloading real image from ${realUrl} to ${img.dest}`);
      await downloadImage(realUrl, img.dest);
    } else {
      console.log(`Failed to find image URL in ${img.url}`);
    }
  }
}

main().catch(console.error);
