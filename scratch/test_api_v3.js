
const CONFIG = {
  baseUrl: 'https://www.flashscore.com/x/feed/',
  headers: {
    'x-fsign': 'SW9D1eZo',
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Referer': 'https://www.flashscore.com/'
  }
};

const testEndpoints = async (matchId, sportId) => {
  const endpoints = [
    `dc_${sportId}_${matchId}`,      // Match Detail
    `df_sui_${sportId}_${matchId}`,  // Incidents
    `df_st_${sportId}_${matchId}`,   // Stats
    `df_li_${sportId}_${matchId}`,   // Lineups
    `df_sur_${sportId}_${matchId}`   // Summary Results
  ];

  for (const endpoint of endpoints) {
    console.log(`\n--- Testing: ${endpoint} ---`);
    try {
      const response = await fetch(CONFIG.baseUrl + endpoint, { headers: CONFIG.headers });
      console.log(`Status: ${response.status}`);
      const data = await response.text();
      console.log(`Data (first 200 chars): ${data.substring(0, 200)}`);
    } catch (error) {
      console.error(`Error: ${error.message}`);
    }
  }
};

// Test with a Cricket match ID from the docs
testEndpoints('nXRt3yrf', '13');
