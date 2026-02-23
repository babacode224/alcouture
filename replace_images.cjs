const fs = require('fs');
const path = require('path');

function findFiles(dir, exts) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(findFiles(file, exts));
    } else {
      if (exts.includes(path.extname(file))) {
        results.push(file);
      }
    }
  });
  return results;
}

const files = findFiles('client/src', ['.ts', '.tsx']);
let imgIndex = 1;

function getNextImage() {
  if (imgIndex === 19) imgIndex++; // skip 19
  if (imgIndex > 30) imgIndex = 1;
  const imgStr = '/pictures/' + imgIndex + '.jpeg';
  imgIndex++;
  return imgStr;
}

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  if (content.includes('unsplash.com')) {
    let newContent = content.replace(/https:\/\/images\.unsplash\.com\/photo-[a-zA-Z0-9-]+[^\'\"]*/g, () => getNextImage());
    fs.writeFileSync(file, newContent, 'utf8');
    console.log('Updated ' + file);
  }
});
