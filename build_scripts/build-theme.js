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
let themeLiquidContent = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#0a0202">
  <title>{{ page_title }}</title>
  {{ content_for_header }}

  <script>
    window.SHOPIFY_DATA = {
      storeName: {{ shop.name | json }},
      heroSettings: {
        title: "SINCE 2020.",
        subtitle: "Online + Physical Presence",
        description: "PREMIUM • TRENDY • RELIABLE",
        discountText: "30%",
        discountSubtext: "OFF",
        bgImage: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80"
      },
      products: [],
      collections: []
    };

    // Inject products from Liquid if available
    {% if collections['frontpage'].products %}
      {% for product in collections['frontpage'].products %}
        window.SHOPIFY_DATA.products.push({
          id: {{ product.id | json }},
          name: {{ product.title | json }},
          price: {{ product.price | divided_by: 100.0 | json }},
          originalPrice: {{ product.compare_at_price | divided_by: 100.0 | json }},
          image: {{ product.featured_image | img_url: '800x' | json }},
          category: {{ product.type | json }},
          description: {{ product.description | json }},
          sale: {% if product.compare_at_price > product.price %}true{% else %}false{% endif %}
        });
      {% endfor %}
    {% endif %}
  </script>
</head>
<body>
  {% section 'header' %}
  <div id="root"></div>
  {{ content_for_layout }}
  {% section 'footer' %}
</body>
</html>`;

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
fs.writeFileSync(path.join(themeDir, 'layout', 'theme.liquid'), themeLiquidContent);

// 5. Create basic templates
console.log('Creating basic templates...');
fs.writeFileSync(path.join(themeDir, 'templates', 'index.liquid'), '{% section "react-app-config" %}');
fs.writeFileSync(path.join(themeDir, 'templates', 'collection.liquid'), '');
fs.writeFileSync(path.join(themeDir, 'templates', 'product.liquid'), '');
fs.writeFileSync(path.join(themeDir, 'templates', 'cart.liquid'), '');
fs.writeFileSync(path.join(themeDir, 'templates', '404.liquid'), '');
fs.writeFileSync(path.join(themeDir, 'templates', 'page.liquid'), '');

// 6. Create missing sections
console.log('Creating sections...');
fs.writeFileSync(path.join(themeDir, 'sections', 'header.liquid'), `{% schema %}
{
  "name": "Header",
  "settings": []
}
{% endschema %}`);
fs.writeFileSync(path.join(themeDir, 'sections', 'footer.liquid'), `{% schema %}
{
  "name": "Footer",
  "settings": []
}
{% endschema %}`);

fs.writeFileSync(path.join(themeDir, 'sections', 'react-app-config.liquid'), `
<script>
  if (window.SHOPIFY_DATA) {
    window.SHOPIFY_DATA.heroSettings = {
      title: {{ section.settings.hero_title | json }},
      subtitle: {{ section.settings.hero_subtitle | json }},
      description: {{ section.settings.hero_description | json }},
      discountText: {{ section.settings.hero_discount | json }},
      discountSubtext: {{ section.settings.hero_discount_sub | json }},
      bgImage: {{ section.settings.hero_image | img_url: 'master' | json }}
    };
  }
</script>

{% schema %}
{
  "name": "React App Configuration",
  "settings": [
    {
      "type": "text",
      "id": "hero_title",
      "label": "Hero Title",
      "default": "SINCE 2020."
    },
    {
      "type": "text",
      "id": "hero_subtitle",
      "label": "Hero Subtitle",
      "default": "Online + Physical Presence"
    },
    {
      "type": "text",
      "id": "hero_description",
      "label": "Hero Description",
      "default": "PREMIUM • TRENDY • RELIABLE"
    },
    {
      "type": "text",
      "id": "hero_discount",
      "label": "Hero Discount Text",
      "default": "30%"
    },
    {
      "type": "text",
      "id": "hero_discount_sub",
      "label": "Hero Discount Subtext",
      "default": "OFF"
    },
    {
      "type": "image_picker",
      "id": "hero_image",
      "label": "Hero Background Image"
    }
  ]
}
{% endschema %}
`);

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
