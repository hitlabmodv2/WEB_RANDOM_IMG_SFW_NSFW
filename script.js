let currentMode = 'sfw';
let currentCategory = '';
let isMetadataOpen = false;
let currentFileExtension = 'jpg';

const categories = {
    sfw: ['waifu', 'neko', 'shinobu', 'megumin', 'bully', 'cuddle', 'cry', 'hug', 'awoo', 'kiss', 'lick', 'pat', 'smug', 'bonk', 'yeet', 'blush', 'smile', 'wave', 'highfive', 'handhold', 'nom', 'bite', 'glomp', 'slap', 'kill', 'kick', 'happy', 'wink', 'poke', 'dance', 'cringe'],
    nsfw: ['waifu', 'neko', 'trap', 'blowjob']
};

function setDynamicBackground() {
    const hour = new Date().getHours();
    const body = document.body;
    
    body.classList.remove('morning', 'afternoon', 'evening', 'night');
    
    if (hour >= 5 && hour < 12) {
        body.classList.add('morning');
    } else if (hour >= 12 && hour < 17) {
        body.classList.add('afternoon');
    } else if (hour >= 17 && hour < 20) {
        body.classList.add('evening');
    } else {
        body.classList.add('night');
    }
}

setDynamicBackground();
setInterval(setDynamicBackground, 60000);

function toggleMetadata() {
    const metadataContent = document.getElementById('metadataContent');
    const spoilerBtn = document.getElementById('spoilerBtn');
    
    isMetadataOpen = !isMetadataOpen;
    
    if (isMetadataOpen) {
        metadataContent.classList.add('show');
        spoilerBtn.classList.add('active');
    } else {
        metadataContent.classList.remove('show');
        spoilerBtn.classList.remove('active');
    }
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

async function getActualFileSize(url) {
    try {
        const response = await fetch(url, { method: 'HEAD' });
        const contentLength = response.headers.get('content-length');
        const contentType = response.headers.get('content-type');
        if (contentLength) {
            return {
                size: parseInt(contentLength),
                mimeType: contentType
            };
        }
    } catch (error) {
        console.log('Tidak dapat mengambil ukuran file, menggunakan estimasi');
    }
    return null;
}

function getMimeTypeInfo(mimeType, extension) {
    if (mimeType) {
        if (mimeType.includes('gif')) return { type: 'GIF', extension: 'gif', animated: true };
        if (mimeType.includes('png')) return { type: 'PNG', extension: 'png', animated: false };
        if (mimeType.includes('jpeg') || mimeType.includes('jpg')) return { type: 'JPEG', extension: 'jpg', animated: false };
        if (mimeType.includes('webp')) return { type: 'WEBP', extension: 'webp', animated: false };
    }
    
    const ext = extension ? extension.toLowerCase().replace(/[^a-z0-9]/g, '') : 'jpg';
    if (ext === 'gif') return { type: 'GIF', extension: 'gif', animated: true };
    if (ext === 'png') return { type: 'PNG', extension: 'png', animated: false };
    if (ext === 'jpg' || ext === 'jpeg') return { type: 'JPEG', extension: 'jpg', animated: false };
    if (ext === 'webp') return { type: 'WEBP', extension: 'webp', animated: false };
    
    return { type: extension.toUpperCase(), extension: ext || 'jpg', animated: false };
}

function getCompressionRatio(fileSize, width, height) {
    const uncompressedSize = width * height * 3;
    const ratio = ((1 - (fileSize / uncompressedSize)) * 100);
    return ratio > 0 ? ratio.toFixed(1) : '0';
}

function getResolutionClass(width, height) {
    const pixels = width * height;
    if (pixels >= 7680 * 4320) return '8K UHD';
    if (pixels >= 3840 * 2160) return '4K UHD';
    if (pixels >= 2560 * 1440) return '2K QHD';
    if (pixels >= 1920 * 1080) return 'Full HD';
    if (pixels >= 1280 * 720) return 'HD';
    return 'SD';
}

function getAspectRatio(width, height) {
    const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
    const divisor = gcd(width, height);
    const ratioW = width / divisor;
    const ratioH = height / divisor;
    
    if (ratioW === 16 && ratioH === 9) return '16:9';
    if (ratioW === 4 && ratioH === 3) return '4:3';
    if (ratioW === 1 && ratioH === 1) return '1:1';
    if (ratioW === 21 && ratioH === 9) return '21:9';
    
    return `${ratioW}:${ratioH}`;
}

async function updateMetadata(imageUrl, category, loadStartTime) {
    const img = document.getElementById('animeImage');
    const now = new Date();
    const dateStr = `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}`;
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    const fileExtension = imageUrl.split('.').pop().split('?')[0];
    const width = img.naturalWidth || img.width;
    const height = img.naturalHeight || img.height;
    
    const megapixels = ((width * height) / 1000000).toFixed(1);
    const aspectRatio = getAspectRatio(width, height);
    const resolutionClass = getResolutionClass(width, height);
    
    const orientation = width > height ? 'Landscape 🖼️' : width < height ? 'Portrait 📱' : 'Square ⬛';
    
    const loadTime = loadStartTime ? ((Date.now() - loadStartTime) / 1000).toFixed(2) : '0.00';
    
    document.getElementById('imageDimensions').textContent = `${width} × ${height} px`;
    document.getElementById('fileSize').textContent = 'Memuat...';
    document.getElementById('imageCategory').textContent = category.toUpperCase();
    document.getElementById('loadDate').textContent = `${dateStr} ${timeStr}`;
    document.getElementById('megapixels').textContent = `${megapixels} MP`;
    document.getElementById('aspectRatio').textContent = aspectRatio;
    document.getElementById('resolutionClass').textContent = resolutionClass;
    document.getElementById('orientation').textContent = orientation;
    document.getElementById('loadTime').textContent = `${loadTime}s`;
    document.getElementById('imageUrl').textContent = imageUrl;
    
    const sizeData = await getActualFileSize(imageUrl);
    let actualFileSize = 0;
    let mimeType = null;
    
    if (sizeData && sizeData.size) {
        actualFileSize = sizeData.size;
        mimeType = sizeData.mimeType;
        document.getElementById('fileSize').textContent = formatFileSize(actualFileSize);
    } else {
        const estimatedSize = Math.round((width * height * 0.3) / 1024);
        actualFileSize = estimatedSize * 1024;
        const fileSizeEstimate = estimatedSize > 1024 ? 
            `~${(estimatedSize / 1024).toFixed(1)} MB` : 
            `~${estimatedSize} KB`;
        document.getElementById('fileSize').textContent = fileSizeEstimate;
    }
    
    const fileInfo = getMimeTypeInfo(mimeType, fileExtension);
    currentFileExtension = fileInfo.extension;
    const fileTypeDisplay = fileInfo.animated ? `${fileInfo.type} (Animated)` : fileInfo.type;
    document.getElementById('fileType').textContent = fileTypeDisplay;
    
    let colorDepth = '24-bit';
    if (fileInfo.type === 'PNG') colorDepth = '32-bit (Alpha)';
    if (fileInfo.type === 'GIF') colorDepth = '8-bit';
    document.getElementById('colorDepth').textContent = colorDepth;
    
    const compressionRatio = getCompressionRatio(actualFileSize, width, height);
    document.getElementById('compression').textContent = `${compressionRatio}%`;
    
    const pixelDensity = Math.sqrt(width * height) / 100;
    const qualityText = pixelDensity > 15 ? 'Tinggi ⭐⭐⭐' : pixelDensity > 10 ? 'Sedang ⭐⭐' : 'Standar ⭐';
    document.getElementById('quality').textContent = qualityText;
    
    const ppi = Math.round(Math.sqrt(width * height) / 10);
    document.getElementById('pixelDensity').textContent = `~${ppi} PPI`;
    
    const bandwidthKbps = loadTime > 0 ? ((actualFileSize / 1024) / parseFloat(loadTime)).toFixed(1) : '0';
    document.getElementById('bandwidth').textContent = `${bandwidthKbps} KB/s`;
    
    const colorSpace = fileInfo.type === 'JPEG' ? 'RGB (sRGB)' : fileInfo.type === 'PNG' ? 'RGBA' : 'RGB';
    document.getElementById('colorSpace').textContent = colorSpace;
    
    document.getElementById('metadataSection').classList.add('show');
}

function updateDateTime() {
    const now = new Date();
    
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    
    const dayName = days[now.getDay()];
    const date = now.getDate();
    const month = months[now.getMonth()];
    const year = now.getFullYear();
    
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    document.getElementById('date').textContent = `${dayName}, ${date} ${month} ${year}`;
    document.getElementById('time').textContent = `${hours}:${minutes}:${seconds}`;
}

function updateCategoryDropdown() {
    const dropdown = document.getElementById('categoryDropdown');
    const categoryList = categories[currentMode];
    
    dropdown.innerHTML = '<option value="random">🎲 Random</option>';
    
    categoryList.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat;
        option.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
        dropdown.appendChild(option);
    });
}

async function loadNewImage() {
    const loader = document.getElementById('loader');
    const imageWrapper = document.getElementById('imageWrapper');
    const animeImage = document.getElementById('animeImage');
    const metadataSection = document.getElementById('metadataSection');
    
    loader.style.display = 'block';
    imageWrapper.classList.remove('show');
    metadataSection.classList.remove('show');
    
    const loadStartTime = Date.now();
    
    try {
        const dropdown = document.getElementById('categoryDropdown');
        const selectedCategory = dropdown.value;
        
        let categoryToUse;
        if (selectedCategory === 'random') {
            const categoryList = categories[currentMode];
            categoryToUse = categoryList[Math.floor(Math.random() * categoryList.length)];
        } else {
            categoryToUse = selectedCategory;
        }
        
        currentCategory = categoryToUse;
        
        const response = await fetch(`https://api.waifu.pics/${currentMode}/${categoryToUse}`);
        const data = await response.json();
        
        animeImage.onload = () => {
            loader.style.display = 'none';
            imageWrapper.classList.add('show');
            updateMetadata(data.url, categoryToUse, loadStartTime);
        };
        
        animeImage.src = data.url;
    } catch (error) {
        console.error('Error loading image:', error);
        loader.innerHTML = '<p>❌ Gagal memuat gambar. Coba lagi!</p>';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 2000);
    }
}

document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        currentMode = this.dataset.mode;
        updateCategoryDropdown();
        loadNewImage();
    });
});

document.getElementById('categoryDropdown').addEventListener('change', loadNewImage);
document.getElementById('refreshBtn').addEventListener('click', loadNewImage);
document.getElementById('spoilerBtn').addEventListener('click', toggleMetadata);

document.getElementById('tutorialBtn').addEventListener('click', function() {
    const tutorialContent = document.getElementById('tutorialContent');
    const tutorialBtn = document.getElementById('tutorialBtn');
    
    tutorialContent.classList.toggle('show');
    tutorialBtn.classList.toggle('active');
});

document.getElementById('copyUrlBtn').addEventListener('click', function() {
    const imageUrl = document.getElementById('imageUrl').textContent;
    const copyBtn = document.getElementById('copyUrlBtn');
    const copyText = copyBtn.querySelector('.copy-text');
    
    if (!imageUrl || imageUrl === '-') return;
    
    navigator.clipboard.writeText(imageUrl).then(() => {
        copyBtn.classList.add('copied');
        copyText.textContent = 'Tersalin!';
        
        setTimeout(() => {
            copyBtn.classList.remove('copied');
            copyText.textContent = 'Salin';
        }, 2000);
    }).catch(err => {
        console.error('Gagal menyalin URL:', err);
        copyText.textContent = 'Gagal';
        setTimeout(() => {
            copyText.textContent = 'Salin';
        }, 2000);
    });
});

document.getElementById('downloadBtn').addEventListener('click', function() {
    const img = document.getElementById('animeImage');
    const imageUrl = img.src;
    
    if (!imageUrl) return;
    
    const a = document.createElement('a');
    a.href = imageUrl;
    a.download = `anime_${currentCategory}_${Date.now()}.${currentFileExtension}`;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    
    document.body.appendChild(a);
    a.click();
    
    setTimeout(() => {
        document.body.removeChild(a);
    }, 100);
});

const scrollTopBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

updateDateTime();
setInterval(updateDateTime, 1000);

updateCategoryDropdown();
loadNewImage();
