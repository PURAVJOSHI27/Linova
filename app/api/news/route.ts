import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const apiKey = process.env.FLASHSCORE_API_KEY || 'SW9D1eZo';
  const { searchParams } = new URL(request.url);
  const participantId = searchParams.get('id') || 'hA1Zm19f';

  try {
    const res = await fetch(`https://www.flashscore.com/x/feed/pnf_${participantId}`, {
      headers: {
        'x-fsign': apiKey,
        'User-Agent': 'Mozilla/5.0',
        'Referer': 'https://www.flashscore.com/'
      }
    });

    if (!res.ok) throw new Error('News fetch failed');

    const text = await res.text();
    // Split by row markers (TS÷RW)
    const rows = text.split('TS÷RW').slice(1);
    const news = [];

    for (const row of rows) {
      // Split by property markers (TS÷CO)
      const properties = row.split('TS÷CO').slice(1);
      const article: any = {};
      
      for (const prop of properties) {
        const fields: Record<string, string> = {};
        prop.split('¬').forEach(f => {
          const [k, v] = f.split('÷');
          if (k && v) fields[k] = v;
        });

        // PT is property type, PV is property value
        if (fields.PT === 'TL') article.title = fields.PV;
        if (fields.PT === 'LI') article.link = fields.PV;
        if (fields.PT === 'IU') article.image = fields.PV;
        if (fields.PT === 'PU') article.time = fields.PV;
        if (fields.PT === 'NA') article.source = fields.PV;
      }

      if (article.title) {
        news.push({
          title: article.title,
          image: article.image || null,
          source: article.source || 'Flashscore',
          time: article.time ? new Date(parseInt(article.time) * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Recently',
          link: article.link || '#'
        });
      }
    }

    return NextResponse.json({ news: news.slice(0, 5) });
  } catch (error) {
    console.error('News Error:', error);
    return NextResponse.json({ news: [] });
  }
}
