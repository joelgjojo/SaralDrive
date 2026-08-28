import { NextResponse } from 'next/server';

const fallback = 'This step is a simple guide to help you understand what to do next. It is not an official government decision.';

export async function POST(request: Request) {
  const { context } = await request.json().catch(() => ({ context: '' }));
  const key = process.env.OPENAI_API_KEY;
  if (!key) return NextResponse.json({ explanation: fallback, source: 'fallback' });

  const response = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify({ model: process.env.OPENAI_MODEL || 'gpt-4.1-mini', input: `Explain this SaralDrive learner licence step in one short, plain-language sentence. Context: ${context}` }),
  });
  if (!response.ok) return NextResponse.json({ explanation: fallback, source: 'fallback' });
  const data = await response.json();
  return NextResponse.json({ explanation: data.output_text || fallback, source: 'openai' });
}
