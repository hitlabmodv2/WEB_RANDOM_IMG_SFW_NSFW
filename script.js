(function() {
    const loadingScreen = document.getElementById('loadingScreen');
    const loadingBar = document.getElementById('loadingBar');
    const loadingPercentage = document.getElementById('loadingPercentage');
    const codeLine1 = document.getElementById('codeLine1');
    const codeLine2 = document.getElementById('codeLine2');
    const codeLine3 = document.getElementById('codeLine3');
    const terminalLine2 = document.getElementById('terminalLine2');
    const terminalLine3 = document.getElementById('terminalLine3');
    
    if (!loadingScreen) return;
    
    const codeLines = [
        'npm install anime-gallery@latest',
        'Initializing components... [████████████] 100%',
        'Connected to API successfully! ✓'
    ];
    
    let progress = 0;
    let currentLine = 0;
    let currentChar = 0;
    let isLoadingComplete = false;
    
    function typeCode() {
        if (isLoadingComplete || currentLine >= codeLines.length) return;
        
        const line = codeLines[currentLine];
        const targetElement = currentLine === 0 ? codeLine1 : currentLine === 1 ? codeLine2 : codeLine3;
        
        if (!targetElement) return;
        
        if (currentChar < line.length) {
            targetElement.textContent += line[currentChar];
            currentChar++;
            setTimeout(typeCode, 30);
        } else {
            currentChar = 0;
            currentLine++;
            
            if (currentLine === 1) {
                const cursor = document.querySelector('.cursor');
                if (cursor) cursor.remove();
                if (terminalLine2) terminalLine2.style.display = 'flex';
                setTimeout(typeCode, 200);
            } else if (currentLine === 2) {
                if (terminalLine3) terminalLine3.style.display = 'flex';
                setTimeout(typeCode, 200);
            }
        }
    }
    
    typeCode();
    
    const loadingInterval = setInterval(() => {
        if (isLoadingComplete) {
            clearInterval(loadingInterval);
            return;
        }
        
        progress += Math.random() * 12;
        
        if (progress >= 100) {
            progress = 100;
            isLoadingComplete = true;
            clearInterval(loadingInterval);
            
            if (loadingBar) loadingBar.style.width = '100%';
            if (loadingPercentage) loadingPercentage.textContent = '100%';
            
            setTimeout(() => {
                if (loadingScreen) loadingScreen.classList.add('hidden');
                setTimeout(() => {
                    if (loadingScreen && loadingScreen.parentNode) {
                        loadingScreen.remove();
                    }
                }, 500);
            }, 800);
        } else {
            if (loadingBar) loadingBar.style.width = progress + '%';
            if (loadingPercentage) loadingPercentage.textContent = Math.floor(progress) + '%';
        }
    }, 100);
})();

let currentMode = 'sfw';
let currentCategory = '';
let isMetadataOpen = false;
let currentFileExtension = 'jpg';

const apiSources = {
    waifuPics: 'waifu.pics',
    waifuIm: 'waifu.im',
    nekosBest: 'nekos.best',
    jikan: 'jikan.moe (MyAnimeList)'
};

let currentCharacterResults = [];
let currentCharacterIndex = 0;
let currentCharacterImages = [];
let currentCharacterImageIndex = 0;
let animeSuggestionTimeout = null;

const categoryMapping = {
    sfw: {
        'waifu': { api: 'waifuPics', endpoint: 'waifu' },
        'neko': { api: 'waifuPics', endpoint: 'neko' },
        'shinobu': { api: 'waifuPics', endpoint: 'shinobu' },
        'megumin': { api: 'waifuPics', endpoint: 'megumin' },
        'bully': { api: 'waifuPics', endpoint: 'bully' },
        'cuddle': { api: 'waifuPics', endpoint: 'cuddle' },
        'cry': { api: 'waifuPics', endpoint: 'cry' },
        'hug': { api: 'waifuPics', endpoint: 'hug' },
        'awoo': { api: 'waifuPics', endpoint: 'awoo' },
        'kiss': { api: 'waifuPics', endpoint: 'kiss' },
        'lick': { api: 'waifuPics', endpoint: 'lick' },
        'pat': { api: 'waifuPics', endpoint: 'pat' },
        'smug': { api: 'waifuPics', endpoint: 'smug' },
        'bonk': { api: 'waifuPics', endpoint: 'bonk' },
        'yeet': { api: 'waifuPics', endpoint: 'yeet' },
        'blush': { api: 'waifuPics', endpoint: 'blush' },
        'smile': { api: 'waifuPics', endpoint: 'smile' },
        'wave': { api: 'waifuPics', endpoint: 'wave' },
        'highfive': { api: 'waifuPics', endpoint: 'highfive' },
        'handhold': { api: 'waifuPics', endpoint: 'handhold' },
        'nom': { api: 'waifuPics', endpoint: 'nom' },
        'bite': { api: 'waifuPics', endpoint: 'bite' },
        'glomp': { api: 'waifuPics', endpoint: 'glomp' },
        'slap': { api: 'waifuPics', endpoint: 'slap' },
        'kill': { api: 'waifuPics', endpoint: 'kill' },
        'kick': { api: 'waifuPics', endpoint: 'kick' },
        'happy': { api: 'waifuPics', endpoint: 'happy' },
        'wink': { api: 'waifuPics', endpoint: 'wink' },
        'poke': { api: 'waifuPics', endpoint: 'poke' },
        'dance': { api: 'waifuPics', endpoint: 'dance' },
        'cringe': { api: 'waifuPics', endpoint: 'cringe' },
        'maid': { api: 'waifuIm', endpoint: 'maid' },
        'marin-kitagawa': { api: 'waifuIm', endpoint: 'marin-kitagawa' },
        'mori-calliope': { api: 'waifuIm', endpoint: 'mori-calliope' },
        'raiden-shogun': { api: 'waifuIm', endpoint: 'raiden-shogun' },
        'selfies': { api: 'waifuIm', endpoint: 'selfies' },
        'uniform': { api: 'waifuIm', endpoint: 'uniform' },
        'kamisato-ayaka': { api: 'waifuIm', endpoint: 'kamisato-ayaka' },
        'husbando': { api: 'nekosBest', endpoint: 'husbando' },
        'kitsune': { api: 'nekosBest', endpoint: 'kitsune' },
        'angry': { api: 'nekosBest', endpoint: 'angry' },
        'baka': { api: 'nekosBest', endpoint: 'baka' },
        'bored': { api: 'nekosBest', endpoint: 'bored' },
        'facepalm': { api: 'nekosBest', endpoint: 'facepalm' },
        'feed': { api: 'nekosBest', endpoint: 'feed' },
        'handshake': { api: 'nekosBest', endpoint: 'handshake' },
        'laugh': { api: 'nekosBest', endpoint: 'laugh' },
        'lurk': { api: 'nekosBest', endpoint: 'lurk' },
        'nod': { api: 'nekosBest', endpoint: 'nod' },
        'nope': { api: 'nekosBest', endpoint: 'nope' },
        'peck': { api: 'nekosBest', endpoint: 'peck' },
        'pout': { api: 'nekosBest', endpoint: 'pout' },
        'punch': { api: 'nekosBest', endpoint: 'punch' },
        'run': { api: 'nekosBest', endpoint: 'run' },
        'shoot': { api: 'nekosBest', endpoint: 'shoot' },
        'shrug': { api: 'nekosBest', endpoint: 'shrug' },
        'sleep': { api: 'nekosBest', endpoint: 'sleep' },
        'stare': { api: 'nekosBest', endpoint: 'stare' },
        'think': { api: 'nekosBest', endpoint: 'think' },
        'thumbsup': { api: 'nekosBest', endpoint: 'thumbsup' },
        'tickle': { api: 'nekosBest', endpoint: 'tickle' },
        'yawn': { api: 'nekosBest', endpoint: 'yawn' },
        'neko-best': { api: 'nekosBest', endpoint: 'neko' },
        'waifu-best': { api: 'nekosBest', endpoint: 'waifu' },
        'cuddle-gif': { api: 'nekosBest', endpoint: 'cuddle' },
        'hug-gif': { api: 'nekosBest', endpoint: 'hug' },
        'cry-gif': { api: 'nekosBest', endpoint: 'cry' },
        'kiss-gif': { api: 'nekosBest', endpoint: 'kiss' },
        'blush-gif': { api: 'nekosBest', endpoint: 'blush' },
        'smile-gif': { api: 'nekosBest', endpoint: 'smile' },
        'wave-gif': { api: 'nekosBest', endpoint: 'wave' },
        'wink-gif': { api: 'nekosBest', endpoint: 'wink' },
        'bite-gif': { api: 'nekosBest', endpoint: 'bite' },
        'poke-gif': { api: 'nekosBest', endpoint: 'poke' },
        'pat-gif': { api: 'nekosBest', endpoint: 'pat' },
        'highfive-gif': { api: 'nekosBest', endpoint: 'highfive' },
        'handhold-gif': { api: 'nekosBest', endpoint: 'handhold' },
        'nom-gif': { api: 'nekosBest', endpoint: 'nom' },
        'slap-gif': { api: 'nekosBest', endpoint: 'slap' },
        'kick-gif': { api: 'nekosBest', endpoint: 'kick' },
        'happy-gif': { api: 'nekosBest', endpoint: 'happy' },
        'dance-gif': { api: 'nekosBest', endpoint: 'dance' },
        'yeet-gif': { api: 'nekosBest', endpoint: 'yeet' },
        'smug-gif': { api: 'nekosBest', endpoint: 'smug' },
        'tickle-gif': { api: 'nekosBest', endpoint: 'tickle' },
        'thumbsup-gif': { api: 'nekosBest', endpoint: 'thumbsup' },
        'pout-gif': { api: 'nekosBest', endpoint: 'pout' },
        'baka-gif': { api: 'nekosBest', endpoint: 'baka' },
        'lurk-gif': { api: 'nekosBest', endpoint: 'lurk' },
        'shoot-gif': { api: 'nekosBest', endpoint: 'shoot' },
        'sleep-gif': { api: 'nekosBest', endpoint: 'sleep' },
        'shrug-gif': { api: 'nekosBest', endpoint: 'shrug' },
        'stare-gif': { api: 'nekosBest', endpoint: 'stare' },
        'think-gif': { api: 'nekosBest', endpoint: 'think' },
        'run-gif': { api: 'nekosBest', endpoint: 'run' },
        'nod-gif': { api: 'nekosBest', endpoint: 'nod' },
        'nope-gif': { api: 'nekosBest', endpoint: 'nope' },
        'angry-gif': { api: 'nekosBest', endpoint: 'angry' },
        'facepalm-gif': { api: 'nekosBest', endpoint: 'facepalm' },
        'feed-gif': { api: 'nekosBest', endpoint: 'feed' },
        'handshake-gif': { api: 'nekosBest', endpoint: 'handshake' },
        'laugh-gif': { api: 'nekosBest', endpoint: 'laugh' },
        'punch-gif': { api: 'nekosBest', endpoint: 'punch' },
        'yawn-gif': { api: 'nekosBest', endpoint: 'yawn' },
        'peck-gif': { api: 'nekosBest', endpoint: 'peck' }
    },
    nsfw: {
        'waifu': { api: 'waifuPics', endpoint: 'waifu' },
        'neko': { api: 'waifuPics', endpoint: 'neko' },
        'trap': { api: 'waifuPics', endpoint: 'trap' },
        'blowjob': { api: 'waifuPics', endpoint: 'blowjob' },
        'oppai': { api: 'waifuIm', endpoint: 'oppai' },
        'ero': { api: 'waifuIm', endpoint: 'ero' },
        'ass': { api: 'waifuIm', endpoint: 'ass' },
        'hentai': { api: 'waifuIm', endpoint: 'hentai' },
        'milf': { api: 'waifuIm', endpoint: 'milf' },
        'oral': { api: 'waifuIm', endpoint: 'oral' },
        'paizuri': { api: 'waifuIm', endpoint: 'paizuri' },
        'ecchi': { api: 'waifuIm', endpoint: 'ecchi' },
        'selfies': { api: 'waifuIm', endpoint: 'selfies' },
        'uniform': { api: 'waifuIm', endpoint: 'uniform' },
        'maid': { api: 'waifuIm', endpoint: 'maid' },
        'marin-kitagawa': { api: 'waifuIm', endpoint: 'marin-kitagawa' },
        'mori-calliope': { api: 'waifuIm', endpoint: 'mori-calliope' },
        'raiden-shogun': { api: 'waifuIm', endpoint: 'raiden-shogun' }
    }
};

const categories = {
    sfw: Object.keys(categoryMapping.sfw),
    nsfw: Object.keys(categoryMapping.nsfw),
    anime: []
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
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3000);
        
        const response = await fetch(url, { 
            method: 'HEAD',
            signal: controller.signal,
            mode: 'cors'
        });
        
        clearTimeout(timeoutId);
        const contentLength = response.headers.get('content-length');
        const contentType = response.headers.get('content-type');
        if (contentLength) {
            return {
                size: parseInt(contentLength),
                mimeType: contentType
            };
        }
    } catch (error) {
        console.log('Could not fetch file size (CORS or timeout), using estimation');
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

let currentApiSource = 'waifu.pics';

async function fetchWithTimeout(url, timeout = 15000) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);
    
    try {
        const response = await fetch(url, { signal: controller.signal });
        clearTimeout(timeoutId);
        return response;
    } catch (error) {
        clearTimeout(timeoutId);
        if (error.name === 'AbortError') {
            throw new Error('Request timeout - API terlalu lama merespon');
        }
        throw error;
    }
}

let currentAnimeTitle = '';

async function fetchAnimeSuggestions(query) {
    if (!query || query.length < 2) {
        return [];
    }
    
    try {
        await new Promise(resolve => setTimeout(resolve, 350));
        
        const searchUrl = `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(query)}&limit=5&order_by=popularity&sort=asc`;
        const response = await fetchWithTimeout(searchUrl);
        
        if (!response.ok) {
            console.error('Jikan API error:', response.status);
            return [];
        }
        
        const data = await response.json();
        return data.data || [];
    } catch (error) {
        console.error('Error fetching anime suggestions:', error);
        return [];
    }
}

function displayAnimeSuggestions(suggestions) {
    const suggestionsContainer = document.getElementById('animeSuggestions');
    
    if (!suggestions || suggestions.length === 0) {
        suggestionsContainer.style.display = 'none';
        return;
    }
    
    suggestionsContainer.innerHTML = '';
    
    suggestions.forEach(anime => {
        const item = document.createElement('div');
        item.className = 'anime-suggestion-item';
        
        const imageUrl = anime.images?.jpg?.small_image_url || anime.images?.jpg?.image_url || '';
        const year = anime.year || anime.aired?.from ? new Date(anime.aired.from).getFullYear() : 'N/A';
        const type = anime.type || 'Unknown';
        
        item.innerHTML = `
            ${imageUrl ? `<img src="${imageUrl}" alt="${anime.title}" onerror="this.style.display='none'">` : ''}
            <div class="anime-suggestion-info">
                <div class="anime-suggestion-title">${anime.title}</div>
                <div class="anime-suggestion-meta">${type} • ${year}</div>
            </div>
        `;
        
        item.addEventListener('click', async function() {
            const animeSearchInput = document.getElementById('animeSearch');
            animeSearchInput.value = anime.title;
            suggestionsContainer.style.display = 'none';
            
            const loader = document.getElementById('loader');
            const imageWrapper = document.getElementById('imageWrapper');
            const metadataSection = document.getElementById('metadataSection');
            const characterListContainer = document.getElementById('characterListContainer');
            
            loader.style.display = 'block';
            loader.innerHTML = '<div class="spinner"></div><p>Mencari karakter dari ' + anime.title + '...</p>';
            imageWrapper.classList.remove('show');
            metadataSection.classList.remove('show');
            characterListContainer.style.display = 'none';
            
            try {
                const result = await searchAnimeByTitle(anime.title);
                loader.style.display = 'none';
                displayCharacterList(result.characters);
            } catch (error) {
                console.error('Error:', error);
                loader.innerHTML = `<p>❌ ${error.message}</p>`;
                setTimeout(() => {
                    loader.style.display = 'none';
                }, 3000);
            }
        });
        
        suggestionsContainer.appendChild(item);
    });
    
    suggestionsContainer.style.display = 'block';
}

async function searchAnimeByTitle(animeTitle) {
    const searchUrl = `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(animeTitle)}&order_by=popularity&sort=asc&limit=1`;
    const searchResponse = await fetchWithTimeout(searchUrl);
    
    if (!searchResponse.ok) {
        throw new Error(`Jikan API error: ${searchResponse.status}`);
    }
    
    const searchData = await searchResponse.json();
    
    if (!searchData.data || searchData.data.length === 0) {
        throw new Error(`Anime "${animeTitle}" tidak ditemukan`);
    }
    
    const anime = searchData.data[0];
    const animeId = anime.mal_id;
    currentAnimeTitle = anime.title;
    
    await new Promise(resolve => setTimeout(resolve, 350));
    
    const charactersUrl = `https://api.jikan.moe/v4/anime/${animeId}/characters`;
    const charactersResponse = await fetchWithTimeout(charactersUrl);
    
    if (!charactersResponse.ok) {
        throw new Error(`Error mendapatkan karakter: ${charactersResponse.status}`);
    }
    
    const charactersData = await charactersResponse.json();
    
    if (!charactersData.data || charactersData.data.length === 0) {
        throw new Error(`Tidak ada karakter ditemukan untuk anime "${anime.title}"`);
    }
    
    currentCharacterResults = charactersData.data.map(item => ({
        name: item.character.name,
        images: item.character.images,
        role: item.role,
        favorites: item.favorites || 0,
        mal_id: item.character.mal_id
    }));
    
    currentCharacterIndex = 0;
    currentApiSource = apiSources.jikan;
    
    return { 
        animeTitle: anime.title,
        characters: currentCharacterResults
    };
}

function displayCharacterList(characters) {
    const characterList = document.getElementById('characterList');
    const characterListContainer = document.getElementById('characterListContainer');
    
    characterList.innerHTML = '';
    
    characters.forEach((character, index) => {
        const item = document.createElement('div');
        item.className = 'character-item';
        item.dataset.index = index;
        
        item.innerHTML = `
            <div class="character-name">${character.name}</div>
            <div class="character-role">${character.role}</div>
        `;
        
        item.addEventListener('click', async function() {
            document.querySelectorAll('.character-item').forEach(i => i.classList.remove('selected'));
            this.classList.add('selected');
            
            currentCharacterIndex = parseInt(this.dataset.index);
            await loadCharacterImage(character);
        });
        
        characterList.appendChild(item);
    });
    
    characterListContainer.style.display = 'block';
}

async function fetchCharacterPictures(malId) {
    try {
        await new Promise(resolve => setTimeout(resolve, 350));
        
        const picturesUrl = `https://api.jikan.moe/v4/characters/${malId}/pictures`;
        const response = await fetchWithTimeout(picturesUrl);
        
        if (!response.ok) {
            throw new Error(`Error mendapatkan gambar: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (!data.data || data.data.length === 0) {
            return [];
        }
        
        return data.data.map(item => item.jpg.image_url || item.webp.image_url).filter(url => url);
    } catch (error) {
        console.error('Error fetching character pictures:', error);
        return [];
    }
}

async function loadCharacterImage(character) {
    const loader = document.getElementById('loader');
    const imageWrapper = document.getElementById('imageWrapper');
    const animeImage = document.getElementById('animeImage');
    const metadataSection = document.getElementById('metadataSection');
    const changeImageBtn = document.getElementById('changeImageBtn');
    
    loader.style.display = 'block';
    loader.innerHTML = '<div class="spinner"></div><p>Memuat gambar karakter...</p>';
    imageWrapper.classList.remove('show');
    metadataSection.classList.remove('show');
    if (changeImageBtn) changeImageBtn.style.display = 'none';
    
    const loadStartTime = Date.now();
    
    currentCharacterImages = await fetchCharacterPictures(character.mal_id);
    
    if (currentCharacterImages.length === 0) {
        currentCharacterImages = [character.images.jpg.image_url || character.images.webp.image_url];
    }
    
    currentCharacterImageIndex = 0;
    
    const imageUrl = currentCharacterImages[currentCharacterImageIndex];
    
    animeImage.onload = () => {
        loader.style.display = 'none';
        imageWrapper.classList.add('show');
        updateMetadata(imageUrl, `${character.name} (${character.role})`, loadStartTime);
        
        if (changeImageBtn && currentCharacterImages.length > 1) {
            changeImageBtn.style.display = 'flex';
        }
    };
    
    animeImage.onerror = () => {
        loader.innerHTML = '<p>❌ Gagal memuat gambar. Coba pilih karakter lain!</p>';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 2000);
    };
    
    animeImage.src = imageUrl;
}

async function fetchAnimeCharacters() {
    const searchInput = document.getElementById('animeSearch');
    const animeTitle = searchInput.value.trim();
    
    if (!animeTitle) {
        throw new Error('Masukkan judul anime terlebih dahulu');
    }
    
    try {
        return await searchAnimeByTitle(animeTitle);
    } catch (error) {
        console.error('Error in fetchAnimeCharacters:', error.message || error);
        throw error;
    }
}

async function fetchImageFromAPI(mode, category) {
    if (mode === 'anime') {
        throw new Error('Mode anime harus menggunakan character list');
    }
    
    const categoryInfo = categoryMapping[mode][category];
    if (!categoryInfo) {
        throw new Error(`Category ${category} tidak ditemukan untuk mode ${mode}`);
    }

    const { api, endpoint } = categoryInfo;
    currentApiSource = apiSources[api];
    
    let url, response, data;
    
    switch(api) {
        case 'waifuPics':
            url = `https://api.waifu.pics/${mode}/${endpoint}`;
            response = await fetchWithTimeout(url);
            if (!response.ok) {
                throw new Error(`Waifu.pics API error: ${response.status}`);
            }
            data = await response.json();
            return { url: data.url, source: apiSources[api] };
            
        case 'waifuIm':
            const isNsfw = mode === 'nsfw' ? 'true' : 'false';
            url = `https://api.waifu.im/search?included_tags=${endpoint}&is_nsfw=${isNsfw}`;
            response = await fetchWithTimeout(url);
            if (!response.ok) {
                throw new Error(`Waifu.im API error: ${response.status}`);
            }
            data = await response.json();
            if (data.images && data.images.length > 0) {
                return { url: data.images[0].url, source: apiSources[api] };
            }
            throw new Error('Tidak ada gambar ditemukan dari Waifu.im');
            
        case 'nekosBest':
            url = `https://nekos.best/api/v2/${endpoint}`;
            response = await fetchWithTimeout(url);
            if (!response.ok) {
                throw new Error(`Nekos.best API error: ${response.status}`);
            }
            data = await response.json();
            if (data.results && data.results.length > 0) {
                return { url: data.results[0].url, source: apiSources[api] };
            }
            throw new Error('Tidak ada gambar ditemukan dari Nekos.best');
            
        default:
            throw new Error(`API ${api} tidak didukung`);
    }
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
    
    document.getElementById('imageSource').textContent = currentApiSource;
    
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
    const categorySelector = document.getElementById('categorySelector');
    const animeSearchContainer = document.getElementById('animeSearchContainer');
    const characterListContainer = document.getElementById('characterListContainer');
    const refreshBtn = document.getElementById('refreshBtn');
    const imageWrapper = document.getElementById('imageWrapper');
    const metadataSection = document.getElementById('metadataSection');
    
    if (currentMode === 'anime') {
        categorySelector.style.display = 'none';
        animeSearchContainer.style.display = 'block';
        characterListContainer.style.display = 'none';
        imageWrapper.classList.remove('show');
        metadataSection.classList.remove('show');
        refreshBtn.style.display = 'none';
        return;
    }
    
    categorySelector.style.display = 'block';
    animeSearchContainer.style.display = 'none';
    characterListContainer.style.display = 'none';
    refreshBtn.style.display = 'flex';
    refreshBtn.querySelector('span:last-child').textContent = 'Gambar Baru';
    
    const dropdown = document.getElementById('categoryDropdown');
    const categoryList = categories[currentMode];
    
    dropdown.innerHTML = '<option value="random">🎲 Random (Acak)</option>';
    
    const sortedCategories = [...categoryList].sort((a, b) => a.localeCompare(b));
    
    const groupedByLetter = {};
    sortedCategories.forEach(cat => {
        const firstLetter = cat.charAt(0).toUpperCase();
        if (!groupedByLetter[firstLetter]) {
            groupedByLetter[firstLetter] = [];
        }
        groupedByLetter[firstLetter].push(cat);
    });
    
    Object.keys(groupedByLetter).sort().forEach(letter => {
        const optgroup = document.createElement('optgroup');
        optgroup.label = `── ${letter} ──`;
        
        groupedByLetter[letter].forEach(cat => {
            const option = document.createElement('option');
            option.value = cat;
            option.textContent = `  ${cat.charAt(0).toUpperCase() + cat.slice(1)}`;
            optgroup.appendChild(option);
        });
        
        dropdown.appendChild(optgroup);
    });
}

async function loadNewImage() {
    const loader = document.getElementById('loader');
    const imageWrapper = document.getElementById('imageWrapper');
    const animeImage = document.getElementById('animeImage');
    const metadataSection = document.getElementById('metadataSection');
    
    loader.style.display = 'block';
    loader.innerHTML = '<div class="spinner"></div><p>Memuat gambar...</p>';
    imageWrapper.classList.remove('show');
    metadataSection.classList.remove('show');
    
    const loadStartTime = Date.now();
    
    const slowLoadTimeout = setTimeout(() => {
        loader.innerHTML = '<div class="spinner"></div><p>⏳ Sedang mencari gambar yang tepat...</p><p style="font-size: 0.85rem; opacity: 0.8; margin-top: 5px;">Mohon tunggu sebentar</p>';
    }, 3000);
    
    const verySlowLoadTimeout = setTimeout(() => {
        loader.innerHTML = '<div class="spinner"></div><p>⏳ API membutuhkan waktu lebih lama...</p><p style="font-size: 0.85rem; opacity: 0.8; margin-top: 5px;">Jika terlalu lama, coba refresh atau ganti kategori</p>';
    }, 8000);
    
    try {
        let categoryToUse = '';
        let result;
        
        if (currentMode === 'anime') {
            if (currentCharacterResults.length === 0) {
                throw new Error('Masukkan judul anime terlebih dahulu untuk melihat karakter');
            }
            
            const character = currentCharacterResults[currentCharacterIndex];
            const imageUrl = character.images.jpg.image_url || character.images.webp.image_url;
            
            result = {
                url: imageUrl,
                source: apiSources.jikan,
                characterName: character.name,
                role: character.role
            };
            categoryToUse = `${character.name} (${character.role})`;
            
            currentCharacterIndex = (currentCharacterIndex + 1) % currentCharacterResults.length;
        } else {
            const dropdown = document.getElementById('categoryDropdown');
            const selectedCategory = dropdown.value;
            
            if (selectedCategory === 'random') {
                const categoryList = categories[currentMode];
                categoryToUse = categoryList[Math.floor(Math.random() * categoryList.length)];
            } else {
                categoryToUse = selectedCategory;
            }
            
            result = await fetchImageFromAPI(currentMode, categoryToUse);
        }
        
        currentCategory = categoryToUse;
        
        clearTimeout(slowLoadTimeout);
        clearTimeout(verySlowLoadTimeout);
        
        animeImage.onload = () => {
            loader.style.display = 'none';
            loader.innerHTML = '<div class="spinner"></div><p>Memuat gambar...</p>';
            imageWrapper.classList.add('show');
            updateMetadata(result.url, categoryToUse, loadStartTime);
        };
        
        animeImage.onerror = () => {
            console.error('Error loading image from URL:', result.url);
            loader.innerHTML = '<p>❌ Gagal memuat gambar. Coba lagi!</p>';
            setTimeout(() => {
                loader.style.display = 'none';
                loader.innerHTML = '<div class="spinner"></div><p>Memuat gambar...</p>';
            }, 2000);
        };
        
        animeImage.src = result.url;
    } catch (error) {
        clearTimeout(slowLoadTimeout);
        clearTimeout(verySlowLoadTimeout);
        
        console.error('Error loading image:', error);
        const errorMessage = error.message.includes('timeout') 
            ? '⏱️ API terlalu lama merespon. Silakan coba lagi!'
            : `❌ ${error.message}`;
        
        loader.innerHTML = `<p>${errorMessage}</p>`;
        setTimeout(() => {
            loader.style.display = 'none';
            loader.innerHTML = '<div class="spinner"></div><p>Memuat gambar...</p>';
        }, 3000);
    }
}

// Mode button handler - NO AUTO LOAD, MANUAL ONLY!
document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        currentMode = this.dataset.mode;
        currentCharacterResults = [];
        currentCharacterIndex = 0;
        updateCategoryDropdown();
        
        const imageWrapper = document.getElementById('imageWrapper');
        const metadataSection = document.getElementById('metadataSection');
        const loader = document.getElementById('loader');
        const changeImageBtn = document.getElementById('changeImageBtn');
        
        // Reset UI - TIDAK AUTO LOAD GAMBAR!
        imageWrapper.classList.remove('show');
        metadataSection.classList.remove('show');
        loader.style.display = 'none';
        if (changeImageBtn) changeImageBtn.style.display = 'none';
        
        // Show instruction message for SFW/NSFW modes
        if (currentMode !== 'anime') {
            loader.style.display = 'block';
            loader.innerHTML = '<p>📸 Pilih kategori dan klik tombol "Gambar Baru" untuk melihat gambar!</p>';
        }
    });
});

// Category dropdown - no auto load, only manual via button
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

const changeImageBtn = document.getElementById('changeImageBtn');
if (changeImageBtn) {
    changeImageBtn.addEventListener('click', function() {
        if (currentCharacterImages.length <= 1) return;
        
        currentCharacterImageIndex = (currentCharacterImageIndex + 1) % currentCharacterImages.length;
        
        const animeImage = document.getElementById('animeImage');
        const loader = document.getElementById('loader');
        const imageWrapper = document.getElementById('imageWrapper');
        const metadataSection = document.getElementById('metadataSection');
        
        loader.style.display = 'block';
        loader.innerHTML = '<div class="spinner"></div><p>Memuat gambar...</p>';
        imageWrapper.classList.remove('show');
        metadataSection.classList.remove('show');
        
        const loadStartTime = Date.now();
        const imageUrl = currentCharacterImages[currentCharacterImageIndex];
        
        animeImage.onload = () => {
            loader.style.display = 'none';
            imageWrapper.classList.add('show');
            
            const selectedCharacter = currentCharacterResults[currentCharacterIndex];
            if (selectedCharacter) {
                updateMetadata(imageUrl, `${selectedCharacter.name} (${selectedCharacter.role})`, loadStartTime);
            }
        };
        
        animeImage.onerror = () => {
            currentCharacterImageIndex = (currentCharacterImageIndex - 1 + currentCharacterImages.length) % currentCharacterImages.length;
            loader.innerHTML = '<p>❌ Gagal memuat gambar. Coba lagi!</p>';
            setTimeout(() => {
                loader.style.display = 'none';
                imageWrapper.classList.add('show');
            }, 2000);
        };
        
        animeImage.src = imageUrl;
    });
}

const searchAnimeBtn = document.getElementById('searchAnimeBtn');
if (searchAnimeBtn) {
    searchAnimeBtn.addEventListener('click', async function() {
        const loader = document.getElementById('loader');
        const imageWrapper = document.getElementById('imageWrapper');
        const metadataSection = document.getElementById('metadataSection');
        const characterListContainer = document.getElementById('characterListContainer');
        
        loader.style.display = 'block';
        loader.innerHTML = '<div class="spinner"></div><p>Mencari anime dan karakter...</p>';
        imageWrapper.classList.remove('show');
        metadataSection.classList.remove('show');
        characterListContainer.style.display = 'none';
        
        try {
            const result = await fetchAnimeCharacters();
            loader.style.display = 'none';
            displayCharacterList(result.characters);
        } catch (error) {
            console.error('Error searching anime:', error);
            loader.innerHTML = `<p>❌ ${error.message}</p>`;
            setTimeout(() => {
                loader.style.display = 'none';
            }, 3000);
        }
    });
}

const animeSearchInput = document.getElementById('animeSearch');
if (animeSearchInput) {
    animeSearchInput.addEventListener('input', async function(e) {
        const query = e.target.value.trim();
        const suggestionsContainer = document.getElementById('animeSuggestions');
        
        if (animeSuggestionTimeout) {
            clearTimeout(animeSuggestionTimeout);
        }
        
        if (query.length < 2) {
            suggestionsContainer.style.display = 'none';
            return;
        }
        
        animeSuggestionTimeout = setTimeout(async () => {
            const suggestions = await fetchAnimeSuggestions(query);
            displayAnimeSuggestions(suggestions);
        }, 500);
    });
    
    animeSearchInput.addEventListener('keypress', async function(e) {
        if (e.key === 'Enter') {
            const suggestionsContainer = document.getElementById('animeSuggestions');
            suggestionsContainer.style.display = 'none';
            
            const loader = document.getElementById('loader');
            const imageWrapper = document.getElementById('imageWrapper');
            const metadataSection = document.getElementById('metadataSection');
            const characterListContainer = document.getElementById('characterListContainer');
            
            loader.style.display = 'block';
            loader.innerHTML = '<div class="spinner"></div><p>Mencari anime dan karakter...</p>';
            imageWrapper.classList.remove('show');
            metadataSection.classList.remove('show');
            characterListContainer.style.display = 'none';
            
            try {
                const result = await fetchAnimeCharacters();
                loader.style.display = 'none';
                displayCharacterList(result.characters);
            } catch (error) {
                console.error('Error searching anime:', error);
                loader.innerHTML = `<p>❌ ${error.message}</p>`;
                setTimeout(() => {
                    loader.style.display = 'none';
                }, 3000);
            }
        }
    });
    
    animeSearchInput.addEventListener('focus', async function() {
        const query = this.value.trim();
        if (query.length >= 2) {
            const suggestions = await fetchAnimeSuggestions(query);
            displayAnimeSuggestions(suggestions);
        }
    });
}

document.addEventListener('click', function(e) {
    const suggestionsContainer = document.getElementById('animeSuggestions');
    const animeSearch = document.getElementById('animeSearch');
    const animeSearchContainer = document.getElementById('animeSearchContainer');
    
    if (suggestionsContainer && animeSearchContainer && !animeSearchContainer.contains(e.target)) {
        suggestionsContainer.style.display = 'none';
    }
});

const characterFilterInput = document.getElementById('characterFilter');
if (characterFilterInput) {
    characterFilterInput.addEventListener('input', function() {
        const filterValue = this.value.toLowerCase();
        const characterItems = document.querySelectorAll('.character-item');
        
        characterItems.forEach(item => {
            const characterName = item.querySelector('.character-name').textContent.toLowerCase();
            if (characterName.includes(filterValue)) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
    });
}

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
// AUTO-LOAD DISABLED - User must manually click "Gambar Baru" button to load images

const menuButton = document.getElementById('menuButton');
const menuDropdown = document.getElementById('menuDropdown');
const serverInfoBtn = document.getElementById('serverInfoBtn');
const aboutBtn = document.getElementById('aboutBtn');
const aboutPage = document.getElementById('aboutPage');
const backButton = document.getElementById('backButton');
const serverInfoModal = document.getElementById('serverInfoModal');
const modalOverlay = document.getElementById('modalOverlay');
const closeModalBtn = document.getElementById('closeModalBtn');
const mainContainer = document.getElementById('mainContainer');

menuButton.addEventListener('click', (e) => {
    e.stopPropagation();
    menuDropdown.classList.toggle('show');
});

menuDropdown.addEventListener('click', (e) => {
    e.stopPropagation();
});

document.addEventListener('click', (e) => {
    if (!menuButton.contains(e.target) && !menuDropdown.contains(e.target)) {
        menuDropdown.classList.remove('show');
    }
});

serverInfoBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    menuDropdown.classList.remove('show');
    serverInfoModal.classList.add('show');
    modalOverlay.classList.add('show');
});

aboutBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    menuDropdown.classList.remove('show');
    aboutPage.classList.add('show');
    mainContainer.style.display = 'none';
});

backButton.addEventListener('click', () => {
    aboutPage.classList.remove('show');
    mainContainer.style.display = 'flex';
});

closeModalBtn.addEventListener('click', () => {
    serverInfoModal.classList.remove('show');
    modalOverlay.classList.remove('show');
});

modalOverlay.addEventListener('click', () => {
    serverInfoModal.classList.remove('show');
    modalOverlay.classList.remove('show');
});
