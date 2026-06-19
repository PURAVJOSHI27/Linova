const https = require('https');

const urls = [
  'https://linova-tawny.vercel.app/',
  'https://linova-joshipurab85-7425s-projects.vercel.app/',
  'https://linova-ixg4ly2o8-joshipurab85-7425s-projects.vercel.app/'
];

function checkUrl(url) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      console.log(`URL: ${url}`);
      console.log(`Status Code: ${res.statusCode}`);
      console.log(`Headers:`, {
        'content-type': res.headers['content-type'],
        'x-vercel-id': res.headers['x-vercel-id'],
        'x-vercel-cache': res.headers['x-vercel-cache']
      });
      console.log('------------------------------------');
      resolve();
    }).on('error', (err) => {
      console.log(`URL: ${url}`);
      console.log(`Error: ${err.message}`);
      console.log('------------------------------------');
      resolve();
    });
  });
}

async function run() {
  for (const url of urls) {
    await checkUrl(url);
  }
}

run();
