import { NextRequest, NextResponse } from 'next/server';
import { analyzeURLAsResult } from '@/lib/sentinel/url-analyzer';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { url } = body;

    if (!url || typeof url !== 'string' || url.trim().length === 0) {
      return NextResponse.json({ error: 'Please provide a URL to analyze.' }, { status: 400 });
    }

    const result = analyzeURLAsResult(url.trim());
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: 'URL analysis failed.' }, { status: 500 });
  }
}
