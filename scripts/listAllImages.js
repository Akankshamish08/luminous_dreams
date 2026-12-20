import fs from 'fs';
import path from 'path';

const allImgUrls = [];

function findImages(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const full = path.join(dir, file);
    if (file === 'node_modules' || file === 'dist' || file === '.git' || file === 'scripts') continue;
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      findImages(full);
    } else if (file.endsWith('.js') || file.endsWith('.jsx') || file.endsWith('.html')) {
      const content = fs.readFileSync(full, 'utf8');
      const matches = content.matchAll(/https?:\/\/(?:images\.unsplash\.com|firebasestorage\.googleapis\.com)[^\s"'`)]+/gi);
      for (const m of matches) {
        allImgUrls.push({ file: full, url: m[0] });
      }
    }
  }
}

findImages('./src');
findImages('./index.html' ? '.' : '.');
console.log('Total URLs found:', allImgUrls.length);

const unique = [...new Set(allImgUrls.map(x => x.url))];
console.log('\nUnique image URLs:');
unique.forEach((u, i) => console.log(`${i+1}. ${u}`));
