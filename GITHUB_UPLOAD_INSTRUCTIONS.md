# Panduan Upload ke GitHub

## Informasi Repository
- **Repository URL**: https://github.com/hitlabmodv2/WEB_RANDOM_IMG_SFW_NSFW.git
- **Username**: hitlabmodv2
- **Token**: Sudah tersimpan di Replit Secrets (GITHUB_PERSONAL_ACCESS_TOKEN)
- **Branch**: main

## File yang TIDAK akan diupload (sudah dikonfigurasi di .gitignore):
- ❌ node_modules/
- ❌ package-lock.json
- ❌ File sistem (.DS_Store, Thumbs.db)
- ❌ File konfigurasi Replit (.replit, replit.nix, .config/, dll)

## File yang AKAN diupload:
- ✅ index.html
- ✅ style.css
- ✅ script.js
- ✅ README.md
- ✅ replit.md
- ✅ package.json
- ✅ LICENSE
- ✅ favicon.jpg
- ✅ attached_assets/ (folder)
- ✅ .gitignore

## Cara Upload Menggunakan Git Pane di Replit:

### Langkah 1: Buka Git Pane
1. Lihat di sidebar kiri Replit
2. Klik icon **Git** (biasanya icon cabang/branch)

### Langkah 2: Stage Changes
1. Di Git pane, Anda akan melihat daftar file yang berubah
2. Pastikan **node_modules TIDAK ada** dalam daftar (sudah otomatis dikecualikan oleh .gitignore)
3. Klik tombol "Stage all" atau centang file satu per satu

### Langkah 3: Commit Changes
1. Di bagian bawah Git pane, ketik commit message, contoh: "Initial commit - Anime Gallery App"
2. Klik tombol **Commit**

### Langkah 4: Connect ke GitHub Repository
1. Klik tombol **Connect to GitHub** atau **Add remote**
2. Masukkan URL repository: `https://github.com/hitlabmodv2/WEB_RANDOM_IMG_SFW_NSFW.git`
3. Pilih authentication method: **Personal Access Token**
4. Username: `hitlabmodv2`
5. Token: Gunakan token yang sudah Anda simpan di Secrets (sistem akan otomatis mengambilnya)

### Langkah 5: Push ke GitHub
1. Pastikan branch yang dipilih adalah **main**
2. Klik tombol **Push** atau **Sync**
3. Tunggu proses upload selesai

## Verifikasi Upload Berhasil:
1. Buka https://github.com/hitlabmodv2/WEB_RANDOM_IMG_SFW_NSFW
2. Periksa apakah semua file sudah ada (kecuali node_modules)
3. Pastikan folder attached_assets/ ada di repository

## Catatan Penting:
- ⚠️ Jika Git pane tidak bisa connect dengan token otomatis, Anda perlu copy-paste token secara manual
- ⚠️ Pastikan repository di GitHub sudah dibuat terlebih dahulu
- ⚠️ Gunakan branch **main** (bukan master) sesuai permintaan Anda
