import { fetch as wreqFetch, createSession } from 'wreq-js';

console.log('Testing wreq-js with waifu.im...');

// Test 1: direct fetch with chrome profile
try {
  const r = await wreqFetch('https://api.waifu.im/search?is_nsfw=false&many=true&limit=3', {
    browser: 'chrome_133',
    os: 'windows',
    headers: {
      'Accept': 'application/json',
      'Referer': 'https://waifu.im/',
    }
  });
  console.log('STATUS:', r.status);
  const text = await r.text();
  console.log('BODY:', text.slice(0, 400));
} catch(e) {
  console.error('ERR:', e.message);
}
