/**
 * Sarvoday Degree College — static website build validation.
 *
 * The HTML, CSS, JS and assets in dist/ are the editable website source.
 * This build script deliberately NEVER regenerates or modifies them.
 * npm run dev validates the files and then starts the existing server.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const siteRoot = path.join(projectRoot, 'dist');

const requiredFiles = [
  'index.html',
  'styles.css',
  'app.js',
];

const errors = [];

function validateRequiredFile(relativePath) {
  const file = path.join(siteRoot, relativePath);
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
    errors.push(`Missing required file: dist/${relativePath}`);
    return;
  }
  if (fs.statSync(file).size === 0) {
    errors.push(`Empty required file: dist/${relativePath}`);
  }
}

for (const file of requiredFiles) {
  validateRequiredFile(file);
}

const assets = path.join(siteRoot, 'assets');
if (!fs.existsSync(assets) || !fs.statSync(assets).isDirectory()) {
  errors.push('Missing required directory: dist/assets');
}

function countPages(directory) {
  let count = 0;
  for (const item of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, item.name);
    if (item.isDirectory()) {
      count += countPages(fullPath);
    } else if (item.isFile() && item.name.toLowerCase().endsWith('.html')) {
      if (fs.statSync(fullPath).size === 0) {
        errors.push(`Empty HTML file: ${path.relative(projectRoot, fullPath)}`);
      }
      count += 1;
    }
  }
  return count;
}

const pages = fs.existsSync(siteRoot) && fs.statSync(siteRoot).isDirectory()
  ? countPages(siteRoot)
  : 0;

if (errors.length) {
  console.error('Website build validation failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Validated ${pages} HTML pages.`);
  console.log('Website build successful. Existing HTML files were not modified.');
}
