# Ringkasan Proyek / Overview

Aplikasi Anime Gallery ini menampilkan gambar anime acak dari berbagai API eksternal, menyediakan mode SFW (Safe For Work) dan NSFW (Not Safe For Work) dengan pilihan kategori yang sangat lengkap. Pengguna dapat me-refresh untuk mendapatkan gambar baru, melihat metadata detail, dan mengunduh konten. Dibangun sebagai situs statis ringan menggunakan HTML, CSS, dan JavaScript murni tanpa backend atau database, memudahkan deployment melalui HTTP server sederhana.

# Preferensi Pengguna / User Preferences

Gaya komunikasi: Bahasa sehari-hari yang sederhana.
Preferred communication style: Simple, everyday language.

# Perubahan Terbaru / Recent Changes

**14 Oktober 2025 - Enhancement Mobile UI & Autocomplete Anime Search**:
- ✅ **Tombol Mode Lebih Compact**: Ukuran tombol SFW, NSFW, dan Anime Character dikecilkan untuk tampilan mobile (padding 8px, font 0.85rem)
- ✅ **Fitur Ganti Gambar Karakter**: 
  - Mengambil multiple gambar dari Jikan API endpoint `/characters/{id}/pictures`
  - Tombol "Ganti Gambar" muncul otomatis jika karakter memiliki lebih dari 1 gambar
  - Cycle through gambar tanpa counter untuk tampilan yang lebih clean
- ✅ **Autocomplete Anime Search**: 
  - Dropdown saran anime muncul saat user mengetik (minimum 2 karakter)
  - Menampilkan 5 saran anime dengan thumbnail, judul, tipe, dan tahun
  - Debounce 500ms untuk efisiensi API calls
  - Rate limiting dengan delay 350ms untuk menghindari API error
  - Click suggestion untuk langsung mencari karakter dari anime tersebut
- ✅ **Mobile Responsive**: Semua input dan button di mode Anime Character dioptimasi untuk mobile (font size 0.85rem, padding lebih kecil)
- ✅ **Fix UI Bug**: Gambar dan metadata sekarang otomatis hilang saat masuk ke mode Anime Character (tidak ada gambar sisa dari mode sebelumnya)

**14 Oktober 2025 - Fitur Anime Character Search (v2 - Update Flow)**:
- ✅ **Mode Anime Character Baru**: Menambahkan mode ketiga di samping SFW dan NSFW untuk mencari karakter berdasarkan judul anime
- ✅ **Cara Kerja (Flow Baru)**: 
  1. Klik mode "Anime Character" → **TIDAK ada gambar**, hanya tampil search box
  2. User input judul anime (contoh: Naruto, One Piece, Attack on Titan)
  3. Sistem mencari anime menggunakan Jikan API → menampilkan **LIST karakter** dari anime tersebut
  4. User **pilih karakter dari list** → **BARU muncul gambar** karakter yang dipilih dengan metadata lengkap
  5. Klik "Gambar Berikutnya" untuk cycle ke karakter lain dari list
- ✅ **UI Features**:
  - Character list dengan nama dan role (Main/Supporting/Background)
  - Filter/search box untuk mencari karakter dalam list
  - Null check untuk mencegah error pada element yang tidak ada
- ✅ **API Integration**: Menggunakan Jikan API v4 untuk:
  - Search anime by title dengan sort by popularity
  - Fetch character list dari anime yang dipilih
  - Rate limiting dengan delay 350ms antar API calls
- ✅ **Character Metadata**: Menampilkan nama karakter dan role di metadata
- ✅ **Error Handling**: Pesan error yang jelas untuk anime tidak ditemukan atau tidak ada karakter

**13 Oktober 2025 - Penambahan Kategori Baru**:
- ✅ **17 Kategori SFW GIF Baru**: Menambahkan versi GIF animated dari kategori yang belum ada:
  - `lurk-gif`, `shoot-gif`, `sleep-gif`, `shrug-gif`, `stare-gif`, `think-gif`, `run-gif`
  - `nod-gif`, `nope-gif`, `angry-gif`, `facepalm-gif`, `feed-gif`, `handshake-gif`
  - `laugh-gif`, `punch-gif`, `yawn-gif`, `peck-gif`
- ✅ **1 Kategori NSFW Baru**: Menambahkan `mori-calliope` (Mori Calliope dari Hololive) ke kategori NSFW dari Waifu.im API
- ✅ **Total Kategori Terbaru**: Sekarang tersedia **105 kategori SFW** dan **18 kategori NSFW**
- ✅ **Sumber API**: Kategori GIF baru menggunakan Nekos.best API, kategori NSFW baru dari Waifu.im

**12 Oktober 2025 - Perbaikan Loading & Performa**:
- ✅ **Timeout Protection**: Menambahkan timeout 15 detik untuk semua API calls agar tidak loading selamanya
- ✅ **Pesan Loading Bertahap**: Loading message sekarang lebih informatif dengan 3 tahap:
  - Awal: "Memuat gambar..."
  - 3 detik: "⏳ Sedang mencari gambar yang tepat..."
  - 8 detik: "⏳ API membutuhkan waktu lebih lama..." dengan saran
- ✅ **Optimasi API Waifu.im**: Menghapus filter exclude GIF untuk NSFW agar API bisa mengembalikan gambar atau GIF sesuai yang tersedia
- ✅ **Perbaikan CORS Handling**: File size check sekarang punya timeout 3 detik dan fallback ke estimasi jika CORS blocked
- ✅ **Error Messages**: Pesan error lebih jelas membedakan timeout API vs error loading gambar

**12 Oktober 2025**:
- ✅ **Perbaikan Bug NSFW**: Memperbaiki error loading gambar di mode NSFW dengan mengubah parameter API waifu.im dari `excluded_files=.gif` menjadi `excluded_files=gif`
- ✅ **Penambahan 24 Kategori SFW Baru**: Menambahkan versi GIF animated dari kategori populer (cuddle-gif, hug-gif, cry-gif, kiss-gif, dan lainnya) untuk memberikan lebih banyak variasi
- ✅ **Perbaikan Bug NSFW**: Menghapus 3 kategori NSFW yang tidak valid (oppai-selfies, tentacles, gif) karena tag tidak tersedia di API
- ✅ **Total Kategori Setelah Perubahan Ini**: 88 kategori SFW dan 17 kategori NSFW

# System Architecture

## Frontend Architecture

The application is a Single Page Application (SPA) built with vanilla JavaScript for DOM manipulation and state management. It employs a mobile-first responsive design using CSS flexbox, gradient backgrounds, and glassmorphism effects, with smooth animations for enhanced user experience.

## External API Integration

Sistem multi-source yang mengintegrasikan empat API gambar anime utama:
- **Waifu.pics, Waifu.im, dan Nekos.best**: Menyediakan **105 kategori SFW** dan **18 kategori NSFW** untuk mode random
- **Jikan API (MyAnimeList)**: Mode Anime Character untuk mencari karakter berdasarkan judul anime

Smart API router secara dinamis memilih API yang sesuai berdasarkan mode dan kategori yang dipilih, dengan penanganan error yang robust. Sistem juga mencakup ekstraksi metadata gambar yang komprehensif (dimensi, ukuran, format, resolusi, aspect ratio, kualitas, waktu loading) dan menampilkan sumber API secara transparan.

### ✨ Kategori SFW (Safe For Work) - 105 Kategori

#### Karakter Anime Populer
- **waifu** (Waifu.pics) - Karakter wanita anime
- **waifu-best** (Nekos.best) - Karakter wanita anime versi alternatif
- **neko** (Waifu.pics) - Gadis kucing (catgirl)
- **neko-best** (Nekos.best) - Gadis kucing versi alternatif
- **shinobu** (Waifu.pics) - Karakter Shinobu
- **megumin** (Waifu.pics) - Karakter Megumin
- **maid** (Waifu.im) - Karakter pembantu/maid
- **marin-kitagawa** (Waifu.im) - Karakter Marin Kitagawa
- **mori-calliope** (Waifu.im) - Karakter Mori Calliope (VTuber)
- **raiden-shogun** (Waifu.im) - Karakter Raiden Shogun (Genshin Impact)
- **kamisato-ayaka** (Waifu.im) - Karakter Kamisato Ayaka (Genshin Impact)
- **husbando** (Nekos.best) - Karakter pria anime
- **kitsune** (Nekos.best) - Gadis rubah (foxgirl)

#### Reaksi & Ekspresi (Gambar Statis)
- **bully** - Mem-bully
- **cuddle** - Berpelukan
- **cry** - Menangis
- **hug** - Memeluk
- **awoo** - Ekspresi "awoo"
- **kiss** - Mencium
- **lick** - Menjilat
- **pat** - Mengelus kepala
- **smug** - Ekspresi sombong
- **bonk** - Memukul dengan benda
- **yeet** - Melempar
- **blush** - Malu/tersipu
- **smile** - Tersenyum
- **wave** - Melambai
- **highfive** - Tos/high five
- **handhold** - Berpegangan tangan
- **nom** - Menggigit makanan
- **bite** - Menggigit
- **glomp** - Memeluk dengan antusias
- **slap** - Menampar
- **kill** - Aksi membunuh (anime style)
- **kick** - Menendang
- **happy** - Bahagia
- **wink** - Mengedipkan mata
- **poke** - Mencolek
- **dance** - Menari
- **cringe** - Ekspresi jijik/cringe

#### Reaksi & Ekspresi dari Nekos.best
- **angry** - Marah
- **baka** - Ekspresi "baka" (bodoh)
- **bored** - Bosan
- **facepalm** - Menepuk jidat
- **feed** - Memberi makan
- **handshake** - Berjabat tangan
- **laugh** - Tertawa
- **lurk** - Mengintip
- **nod** - Mengangguk
- **nope** - Menolak
- **peck** - Kecupan ringan
- **pout** - Cemberut
- **punch** - Meninju
- **run** - Berlari
- **shoot** - Menembak
- **shrug** - Mengangkat bahu
- **sleep** - Tidur
- **stare** - Menatap
- **think** - Berpikir
- **thumbsup** - Jempol ke atas
- **tickle** - Menggelitik
- **yawn** - Menguap

#### Reaksi & Ekspresi (GIF Animated) - BARU! 🎬
- **cuddle-gif** - Berpelukan (animasi)
- **hug-gif** - Memeluk (animasi)
- **cry-gif** - Menangis (animasi)
- **kiss-gif** - Mencium (animasi)
- **blush-gif** - Malu (animasi)
- **smile-gif** - Tersenyum (animasi)
- **wave-gif** - Melambai (animasi)
- **wink-gif** - Mengedipkan mata (animasi)
- **bite-gif** - Menggigit (animasi)
- **poke-gif** - Mencolek (animasi)
- **pat-gif** - Mengelus kepala (animasi)
- **highfive-gif** - Tos (animasi)
- **handhold-gif** - Berpegangan tangan (animasi)
- **nom-gif** - Menggigit makanan (animasi)
- **slap-gif** - Menampar (animasi)
- **kick-gif** - Menendang (animasi)
- **happy-gif** - Bahagia (animasi)
- **dance-gif** - Menari (animasi)
- **yeet-gif** - Melempar (animasi)
- **smug-gif** - Ekspresi sombong (animasi)
- **tickle-gif** - Menggelitik (animasi)
- **thumbsup-gif** - Jempol ke atas (animasi)
- **pout-gif** - Cemberut (animasi)
- **baka-gif** - Ekspresi "baka" (animasi)
- **lurk-gif** - Mengintip (animasi) 🆕
- **shoot-gif** - Menembak (animasi) 🆕
- **sleep-gif** - Tidur (animasi) 🆕
- **shrug-gif** - Mengangkat bahu (animasi) 🆕
- **stare-gif** - Menatap (animasi) 🆕
- **think-gif** - Berpikir (animasi) 🆕
- **run-gif** - Berlari (animasi) 🆕
- **nod-gif** - Mengangguk (animasi) 🆕
- **nope-gif** - Menolak (animasi) 🆕
- **angry-gif** - Marah (animasi) 🆕
- **facepalm-gif** - Menepuk jidat (animasi) 🆕
- **feed-gif** - Memberi makan (animasi) 🆕
- **handshake-gif** - Berjabat tangan (animasi) 🆕
- **laugh-gif** - Tertawa (animasi) 🆕
- **punch-gif** - Meninju (animasi) 🆕
- **yawn-gif** - Menguap (animasi) 🆕
- **peck-gif** - Kecupan ringan (animasi) 🆕

#### Tema Khusus
- **selfies** (Waifu.im) - Foto selfie karakter anime
- **uniform** (Waifu.im) - Karakter dengan seragam

### 🔞 Kategori NSFW (Not Safe For Work) - 18 Kategori

**Peringatan**: Konten dewasa 18+. Hanya untuk pengguna dewasa.

#### Dari Waifu.pics (4 kategori)
- **waifu** - Karakter wanita dewasa
- **neko** - Gadis kucing dewasa
- **trap** - Karakter crossdressing
- **blowjob** - Konten eksplisit

#### Dari Waifu.im (14 kategori)
- **oppai** - Fokus pada payudara besar
- **ero** - Konten erotis
- **ass** - Fokus pada pantat
- **hentai** - Konten hentai eksplisit
- **milf** - Karakter wanita dewasa/mature
- **oral** - Konten oral
- **paizuri** - Tindakan paizuri
- **ecchi** - Konten ecchi/suggestive
- **selfies** - Selfie dewasa
- **uniform** - Seragam (versi dewasa)
- **maid** - Maid (versi dewasa)
- **marin-kitagawa** - Karakter Marin Kitagawa (versi dewasa)
- **mori-calliope** - Karakter Mori Calliope dari Hololive (versi dewasa) 🆕
- **raiden-shogun** - Raiden Shogun (versi dewasa)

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