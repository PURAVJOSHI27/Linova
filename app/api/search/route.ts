import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q');
  const sportId = searchParams.get('sport') || '1';

  if (!q) return NextResponse.json({ results: [] });

  try {
    const res = await fetch(`https://s.flashscore.com/search/?q=${encodeURIComponent(q)}&l=1&s=${sportId}&f=1;1&pid=1&sid=1`, {
      headers: {
        'User-Agent': 'Mozilla/5.0',
        'Referer': 'https://www.flashscore.com/'
      }
    });

    if (!res.ok) throw new Error('Search failed');

    const text = await res.text();
    // Search returns JSONP: cjs.search.jsonpCallback({...})
    const jsonStr = text.substring(text.indexOf('(') + 1, text.lastIndexOf(')'));
    const data = JSON.parse(jsonStr);

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
