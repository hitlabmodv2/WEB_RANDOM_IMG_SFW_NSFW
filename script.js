/* ============================================================
   Waifu Gallery — script.js
   API: https://api.waifu.im/search  (public, no key needed)
   ============================================================ */

const API = '/api';

/* ---- State ---- */
const state = {
  nsfw: false,
  includedTags: [],
  orientation: '',
  formats: '',
  images: [],
  page: 1,
  loading: false,
  allTags: { sfw: [], nsfw: [] }
};

/* ---- DOM refs ---- */
const gallery        = document.getElementById('gallery');
const spinner        = document.getElementById('spinner');
const errorBox       = document.getElementById('error-box');
const statusText     = document.getElementById('status-text');
const loadMoreWrap   = document.getElementById('load-more-wrap');
const btnLoadMore    = document.getElementById('btn-load-more');
const btnShuffle     = document.getElementById('btn-shuffle');
const btnMode        = document.getElementById('btn-mode');
const modeLabel      = document.getElementById('mode-label');
const btnApply       = document.getElementById('btn-apply');
const btnReset       = document.getElementById('btn-reset');
const btnRetry       = document.getElementById('btn-retry');
const activeFilters  = document.getElementById('active-filters');
const sidebar        = document.getElementById('sidebar');
const overlay        = document.getElementById('overlay');
const btnHamburger   = document.getElementById('btn-hamburger');
const btnCloseSidebar= document.getElementById('btn-close-sidebar');
const sfwSection     = document.getElementById('tags-sfw-section');
const nsfwSection    = document.getElementById('tags-nsfw-section');
const tagsSfwEl      = document.getElementById('tags-sfw');
const tagsNsfwEl     = document.getElementById('tags-nsfw');
const orientGroup    = document.getElementById('orientation-group');
const formatGroup    = document.getElementById('format-group');

/* ---- Lightbox refs ---- */
const lightbox   = document.getElementById('lightbox');
const lbImg      = document.getElementById('lb-img');
const lbTags     = document.getElementById('lb-tags');
const lbSource   = document.getElementById('lb-source');
const lbDownload = document.getElementById('lb-download');
const lbClose    = document.getElementById('lb-close');
const lbBackdrop = document.getElementById('lb-backdrop');

/* ============================================================
   API HELPERS
   ============================================================ */
async function fetchTags() {
  try {
    const res = await fetch(`${API}/tags?full=true`);
    const data = await res.json();
    state.allTags.sfw  = (data.versatile || []).concat(data.sfw  || []);
    state.allTags.nsfw = data.nsfw || [];
    renderTagPills(tagsSfwEl,  state.allTags.sfw);
    renderTagPills(tagsNsfwEl, state.allTags.nsfw);
  } catch {
    /* silent — tags not critical */
  }
}

async function fetchImages(reset = true) {
  if (state.loading) return;
  state.loading = true;

  if (reset) {
    state.images = [];
    state.page = 1;
    gallery.innerHTML = '';
  }

  showSpinner(true);
  hideError();

  try {
    const params = new URLSearchParams();
    params.set('is_nsfw', state.nsfw ? 'true' : 'false');
    params.set('many', 'true');
    params.set('limit', '32');

    if (state.includedTags.length) {
      state.includedTags.forEach(t => params.append('included_tags', t));
    }
    if (state.orientation) params.set('orientation', state.orientation);
    if (state.formats) {
      state.formats.split(',').forEach(f => params.append('included_filetypes', f.trim()));
    }

    const url = `${API}/search?${params.toString()}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const imgs = data.images || [];

    imgs.forEach(img => {
      if (!state.images.find(i => i.image_id === img.image_id)) {
        state.images.push(img);
        appendCard(img);
      }
    });

    statusText.textContent = `${state.images.length} gambar dimuat`;
    loadMoreWrap.classList.toggle('hidden', imgs.length < 32);

  } catch (err) {
    console.error(err);
    showError();
    statusText.textContent = 'Gagal memuat gambar';
  } finally {
    showSpinner(false);
    state.loading = false;
    renderActiveFilters();
  }
}

/* ============================================================
   RENDER HELPERS
   ============================================================ */
function appendCard(img) {
  const item = document.createElement('div');
  item.className = 'gallery-item';

  const picture = document.createElement('img');
  picture.src = img.url;
  picture.alt = img.tags?.map(t => t.name).join(', ') || 'waifu';
  picture.loading = 'lazy';
  picture.decoding = 'async';

  const info = document.createElement('div');
  info.className = 'overlay-info';

  const tagsDiv = document.createElement('div');
  tagsDiv.className = 'overlay-tags';
  (img.tags || []).slice(0, 4).forEach(t => {
    const s = document.createElement('span');
    s.className = 'overlay-tag';
    s.textContent = t.name;
    tagsDiv.appendChild(s);
  });
  info.appendChild(tagsDiv);

  item.appendChild(picture);
  item.appendChild(info);

  item.addEventListener('click', () => openLightbox(img));
  gallery.appendChild(item);
}

function renderTagPills(container, tags) {
  container.innerHTML = '';
  tags.forEach(t => {
    const btn = document.createElement('button');
    btn.className = 'pill';
    btn.dataset.tag = t.name;
    btn.textContent = t.name;
    if (t.image_count) {
      const cnt = document.createElement('span');
      cnt.className = 'tag-count';
      cnt.textContent = ` (${t.image_count.toLocaleString()})`;
      btn.appendChild(cnt);
    }
    btn.addEventListener('click', () => toggleTag(btn, t.name));
    container.appendChild(btn);
  });
}

function toggleTag(btn, name) {
  const idx = state.includedTags.indexOf(name);
  if (idx >= 0) {
    state.includedTags.splice(idx, 1);
    btn.classList.remove('active');
  } else {
    state.includedTags.push(name);
    btn.classList.add('active');
  }
}

function renderActiveFilters() {
  activeFilters.innerHTML = '';
  state.includedTags.forEach(tag => {
    const chip = document.createElement('div');
    chip.className = 'chip';
    chip.innerHTML = `${tag} <button data-tag="${tag}" title="Hapus">✕</button>`;
    chip.querySelector('button').addEventListener('click', () => {
      state.includedTags = state.includedTags.filter(t => t !== tag);
      /* uncheck pill */
      document.querySelectorAll(`.pill[data-tag="${tag}"]`).forEach(p => p.classList.remove('active'));
      fetchImages(true);
    });
    activeFilters.appendChild(chip);
  });

  if (state.orientation) {
    const chip = document.createElement('div');
    chip.className = 'chip';
    chip.textContent = state.orientation;
    activeFilters.appendChild(chip);
  }
  if (state.formats) {
    const chip = document.createElement('div');
    chip.className = 'chip';
    chip.textContent = state.formats === 'gif' ? 'GIF' : 'Gambar';
    activeFilters.appendChild(chip);
  }
}

/* ============================================================
   LIGHTBOX
   ============================================================ */
function openLightbox(img) {
  lbImg.src = img.url;
  lbTags.innerHTML = (img.tags || []).map(t =>
    `<span class="lb-tag">${t.name}</span>`
  ).join('');
  lbSource.href   = img.source || img.url;
  lbDownload.href = img.url;
  lightbox.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.add('hidden');
  lbImg.src = '';
  document.body.style.overflow = '';
}

lbClose.addEventListener('click', closeLightbox);
lbBackdrop.addEventListener('click', closeLightbox);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
});

/* ============================================================
   PILL GROUP SINGLE-SELECT HELPER
   ============================================================ */
function initPillGroup(groupEl, onSelect) {
  groupEl.querySelectorAll('.pill').forEach(btn => {
    btn.addEventListener('click', () => {
      groupEl.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      onSelect(btn.dataset.val);
    });
  });
}

/* ============================================================
   UI EVENTS
   ============================================================ */

/* Mode toggle */
btnMode.addEventListener('click', () => {
  state.nsfw = !state.nsfw;
  modeLabel.textContent = state.nsfw ? 'NSFW 🔞' : 'SFW';
  btnMode.classList.toggle('nsfw', state.nsfw);
  sfwSection.classList.toggle('hidden', state.nsfw);
  nsfwSection.classList.toggle('hidden', !state.nsfw);
  state.includedTags = [];
  document.querySelectorAll('.pill[data-tag]').forEach(p => p.classList.remove('active'));
  fetchImages(true);
});

/* Apply & Reset */
btnApply.addEventListener('click', () => {
  closeSidebar();
  fetchImages(true);
});

btnReset.addEventListener('click', () => {
  state.includedTags = [];
  state.orientation  = '';
  state.formats      = '';
  document.querySelectorAll('.pill[data-tag]').forEach(p => p.classList.remove('active'));
  orientGroup.querySelectorAll('.pill').forEach((p, i) => p.classList.toggle('active', i === 0));
  formatGroup.querySelectorAll('.pill').forEach((p, i) => p.classList.toggle('active', i === 0));
  fetchImages(true);
});

/* Load more */
btnLoadMore.addEventListener('click', () => fetchImages(false));

/* Shuffle */
btnShuffle.addEventListener('click', () => fetchImages(true));

/* Retry */
btnRetry.addEventListener('click', () => fetchImages(true));

/* Sidebar mobile */
function openSidebar()  { sidebar.classList.add('open'); overlay.classList.add('open'); }
function closeSidebar() { sidebar.classList.remove('open'); overlay.classList.remove('open'); }
btnHamburger.addEventListener('click', openSidebar);
btnCloseSidebar.addEventListener('click', closeSidebar);
overlay.addEventListener('click', closeSidebar);

/* Orientation / Format pills */
initPillGroup(orientGroup, val => { state.orientation = val; });
initPillGroup(formatGroup, val => { state.formats = val; });

/* ============================================================
   UI STATE
   ============================================================ */
function showSpinner(on) { spinner.classList.toggle('hidden', !on); }
function hideError()     { errorBox.classList.add('hidden'); }
function showError()     { errorBox.classList.remove('hidden'); }

/* ============================================================
   INIT
   ============================================================ */
fetchTags();
fetchImages(true);
