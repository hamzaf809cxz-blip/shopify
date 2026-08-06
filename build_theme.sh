#!/bin/bash
mkdir -p layout templates/customers sections snippets config assets locales

# Layout
touch layout/theme.liquid layout/password.liquid

# Templates
touch templates/index.json templates/product.json templates/collection.json \
templates/list-collections.json templates/cart.json templates/page.json \
templates/page.contact.json templates/blog.json templates/article.json \
templates/search.json templates/404.json templates/password.json templates/gift_card.json

# Customers templates
touch templates/customers/account.json templates/customers/activate_account.json \
templates/customers/addresses.json templates/customers/login.json \
templates/customers/order.json templates/customers/register.json \
templates/customers/reset_password.json

# Sections
touch sections/header.liquid sections/footer.liquid sections/announcement-bar.liquid \
sections/main-product.liquid sections/main-collection-banner.liquid \
sections/main-collection-product-grid.liquid sections/main-list-collections.liquid \
sections/main-cart-items.liquid sections/main-cart-footer.liquid sections/main-page.liquid \
sections/main-blog.liquid sections/main-article.liquid sections/main-search.liquid \
sections/main-404.liquid sections/main-account.liquid sections/main-addresses.liquid \
sections/main-login.liquid sections/main-order.liquid sections/main-register.liquid \
sections/main-reset-password.liquid sections/featured-collection.liquid \
sections/featured-product.liquid sections/image-banner.liquid sections/rich-text.liquid

# Snippets
touch snippets/card-product.liquid snippets/card-collection.liquid snippets/card-article.liquid \
snippets/price.liquid snippets/product-variant-picker.liquid snippets/product-variant-options.liquid \
snippets/product-media-gallery.liquid snippets/buy-buttons.liquid snippets/cart-drawer.liquid \
snippets/header-drawer.liquid snippets/header-search.liquid snippets/pagination.liquid \
snippets/icon-cart.liquid snippets/icon-search.liquid snippets/icon-close.liquid snippets/icon-arrow.liquid

# Config
touch config/settings_schema.json config/settings_data.json

# Assets
touch assets/base.css assets/global.js assets/cart-drawer.js assets/product-form.js assets/favicon.png

# Locales
touch locales/en.default.json locales/schema.json

echo "Directories and files created successfully."
