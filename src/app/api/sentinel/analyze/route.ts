import { NextRequest, NextResponse } from 'next/server';
import { analyzeMessage } from '@/lib/sentinel/analyzer';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { input, messageType, senderType } = body;

    if (!input || typeof input !== 'string' || input.trim().length === 0) {
      return NextResponse.json({ error: 'Please provide a message to analyze.' }, { status: 400 });
    }

    const result = analyzeMessage(input.trim(), messageType, senderType);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: 'Analysis failed. Please try again.' }, { status: 500 });
  }
}
