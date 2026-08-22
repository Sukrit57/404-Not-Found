import { NextRequest, NextResponse } from 'next/server';
import { analyzePayment } from '@/lib/sentinel/payment-guard';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = analyzePayment(body);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: 'Payment analysis failed.' }, { status: 500 });
  }
}
