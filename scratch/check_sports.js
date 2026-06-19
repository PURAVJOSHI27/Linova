
const fetch = require('node-fetch');

async function testSport(id) {
  const apiKey = 'SW9D1eZo';
  const url = `https://global.flashscore.ninja/26/x/feed/f_${id}_-1_3_en_1`;
  console.log(`Testing Sport ID ${id}: ${url}`);
  try {
    const res = await fetch(url, { headers: { 'x-fsign': apiKey } });
    const text = await res.text();
    const leagueMatch = text.match(/~ZA÷([^¬]+)/);
    console.log(`ID ${id} result: ${leagueMatch ? leagueMatch[1] : 'No matches found'}`);
    return text;
  } catch (e) {
    console.error(`Error for ID ${id}:`, e);
  }
}

async function run() {
  await testSport(1); // Football
  await testSport(10); // Cricket?
  await testSport(25); // Cricket alternative?
  await testSport(11); // Kabaddi?
}

run();
