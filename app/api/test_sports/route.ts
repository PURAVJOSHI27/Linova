import { NextResponse } from 'next/server';

export async function GET() {
  const apiKey = process.env.FLASHSCORE_API_KEY;
  const results: Record<string, string> = {};
  
  for (let i = 1; i <= 30; i++) {
    try {
      const response = await fetch(`https://global.flashscore.ninja/26/x/feed/f_${i}_-1_3_en_1`, {
        headers: { 'x-fsign': apiKey || '' }
      });
      const text = await response.text();
      
      // Look for the first ZA segment (League name)
      const match = text.match(/~ZA÷([^¬]+)/);
      if (match) {
        results[i] = match[1];
      } else {
        results[i] = "No Data / Unknown";
      }
    } catch (e) {
      results[i] = "Error";
    }
  }
  
  const fs = require('fs');
  fs.writeFileSync('c:\\linova\\linova\\sports_ids.txt', JSON.stringify(results, null, 2));
  
  return NextResponse.json(results);
}
