const express = require('express');
const path    = require('path');

const app  = express();
const PORT = process.env.PORT || 5000;
const WAIFU_API = 'https://api.waifu.im';

/* ---- Serve static files ---- */
app.use(express.static(path.join(__dirname)));

/* ---- Proxy: /api/* → api.waifu.im/* ---- */
app.get('/api/*path', async (req, res) => {
  const endpoint = '/' + req.params.path;                // e.g. /search, /tags
  const query    = new URLSearchParams(req.query).toString();
  const url      = `${WAIFU_API}${endpoint}${query ? '?' + query : ''}`;

  try {
    const upstream = await fetch(url, {
      headers: {
        'User-Agent': 'WaifuGallery/1.0 (replit; proxy)',
        'Accept':     'application/json'
      }
    });

    const contentType = upstream.headers.get('content-type') || 'application/json';
    const body        = await upstream.text();

    res.status(upstream.status)
       .set('Content-Type', contentType)
       .send(body);
  } catch (err) {
    console.error('Proxy error:', err.message);
    res.status(502).json({ error: 'upstream_error', message: err.message });
  }
});

app.listen(PORT, '0.0.0.0', () =>
  console.log(`🌸 Waifu Gallery running → http://0.0.0.0:${PORT}`)
);
