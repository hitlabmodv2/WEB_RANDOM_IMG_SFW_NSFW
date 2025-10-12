# Overview

This Anime Gallery web application displays random anime images from external APIs, offering both SFW and NSFW modes with extensive category options. Users can refresh for new images, view detailed metadata, and download content. Built as a lightweight static site using vanilla HTML, CSS, and JavaScript, it requires no backend or database, making it easy to deploy and serve via a simple HTTP server.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The application is a Single Page Application (SPA) built with vanilla JavaScript for DOM manipulation and state management. It employs a mobile-first responsive design using CSS flexbox, gradient backgrounds, and glassmorphism effects, with smooth animations for enhanced user experience.

## External API Integration

A multi-source system integrates three primary anime image APIs: Waifu.pics, Waifu.im, and Nekos.best, covering 64 SFW and 20 NSFW categories. A smart API router dynamically selects the appropriate API based on the chosen category, with robust error handling. The system also includes comprehensive image metadata extraction (dimensions, size, format, resolution, aspect ratio, quality, load time) and transparent display of the API source.

## Download Functionality

The application provides a "Buka & Download" button that opens images in a new tab for manual saving. Direct auto-download is not implemented due to CORS restrictions.

## Category Selector

A dynamic dropdown allows users to select SFW or NSFW categories, which are organized alphabetically and include a "Random" option. The selector updates dynamically based on the active mode.

## Static File Serving

The project uses the `serve` npm package for static file hosting, facilitating simple deployment without complex build processes.

## Asset Management

Includes standard favicon and Apple touch icon support.

# External Dependencies

## NPM Packages

- **serve**: Static file HTTP server for serving HTML, CSS, JS, and image assets.

## External APIs

- **Waifu.pics**: Provides standard SFW categories and reaction GIFs.
- **Waifu.im**: Offers character-specific images and additional SFW/NSFW categories.
- **Nekos.best**: Supplies high-quality SFW images and GIFs, often with artist attribution.

## Runtime Requirements

- **Node.js**: Version 18.0.0 or higher is required to run the `serve` package.

## Browser APIs

- **Fetch API**: Utilized for all API requests and HTTP HEAD requests for metadata.
- **DOM APIs**: Used for dynamic content updates, event handling, and UI manipulation.