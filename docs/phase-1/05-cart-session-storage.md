# Phase 1 - Cart (sessionStorage)

This document explains the session-based cart logic in Phase 1.

## File Location
`src/app/page.tsx`

## Why sessionStorage?
`sessionStorage` clears when the browser tab is closed, matching Phase 1
requirements for a temporary cart without user accounts.

## Data Shape
Each cart item stores:
- `productId`
- `quantity`

## Flow Summary
1. Read `sessionStorage` on first client render.
2. Add to cart updates local state.
3. Write updated array back to `sessionStorage`.

## Logging
The cart read/write functions log to the console so the flow is easy to debug.

