let currentMode = 'sfw';
let currentCategory = '';
let isMetadataOpen = false;

const categories = {
    sfw: ['waifu', 'neko', 'shinobu', 'megumin', 'bully', 'cuddle', 'cry', 'hug', 'awoo', 'kiss', 'lick', 'pat', 'smug', 'bonk', 'yeet', 'blush', 'smile', 'wave', 'highfive', 'handhold', 'nom', 'bite', 'glomp', 'slap', 'kill', 'kick', 'happy', 'wink', 'poke', 'dance', 'cringe'],
    nsfw: ['waifu', 'neko', 'trap', 'blowjob']
};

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

function updateMetadata(imageUrl, category) {
    const img = document.getElementById('animeImage');
    const now = new Date();
    const dateStr = `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}`;
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    const fileExtension = imageUrl.split('.').pop().split('?')[0].toUpperCase();
    const fileType = fileExtension || 'JPG';
    
    const width = img.naturalWidth || img.width;
    const height = img.naturalHeight || img.height;
    
    const estimatedSize = Math.round((width * height * 0.3) / 1024);
    const fileSizeEstimate = estimatedSize > 1024 ? 
        `~${(estimatedSize / 1024).toFixed(1)} MB` : 
        `~${estimatedSize} KB`;
    
    document.getElementById('imageDimensions').textContent = `${width} × ${height} px`;
    document.getElementById('fileSize').textContent = fileSizeEstimate;
    document.getElementById('fileType').textContent = fileType;
    document.getElementById('imageCategory').textContent = category.toUpperCase();
    document.getElementById('loadDate').textContent = `${dateStr} ${timeStr}`;
    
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

async function loadNewImage() {
    const loader = document.getElementById('loader');
    const imageWrapper = document.getElementById('imageWrapper');
    const animeImage = document.getElementById('animeImage');
    const metadataSection = document.getElementById('metadataSection');
    
    loader.style.display = 'block';
    imageWrapper.classList.remove('show');
    metadataSection.classList.remove('show');
    
    try {
        const categoryList = categories[currentMode];
        const randomCategory = categoryList[Math.floor(Math.random() * categoryList.length)];
        currentCategory = randomCategory;
        
        const response = await fetch(`https://api.waifu.pics/${currentMode}/${randomCategory}`);
        const data = await response.json();
        
        animeImage.onload = () => {
            loader.style.display = 'none';
            imageWrapper.classList.add('show');
            updateMetadata(data.url, randomCategory);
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
        loadNewImage();
    });
});

document.getElementById('refreshBtn').addEventListener('click', loadNewImage);
document.getElementById('spoilerBtn').addEventListener('click', toggleMetadata);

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

loadNewImage();
