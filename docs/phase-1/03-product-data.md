# Phase 1 - Product Data (Mock)

This document describes the mock product data used for Phase 1.

## File Location
`src/data/products.ts`

## Product Interface
Each product follows this schema:
- `id`: string
- `name`: string
- `price`: number (VND)
- `category`: "Cards" | "Blind Box" | "Figures" | "Accessories"
- `image`: string (URL)
- `description`: string
- `stock`: number

## Categories in Phase 1
- Cards
- Blind Box
- Figures
- Accessories (extra to show variety)

## Notes
Image URLs are placeholders (`placehold.co`) to keep Phase 1 focused on UI and
data flow instead of assets.

