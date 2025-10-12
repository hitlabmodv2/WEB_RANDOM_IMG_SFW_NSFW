# Overview

This is an Anime Gallery web application that displays random anime images from an external API. The application allows users to browse anime images in two modes: SFW (Safe For Work) and NSFW (Not Safe For Work), with various category options for each mode. Users can refresh to get new images, view comprehensive metadata about the displayed images, and download images to their device.

The application is built as a simple static website using vanilla HTML, CSS, and JavaScript, with no backend or database requirements. It's designed to be lightweight and served using a simple HTTP server.

# Recent Changes

**October 12, 2025 - Latest Update**
- ✅ **Tutorial Enhancement for Mobile**:
  - Fixed tutorial section that was cut off on Android devices with responsive CSS (max-height 500px for mobile)
  - Added comprehensive Indonesian language tutorial with detailed step-by-step instructions
  - Included specific guides for PC/Laptop, Android, and iPhone/iPad with tips and troubleshooting
  - Added custom scrollbar styling for better mobile UX
- ✅ **Massive Category Expansion**:
  - Integrated **Nekos.best** API (third API source) - high-quality SFW images with 99.9% uptime
  - Added 26 new SFW categories from Nekos.best: husbando, kitsune, angry, baka, bored, facepalm, feed, handshake, laugh, lurk, nod, nope, peck, pout, punch, run, shoot, shrug, sleep, stare, think, thumbsup, tickle, yawn, neko-best, waifu-best
  - Added 8 new NSFW categories from Waifu.im: selfies, uniform, maid, marin-kitagawa, raiden-shogun, oppai-selfies, tentacles, gif
  - **Total categories: 84** (64 SFW + 20 NSFW) - expanded from 50 categories
- ✅ **API Integration Improvements**:
  - Enhanced smart API router to support three APIs (waifu.pics, waifu.im, nekos.best)
  - Implemented nekos.best response handling with artist attribution support
  - All APIs working seamlessly with proper fallback mechanisms

**October 12, 2025 - Earlier**
- ✅ **Multi-API Integration**: Upgraded from single API (waifu.pics) to multi-source system
  - Integrated **Waifu.im** API for additional character categories (maid, specific characters, etc.)
  - Implemented smart API router system that automatically selects the correct API based on category
  - Initial expansion from 35 to 50 categories (38 SFW + 12 NSFW)
- ✅ **New Category Additions**:
  - SFW: maid, marin-kitagawa, mori-calliope, raiden-shogun, selfies, uniform, kamisato-ayaka
  - NSFW: oppai, ero, ass, hentai, milf, oral, paizuri, ecchi
- ✅ **Dynamic API Source Display**: Metadata now shows which API source provided the image
- ✅ **Improved Error Handling**: Added image loading error handlers and fallback mechanisms
- ✅ **Code Architecture Improvements**:
  - Created categoryMapping object for organized category-to-API mapping
  - Implemented fetchImageFromAPI() function for unified multi-API handling
  - Enhanced code maintainability with clear separation of concerns

**October 11, 2025**
- ✅ Added accurate file size detection using HTTP HEAD requests with fallback to estimation
- ✅ Enhanced metadata display with Resolution Class (8K, 4K, 2K, Full HD, HD, SD)
- ✅ Added Megapixels calculation for image quality indicator
- ✅ Added Aspect Ratio detection (16:9, 4:3, 1:1, etc.)
- ✅ Added Compression Ratio and Quality indicators to metadata
- ✅ Implemented download button with gradient styling, responsive for mobile devices
- ✅ Fixed download bug - now uses accurate file extensions from MIME type (GIF, PNG, JPG, WEBP)
- ✅ Added category selector dropdown with all waifu.pics categories (31 SFW, 4 NSFW)
- ✅ Category selector updates dynamically when switching between SFW/NSFW modes
- ✅ Added "Random" option to get random category images
- ✅ Added favicon for browser tab customization
- ✅ Improved mobile responsiveness for all new features
- ✅ **Dynamic Background System**: Anime girl illustration background that changes based on real-time (morning 5-12, afternoon 12-17, evening 17-20, night 20-5)
- ✅ Generated 4 custom anime backgrounds (morning cherry blossom, afternoon sunny, evening sunset, night starry sky)
- ✅ Background transitions smoothly every minute to match current time
- ✅ Uses client's local timezone for accurate time-based theming
- ✅ **Enhanced Metadata Display**: Added 8 new metadata fields for comprehensive image information
  - Orientasi gambar (Landscape/Portrait/Square)
  - Color Depth (24-bit, 32-bit Alpha, 8-bit)
  - Pixel Density (PPI estimation)
  - Load Time (real-time measurement)
  - Bandwidth usage (KB/s)
  - Color Space (RGB, RGBA, sRGB)
  - Direct URL (full image link)
  - Quality rating with star indicators (⭐⭐⭐)
- ✅ **UI/UX Improvements**: 
  - Removed redundant download hint text (instructions now in collapsible tutorial)
  - Added toggle functionality for tutorial download button (PC/Laptop/Android/iPhone)
  - Implemented copy URL button with visual feedback in metadata section
  - Copy button changes color and shows "Tersalin!" when URL is copied successfully
  - Reorganized layout: moved "Info Gambar" button inside image box for cleaner UI
  - All control buttons (Download, Tutorial, Info) now unified in same container
  - Updated Info Gambar button styling to match Tutorial button design
  - Improved spacing and visual consistency across all buttons

# User Preferences

Preferred communication style: Simple, everyday language.

## GitHub Integration Note
- User declined to use Replit's GitHub connector integration
- GitHub credentials are stored manually in Replit Secrets:
  - Username: hitlabmodv2
  - Token: GITHUB_PERSONAL_ACCESS_TOKEN (environment variable)
- Repository: https://github.com/hitlabmodv2/WEB_RANDOM_IMG_SFW_NSFW.git
- Branch: main
- Note: Due to Replit's git lock restrictions, manual git operations via shell are not permitted. User should use Replit's Git pane UI for git operations.

# System Architecture

## Frontend Architecture

**Single Page Application (SPA) Design**
- The application uses vanilla JavaScript without any frontend framework
- DOM manipulation is handled through native JavaScript APIs
- State management is done through simple global variables (`currentMode`, `currentCategory`, `isMetadataOpen`)
- Event-driven architecture for user interactions (mode switching, image refresh, downloads)

**Responsive Design**
- Mobile-first approach with a max-width container (500px)
- Uses CSS flexbox for layout
- Gradient background with glassmorphism effects (backdrop-filter blur)
- Animations for smooth user experience (fadeIn, fadeInDown)

## External API Integration

**Multi-Source Anime Image API System**
- The application integrates multiple anime image APIs for comprehensive content coverage
- **Primary APIs**:
  1. **Waifu.pics** (https://api.waifu.pics) - Main source for reaction GIFs and standard categories
  2. **Waifu.im** (https://api.waifu.im) - Character-specific images and additional categories
  3. **Nekos.best** (https://nekos.best/api/v2) - High-quality SFW images and GIFs with 99.9% uptime
- Smart API router automatically selects the appropriate API based on selected category
- Fallback error handling ensures smooth user experience

**Category Distribution**:
- **SFW Mode (64 categories)**:
  - From Waifu.pics (31): waifu, neko, shinobu, megumin, bully, cuddle, cry, hug, awoo, kiss, lick, pat, smug, bonk, yeet, blush, smile, wave, highfive, handhold, nom, bite, glomp, slap, kill, kick, happy, wink, poke, dance, cringe
  - From Waifu.im (7): maid, marin-kitagawa, mori-calliope, raiden-shogun, selfies, uniform, kamisato-ayaka
  - From Nekos.best (26): husbando, kitsune, angry, baka, bored, facepalm, feed, handshake, laugh, lurk, nod, nope, peck, pout, punch, run, shoot, shrug, sleep, stare, think, thumbsup, tickle, yawn, neko-best, waifu-best (high-quality variants with artist attribution)
- **NSFW Mode (20 categories)**:
  - From Waifu.pics: waifu, neko, trap, blowjob
  - From Waifu.im: oppai, ero, ass, hentai, milf, oral, paizuri, ecchi, selfies, uniform, maid, marin-kitagawa, raiden-shogun, oppai-selfies, tentacles, gif

**API Response Handling**:
- Waifu.pics: Returns JSON with direct URL: `{ "url": "image_url" }`
- Waifu.im: Returns JSON with images array: `{ "images": [{ "url": "image_url", ... }] }`
- Nekos.best: Returns JSON with results array: `{ "results": [{ "url": "image_url", "artist_name": "...", "source_url": "..." }] }`
- API source is displayed in metadata for transparency

**Image Metadata System**
- Attempts to fetch actual file size using HTTP HEAD requests (with fallback to estimation if CORS blocked)
- Detects file type from MIME type for accurate format identification (GIF, PNG, JPEG, WEBP)
- Shows "Animated" indicator for GIF files
- Calculates resolution classification (8K UHD, 4K UHD, 2K QHD, Full HD, HD, SD)
- Displays megapixels for image quality indication
- Shows aspect ratio (16:9, 4:3, 1:1, 21:9, or custom ratios)
- Displays compression ratio percentage
- Shows quality indicator (Tinggi, Sedang, Standar)
- Provides collapsible metadata display with spoiler functionality
- Shows file format, category, load date, and source information

**Download Functionality**
- Download button appears below each loaded image with clear instructions
- Opens image in new tab for easy manual download (right-click → Save Image As)
- Button text: "Buka & Download" with helpful hint below
- Due to CORS restrictions from waifu.pics CDN, auto-download is not possible without backend proxy
- Responsive design optimized for mobile devices
- Gradient blue styling consistent with UI theme

**Category Selector**
- Dropdown to select specific anime categories
- SFW mode: 31 categories (waifu, neko, shinobu, megumin, bully, cuddle, cry, hug, awoo, kiss, lick, pat, smug, bonk, yeet, blush, smile, wave, highfive, handhold, nom, bite, glomp, slap, kill, kick, happy, wink, poke, dance, cringe)
- NSFW mode: 4 categories (waifu, neko, trap, blowjob)
- "Random" option to get images from random categories
- Auto-updates when switching between SFW/NSFW modes
- Mobile-optimized with custom arrow icon
- Smooth transitions and hover effects

## Static File Serving

**Simple HTTP Server Approach**
- Uses the `serve` npm package for static file serving
- Configured to run on a dynamic PORT (environment variable)
- No build process or compilation required
- Direct serving of HTML, CSS, and JavaScript files

**Rationale**: This architecture was chosen for simplicity and ease of deployment. A static site with API consumption is sufficient for the gallery functionality, avoiding unnecessary complexity of backend infrastructure. The serve package provides a production-ready static file server with minimal configuration.

## Asset Management

**Favicon Support**
- Standard favicon.jpg for browser tabs
- Apple touch icon support for iOS devices
- Images stored in root directory for easy access

# External Dependencies

## NPM Packages

**serve (v14.2.1)**
- Purpose: Static file HTTP server
- Used for: Serving HTML, CSS, JS, and image assets
- Configuration: Runs on dynamic PORT with fallback to 3000 for development

## External APIs

**Anime Image API**
- Purpose: Source of random anime images
- Categories: Multiple SFW and NSFW categories
- Response format: Image URLs with metadata
- CORS: Must support cross-origin requests from the frontend

## Runtime Requirements

**Node.js >= 18.0.0**
- Required for running the serve package
- Specified in package.json engines field

## Browser APIs

**Fetch API**
- Used for: API requests and HEAD requests for file size
- Required for: Image loading and metadata retrieval

**DOM APIs**
- Used for: Dynamic content updates and user interactions
- classList manipulation for UI state changes
- Event listeners for user actions