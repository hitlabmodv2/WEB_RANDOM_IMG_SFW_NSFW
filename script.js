let currentMode = 'sfw';

const categories = {
    sfw: ['waifu', 'neko', 'shinobu', 'megumin', 'bully', 'cuddle', 'cry', 'hug', 'awoo', 'kiss', 'lick', 'pat', 'smug', 'bonk', 'yeet', 'blush', 'smile', 'wave', 'highfive', 'handhold', 'nom', 'bite', 'glomp', 'slap', 'kill', 'kick', 'happy', 'wink', 'poke', 'dance', 'cringe'],
    nsfw: ['waifu', 'neko', 'trap', 'blowjob']
};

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
    
    loader.style.display = 'block';
    imageWrapper.classList.remove('show');
    
    try {
        const categoryList = categories[currentMode];
        const randomCategory = categoryList[Math.floor(Math.random() * categoryList.length)];
        
        const response = await fetch(`https://api.waifu.pics/${currentMode}/${randomCategory}`);
        const data = await response.json();
        
        animeImage.onload = () => {
            loader.style.display = 'none';
            imageWrapper.classList.add('show');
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

updateDateTime();
setInterval(updateDateTime, 1000);

loadNewImage();
