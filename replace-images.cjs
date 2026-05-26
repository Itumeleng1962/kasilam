const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');
const regex = /https:\/\/images\.unsplash\.com\/photo-[a-zA-Z0-9-]+[^"'\s`]*/g;
const placeholderUrl = 'https://placehold.co/600x400/eeeeee/999999?text=Placeholder';

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(function(file) {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
      results = results.concat(walk(file));
    } else { 
      if (file.endsWith('.tsx') || file.endsWith('.ts') || file.endsWith('.jsx') || file.endsWith('.js')) {
        results.push(file);
      }
    }
  });
  return results;
}

const files = walk(srcDir);
let changedFiles = 0;

files.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  if (regex.test(content)) {
    const newContent = content.replace(regex, placeholderUrl);
    fs.writeFileSync(file, newContent, 'utf8');
    changedFiles++;
    console.log(`Updated images in ${file}`);
  }
});

console.log(`Finished replacing images. Modified ${changedFiles} files.`);
