import { NextRequest, NextResponse } from 'next/server';
import { generateAdVariations } from '../../lib/openai';

export async function POST(request: NextRequest) {
  try {
    const { imageUrl, prompt } = await request.json();

    if (!imageUrl) {
      return NextResponse.json(
        { error: 'Image URL is required' },
        { status: 400 }
      );
    }

    const variations = await generateAdVariations(imageUrl, prompt);

    return NextResponse.json({ variations });
  } catch (error) {
    console.error('Error generating ads:', error);
    return NextResponse.json(
      { error: 'Failed to generate ad variations' },
      { status: 500 }
    );
  }
}
