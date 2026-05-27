import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET(request: Request) {
  const apiKey = process.env.FLASHSCORE_API_KEY || 'SW9D1eZo';
  
  const { searchParams } = new URL(request.url);
  const sportId = searchParams.get('sport') || '1'; 
  
  // Doc recommended: f_{SPORT_ID}_{DAY_OFFSET}_{TIMEZONE}_{LOCALE}_{PROJECT_TYPE}
  const endpoint = `f_${sportId}_0_0_en-gb_1`;

  try {
    const response = await fetch(`https://www.flashscore.com/x/feed/${endpoint}`, {
      headers: {
        'x-fsign': apiKey,
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer': 'https://www.flashscore.com/'
      }
    });

    if (!response.ok) {
      throw new Error(`Flashscore API responded with status: ${response.status}`);
    }

    const text = await response.text();
    
    const matches: any[] = [];
    const blocks = text.split('~');
    
    let currentLeague = 'Unknown League';
    
    for (const block of blocks) {
      const fields = block.split('¬');
      const item: Record<string, string> = {};
      
      for (const field of fields) {
        const parts = field.split('÷');
        const key = parts[0];
        const value = parts.slice(1).join('÷');
        if (key && value !== undefined) {
          item[key] = value;
        }
      }
      
      if (item.ZA) {
        currentLeague = item.ZA;
      }
      
      if (item.AA) {
        // Status: AB=1(Scheduled), 2(Live), 3(Finished)
        let statusText = 'LIVE';
        if (item.AB === '3') statusText = 'Finished';
        else if (item.AB === '1') statusText = 'Scheduled';
        else if (item.AB === '4') statusText = 'Postponed';
        
        matches.push({
          id: item.AA,
          league: currentLeague,
          team1: item.AE || 'Unknown',
          team2: item.AF || 'Unknown',
          score1: item.AG || '0',
          score2: item.AH || '0',
          status: statusText,
          statusCode: parseInt(item.AB || '0', 10),
          time: item.AD ? new Date(parseInt(item.AD) * 1000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : '',
          logo1: item.OA ? `https://static.flashscore.com/res/image/data/${item.OA}` : null,
          logo2: item.OB ? `https://static.flashscore.com/res/image/data/${item.OB}` : null,
          // Cricket specific fields
          overs: item.DO || null,
          wickets: item.DK || null,
          runRate: item.RU || null,
          statusNote: item.LS || null
        });
      }
    }
    
    matches.sort((a, b) => {
      const getPriority = (m: any) => {
        if (m.status === 'LIVE') return 1;
        if (m.status === 'Scheduled') return 2;
        return 3;
      };
      return getPriority(a) - getPriority(b);
    });

    return NextResponse.json({ matches });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
