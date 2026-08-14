import { NextRequest, NextResponse } from 'next/server';
import { AiServiceProvider } from '@/lib/ai/provider';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { userPrompt, topicId, subjectId, mode } = body;

    if (!userPrompt || typeof userPrompt !== 'string') {
      return NextResponse.json({ error: 'Valid userPrompt is required' }, { status: 400 });
    }

    const result = await AiServiceProvider.generateResponse({
      userPrompt,
      topicId,
      subjectId,
      mode,
    });

    return NextResponse.json(result);
  } catch (error: any) {
    console.error('API AI Route error:', error);
    return NextResponse.json(
      { text: 'AI Tutor is temporarily unavailable. Please try again later.', status: 'unavailable' },
      { status: 500 }
    );
  }
}
