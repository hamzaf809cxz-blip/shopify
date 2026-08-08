import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import * as archiverMod from 'archiver';
const archiver = archiverMod.default || archiverMod;

const rootDir = path.resolve(process.cwd());
const distDir = path.join(rootDir, 'dist');
const themeDir = path.join(rootDir, 'shopify_theme');

// 1. Build React App
console.log('Building React App...');
try {
  execSync('npm run build', { stdio: 'inherit' });
} catch (error) {
  console.error('Build failed', error);
  process.exit(1);
}

// 2. Setup Theme Directory Structure
console.log('Setting up Shopify Theme directories...');
if (fs.existsSync(themeDir)) {
  fs.rmSync(themeDir, { recursive: true, force: true });
}
const dirs = ['assets', 'layout', 'templates', 'sections', 'snippets', 'config', 'locales'];
dirs.forEach(dir => fs.mkdirSync(path.join(themeDir, dir), { recursive: true }));

// 3. Copy Assets
console.log('Copying assets...');
const distAssetsDir = path.join(distDir, 'assets');
if (fs.existsSync(distAssetsDir)) {
  const assets = fs.readdirSync(distAssetsDir);
  assets.forEach(file => {
    fs.copyFileSync(path.join(distAssetsDir, file), path.join(themeDir, 'assets', file));
  });
}

// 4. Create theme.liquid
console.log('Creating layout/theme.liquid...');
let themeLiquidContent = '';
if (fs.existsSync(path.join(rootDir, 'theme.liquid'))) {
  themeLiquidContent = fs.readFileSync(path.join(rootDir, 'theme.liquid'), 'utf-8');
} else {
  // basic fallback if theme.liquid is not there
  themeLiquidContent = `<!DOCTYPE html>
<html>
<head>
  {{ content_for_header }}
</head>
<body>
  <div id="root"></div>
  {{ content_for_layout }}
</body>
</html>`;
}

// Parse index.html to inject JS/CSS into theme.liquid
const indexHtmlContent = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
const jsMatches = indexHtmlContent.match(/<script type="module" crossorigin src="\/assets\/([^"]+)"><\/script>/g);
const cssMatches = indexHtmlContent.match(/<link rel="stylesheet" crossorigin href="\/assets\/([^"]+)">/g);

let injectedAssets = '';
if (cssMatches) {
  cssMatches.forEach(match => {
    const filename = match.match(/href="\/assets\/([^"]+)"/)[1];
    injectedAssets += `\n  {{ '${filename}' | asset_url | stylesheet_tag }}`;
  });
}
if (jsMatches) {
  jsMatches.forEach(match => {
    const filename = match.match(/src="\/assets\/([^"]+)"/)[1];
    injectedAssets += `\n  <script type="module" src="{{ '${filename}' | asset_url }}" defer="defer"></script>`;
  });
}

themeLiquidContent = themeLiquidContent.replace('</head>', `${injectedAssets}\n</head>`);

if(!themeLiquidContent.includes('<div id="root"></div>')){
  themeLiquidContent = themeLiquidContent.replace('{{ content_for_layout }}', '<div id="root"></div>\n      {{ content_for_layout }}');
}
fs.writeFileSync(path.join(themeDir, 'layout', 'theme.liquid'), themeLiquidContent);

// 5. Create basic templates
console.log('Creating basic templates...');
fs.writeFileSync(path.join(themeDir, 'templates', 'index.liquid'), '');
fs.writeFileSync(path.join(themeDir, 'templates', 'collection.liquid'), '');
fs.writeFileSync(path.join(themeDir, 'templates', 'product.liquid'), '');
fs.writeFileSync(path.join(themeDir, 'templates', 'cart.liquid'), '');
fs.writeFileSync(path.join(themeDir, 'templates', '404.liquid'), '');
fs.writeFileSync(path.join(themeDir, 'templates', 'page.liquid'), '');

// 6. Create missing sections
console.log('Creating sections...');
fs.writeFileSync(path.join(themeDir, 'sections', 'announcement-bar.liquid'), `{% schema %}
{
  "name": "Announcement bar",
  "settings": [
    {
      "type": "text",
      "id": "text",
      "label": "Announcement text"
    }
  ]
}
{% endschema %}

{% if section.settings.text != blank %}
  <div class="announcement-bar">
    <p>{{ section.settings.text }}</p>
  </div>
{% endif %}`);
fs.writeFileSync(path.join(themeDir, 'sections', 'header.liquid'), `{% schema %}
{
  "name": "Header",
  "settings": []
}
{% endschema %}

<header>
</header>`);
fs.writeFileSync(path.join(themeDir, 'sections', 'footer.liquid'), `{% schema %}
{
  "name": "Footer",
  "settings": []
}
{% endschema %}

<footer>
</footer>`);

// 7. Config files
fs.writeFileSync(path.join(themeDir, 'config', 'settings_schema.json'), '[]');
fs.writeFileSync(path.join(themeDir, 'config', 'settings_data.json'), '{}');

// 8. Zip the theme
console.log('Zipping theme...');
const output = fs.createWriteStream(path.join(rootDir, 'theme.zip'));
const archive = archiver('zip', {
  zlib: { level: 9 } // Sets the compression level.
});

output.on('close', function() {
  console.log(archive.pointer() + ' total bytes');
  console.log('Theme packaging complete: theme.zip');
});

archive.on('error', function(err) {
  throw err;
});

archive.pipe(output);
archive.directory(themeDir, false);
archive.finalize();
