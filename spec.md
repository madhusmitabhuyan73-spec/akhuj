# Akhuj - Organic Vegetable & Accessories Platform

## Current State
New project. No existing application files.

## Requested Changes (Diff)

### Add
- Homepage with featured products (vegetables + accessories)
- Product catalog with category filters: vegetables, accessories, bundles
- Individual product pages with photo, description, price, stock status
- Shopping cart (add/remove items, view total, checkout summary)
- Admin panel for product management (add, edit, delete products with photo upload, price, description, stock status)
- Sample seed data with organic vegetables and accessories

### Modify
N/A

### Remove
N/A

## Implementation Plan

### Backend (Motoko)
- Product data type: id, name, category (vegetable | accessory | bundle), description, price, stockStatus (inStock | outOfStock | limitedStock), imageUrl, featured
- CRUD operations for products (admin only)
- Query functions: getAllProducts, getProductsByCategory, getFeaturedProducts, getProductById
- Cart stored client-side (frontend state only)
- Authorization: admin role for product management
- Blob storage: product image upload/retrieval

### Frontend
- Homepage: hero section, featured products grid
- Catalog page: sidebar category filter, product grid cards
- Product detail page: image, name, description, price, add-to-cart button
- Cart drawer/page: item list, quantities, total, checkout summary
- Admin panel: product list table, add/edit modal with image upload, delete confirmation
- Navigation: logo, cart icon with count, admin link
- Nature-inspired design: greens and earthy tones
