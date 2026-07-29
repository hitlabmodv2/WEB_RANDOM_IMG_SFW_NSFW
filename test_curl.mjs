import { CurlImpersonate } from 'node-curl-impersonate';
const curl = new CurlImpersonate('https://api.waifu.im/search?is_nsfw=false&many=true&limit=3', {
  method: 'GET',
  impersonate: 'chrome-116',
  additionalHeaders: { 'Accept': 'application/json' },
  followRedirects: true,
  verbose: false
});
const r = await curl.makeRequest();
console.log('STATUS:', r.statusCode);
console.log('BODY:', r.response?.toString().slice(0,600));
