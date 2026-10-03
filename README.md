# TradeSphere — SVG Icons Fix

Replaced every emoji/HTML-entity icon with real inline SVG icons,
using currentColor so each icon automatically matches the
surrounding text color in both dark and light theme, consistent
with the rest of the design system.

## What changed
Icons replaced:
- Hamburger menu icon (5 public pages)
- Sidebar icons: Dashboard, Trade, History (3 app pages)
- Sidebar mobile menu toggle icon (3 app pages)
- Password show/hide eye icon (login.html, signup.html)
- Watchlist star icon, filled + outline (markets.js, dynamic)

## Files touched
- index.html, markets.html, pricing.html, about.html, contact.html
- dashboard.html, trade.html, history.html
- login.html, signup.html
- js/pages/auth.js   — eye/eye-off SVG swap instead of emoji swap
- js/pages/markets.js — star SVG constants instead of emoji chars
- css/components.css — added .icon sizing rule (20x20, vertical-align)

Verified: zero remaining emoji/HTML-entity icons anywhere in the
project (grep-checked across all .html and .js files).
