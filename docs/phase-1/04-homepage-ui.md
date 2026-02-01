# Phase 1 - Homepage UI

This document describes the homepage UI implementation.

## File Location
`src/app/page.tsx`

## UI Sections
- **Navbar**: shop title and cart icon with item count.
- **Category Filter**: buttons for All, Cards, Blind Box, Figures.
- **Product Grid**: responsive cards with image, price, stock, and Add to Cart.

## Why "use client"?
The homepage reads and writes to `sessionStorage`, which is a browser-only API.
In Next.js App Router, that requires a Client Component.

## Styling
Tailwind utility classes are used directly in this file to keep the structure
flat and easy to trace.

