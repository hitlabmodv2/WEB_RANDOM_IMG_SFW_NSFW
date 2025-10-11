#!/bin/bash

# Script untuk upload ke GitHub
# Repository: https://github.com/hitlabmodv2/WEB_RANDOM_IMG_SFW_NSFW.git
# Branch: main

echo "🚀 Memulai proses upload ke GitHub..."

# Konfigurasi git user
git config --global user.name "hitlabmodv2"
git config --global user.email "hitlabmodv2@users.noreply.github.com"

# Add semua file (node_modules sudah dikecualikan oleh .gitignore)
echo "📦 Menambahkan file ke staging area..."
git add .

# Commit changes
echo "💾 Membuat commit..."
git commit -m "Upload Anime Gallery App - Random Image SFW/NSFW"

# Set remote URL dengan token
echo "🔗 Menghubungkan ke GitHub repository..."
git remote remove origin 2>/dev/null
git remote add origin https://hitlabmodv2:${GITHUB_PERSONAL_ACCESS_TOKEN}@github.com/hitlabmodv2/WEB_RANDOM_IMG_SFW_NSFW.git

# Push ke branch main
echo "⬆️ Mengupload ke GitHub..."
git branch -M main
git push -u origin main --force

echo "✅ Upload selesai! Cek di: https://github.com/hitlabmodv2/WEB_RANDOM_IMG_SFW_NSFW"
