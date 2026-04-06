const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    if (isDirectory) {
      if (!dirPath.includes('node_modules') && !dirPath.includes('.git') && !dirPath.includes('.next')) {
        walkDir(dirPath, callback);
      }
    } else {
      if (dirPath.endsWith('.tsx') || dirPath.endsWith('.ts') || dirPath.endsWith('.jsx') || dirPath.endsWith('.js') || dirPath.endsWith('.css')) {
        callback(dirPath);
      }
    }
  });
}

walkDir('.', function(filePath) {
  if (filePath.includes('remove_dark')) return; // skip self
  
  const content = fs.readFileSync(filePath, 'utf8');
  
  // Regex to simply match any class containing 'dark:' 
  // It handles prefixes like hover:dark: and suffixes like dark:bg-slate-900/50
  let newContent = content.replace(/[a-zA-Z\-:]*dark:[^\s"'`]+/g, '');
  
  if (content !== newContent) {
    fs.writeFileSync(filePath, newContent, 'utf8');
    console.log('Modified:', filePath);
  }
});
console.log('Done!');
