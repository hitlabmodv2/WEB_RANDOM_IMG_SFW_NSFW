# Overview

This Anime Gallery application displays random anime images from various external APIs, offering both SFW (Safe For Work) and NSFW (Not Safe For Work) modes with an extensive range of categories. Users can refresh for new images, view detailed metadata, and download content. It is built as a lightweight static site using pure HTML, CSS, and JavaScript, requiring no backend or database, making deployment via a simple HTTP server straightforward.

# User Preferences

Gaya komunikasi: Bahasa sehari-hari yang sederhana.
Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The application is a Single Page Application (SPA) built with vanilla JavaScript for DOM manipulation and state management. It features a mobile-first responsive design, utilizing CSS flexbox, gradient backgrounds, and glassmorphism effects, with smooth animations for an enhanced user experience. Key UI elements include a three-dot navigation menu with "Info Server" and "Developer" options, a hacker/terminal-style loading screen, and a compact mobile-optimized footer.

## External API Integration

A multi-source system integrates four primary anime image APIs:
-   **Waifu.pics, Waifu.im, and Nekos.best**: Provide 105 SFW and 18 NSFW categories for random image generation.
-   **Jikan API (MyAnimeList)**: Powers the Anime Character mode, allowing users to search for characters by anime title and view character-specific images.

A smart API router dynamically selects the appropriate API based on the selected mode and category, with robust error handling. The system also includes comprehensive image metadata extraction (dimensions, size, format, resolution, aspect ratio, quality, loading time) and transparent display of the API source.

## Features

-   **Dynamic Category Selection**: Users can choose between SFW, NSFW, and Anime Character modes, with a dynamic dropdown for category selection, including a "Random" option.
-   **Anime Character Search**: A dedicated mode allows searching for anime characters. Users input an anime title, receive a list of characters, and can select a character to display their images with metadata. Features include autocomplete suggestions for anime titles, dynamic image cycling for characters with multiple pictures, and mobile-responsive UI.
-   **Image Download**: A "Buka & Download" button opens images in a new tab for manual saving.
-   **Loading and Error Handling**: Implements a 15-second timeout for all API calls, multi-stage loading messages, and clear error messages for API timeouts or image loading failures.
-   **Responsive Design**: All UI components, including menus, buttons, and content, are optimized for mobile devices.

## Static File Serving

The project uses the `serve` npm package for static file hosting, enabling simple deployment.

## Asset Management

Includes standard favicon and Apple touch icon support.

# External Dependencies

## NPM Packages

-   **serve**: Static file HTTP server for serving HTML, CSS, JS, and image assets.

## External APIs

-   **Waifu.pics**: Provides SFW categories and reaction GIFs.
-   **Waifu.im**: Offers character-specific images and additional SFW/NSFW categories.
-   **Nekos.best**: Supplies high-quality SFW images and GIFs.
-   **Jikan API (MyAnimeList)**: Used for searching anime and fetching character lists and images.

## Runtime Requirements

-   **Node.js**: Version 18.0.0 or higher is required.

## Browser APIs

-   **Fetch API**: Utilized for all API requests and HTTP HEAD requests for metadata.
-   **DOM APIs**: Used for dynamic content updates, event handling, and UI manipulation.