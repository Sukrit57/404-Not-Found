import { NextRequest, NextResponse } from 'next/server';
import { getCopilotResponse } from '@/lib/sentinel/copilot';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message } = body;

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Please provide a message.' }, { status: 400 });
    }

    const response = getCopilotResponse(message);
    return NextResponse.json({ response });
  } catch {
    return NextResponse.json({ error: 'Copilot is temporarily unavailable.' }, { status: 500 });
  }
}
