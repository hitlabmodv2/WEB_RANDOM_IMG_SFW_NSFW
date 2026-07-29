import { createSession } from 'wreq-js';

// Try session: visit homepage first to get CF cookies, then hit API
const session = await createSession({ browser: 'chrome_133', os: 'windows' });

try {
  // Step 1: visit main site to get CF clearance cookie
  console.log('Step 1: visiting waifu.im main...');
  const home = await session.fetch('https://waifu.im/', {
    headers: { 'Accept': 'text/html,application/xhtml+xml' }
  });
  console.log('home status:', home.status);

  // Step 2: hit API endpoint
  console.log('Step 2: hitting api...');
  const api = await session.fetch('https://api.waifu.im/search?is_nsfw=false&many=true&limit=3', {
    headers: {
      'Accept': 'application/json',
      'Referer': 'https://waifu.im/',
      'Origin': 'https://waifu.im',
    }
  });
  console.log('api status:', api.status);
  const text = await api.text();
  console.log('body:', text.slice(0, 500));
} catch(e) {
  console.error('ERR:', e.message);
} finally {
  await session.close();
}
