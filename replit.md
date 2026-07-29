# Anime Gallery — v3.0

## Overview
A dark-themed anime image gallery powered entirely by the **waifu.im REST API**. Browse, filter, and download high-quality anime illustrations.

## How to Run
```
npx serve -p 5000
```
The workflow `Server` is already configured. Just press **Run**.

## Stack
- **Frontend:** Pure HTML5 / CSS3 / JavaScript ES6+ (no framework)
- **Image API:** `https://api.waifu.im/search` — all images
- **Character API:** `https://api.jikan.moe/v4` — anime character search
- **Server:** `serve` npm package (static file server)

## Features
- 🏷️ **Multi-tag filter** — click to include tags, right-click (or long-press) to exclude
- 📊 **Realtime counts** — image counts per tag loaded live from waifu.im API on startup
- 🎨 **SFW / NSFW / Karakter** mode toggle
- ⚙️ **Advanced filters** — Format (Gambar/GIF), Orientasi (Landscape/Portrait/Square)
- 🎭 **Anime character search** — search by anime title via Jikan API
- 📱 **Responsive** — sidebar layout on desktop, drawer on mobile
- 🌈 **Dynamic background** — changes based on time of day
- 📥 **Download** — opens image in new tab for download

## Layout
- **Desktop (>680px):** Fixed 300px sidebar (filters) + main content area
- **Mobile (≤680px):** Top bar with hamburger → slide-out filter drawer

## File Structure
```
index.html   — App shell (sidebar + main area)
style.css    — Dark neon theme, responsive
script.js    — All logic (tag loading, API calls, filter state, UI)
assets/      — Background images (morning/afternoon/evening/night)
favicon.jpg  — App icon
```

## User Preferences
- Language: Indonesian (Bahasa Indonesia)
- All API calls go through waifu.im only (no other image sources)
- Checkpoints should be created on every significant edit
