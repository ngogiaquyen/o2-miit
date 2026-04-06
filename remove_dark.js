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
  const content = fs.readFileSync(filePath, 'utf8');
  
  // Remove dark: classes
  let newContent = content.replace(/(?:\b|(?<=\s|["'`]))(?:[a-z\-]+:)*"'`]+(?=\s|["'`]|$)/g, '');
  
  // Clean up double spaces left over inside className strings
  // We only replace double spaces generally, or just don't worry too much
  // since HTML/React ignores extra spaces in className.
  
  if (content !== newContent) {
    fs.writeFileSync(filePath, newContent, 'utf8');
    console.log('Modified:', filePath);
  }
});
console.log('Done!');
