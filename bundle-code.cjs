// bundle-code.cjs
const fs = require('fs');
const path = require('path');

const outputFilePath = path.join(__dirname, 'full-codebase.md');
const rootDir = __dirname;

const IGNORE_DIRS = new Set([
  'node_modules',
  '.next',
  '.git',
  '.vercel',
  'dist',
  'build',
  'out',
  'public'
]);

const IGNORE_FILES = new Set([
  'package-lock.json',
  'yarn.lock',
  'pnpm-lock.yaml',
  'full-codebase.md',
  'file-tree.txt',
  'bundle-code.cjs',
  'bundle-code.js'
]);

const ALLOWED_EXTS = new Set(['.tsx', '.ts', '.js', '.jsx', '.mjs', '.cjs', '.json', '.css']);

let fileTreeList = [];
let codeBlocks = '';

function getLang(ext) {
  if (ext === '.tsx' || ext === '.ts') return 'typescript';
  if (ext === '.json') return 'json';
  if (ext === '.css') return 'css';
  return 'javascript';
}

function scanAndCombine(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    const relativePath = path.relative(rootDir, fullPath).replace(/\\/g, '/');

    if (entry.isDirectory()) {
      if (!entry.name.startsWith('.') && !IGNORE_DIRS.has(entry.name)) {
        scanAndCombine(fullPath);
      }
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name);
      if (!IGNORE_FILES.has(entry.name) && ALLOWED_EXTS.has(ext)) {
        fileTreeList.push(relativePath);
        const content = fs.readFileSync(fullPath, 'utf8');

        codeBlocks += `\n\n// ===================================================\n`;
        codeBlocks += `// FILE: ${relativePath}\n`;
        codeBlocks += `// ===================================================\n\n`;
        codeBlocks += '```' + getLang(ext) + '\n';
        codeBlocks += content + '\n';
        codeBlocks += '```\n';
      }
    }
  }
}

console.log('📦 Scanning project tree and bundling codebase...');
scanAndCombine(rootDir);

let finalOutput = `# Full Project Codebase Export\n\n`;
finalOutput += `## 📂 Project File Tree (${fileTreeList.length} files)\n\n\`\`\`text\n`;
finalOutput += fileTreeList.join('\n') + `\n\`\`\`\n`;
finalOutput += codeBlocks;

fs.writeFileSync(outputFilePath, finalOutput, 'utf8');
console.log(`✅ Done! Generated full-codebase.md (${fileTreeList.length} files included)`);

// আবার ফুল কোড বানানোর কমান্ড:
// node bundle-code.cjs