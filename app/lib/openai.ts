import OpenAI from 'openai';

// Initialize OpenAI client with fallback for build time
const getOpenAIClient = () => {
  const apiKey = process.env.NEXT_PUBLIC_OPENROUTER_API_KEY || process.env.OPENAI_API_KEY || 'dummy-key-for-build';
  
  return new OpenAI({
    apiKey,
    baseURL: "https://openrouter.ai/api/v1",
    dangerouslyAllowBrowser: true,
  });
};

const openai = getOpenAIClient();

export interface AdVariation {
  imageUrl: string;
  caption: string;
  style: string;
}

export async function generateAdVariations(
  productImageUrl: string,
  prompt: string = "Create engaging social media ads"
): Promise<AdVariation[]> {
  try {
    // Check if we have a valid API key at runtime
    const apiKey = process.env.NEXT_PUBLIC_OPENROUTER_API_KEY || process.env.OPENAI_API_KEY;
    if (!apiKey || apiKey === 'dummy-key-for-build') {
      console.warn('OpenAI API key not configured, returning mock data');
      return generateMockVariations();
    }
    // Generate captions using GPT
    const captionResponse = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are an expert copywriter specializing in social media ads. Create compelling, engaging captions for product advertisements.',
        },
        {
          role: 'user',
          content: `Create 5 different engaging social media ad captions for this product. Make them diverse in style - some emotional, some factual, some humorous. Each caption should be 1-2 sentences and include relevant emojis. Base the captions on this prompt: "${prompt}"`,
        },
      ],
    });

    const captions = captionResponse.choices[0].message.content
      ?.split('\n')
      .filter(line => line.trim())
      .slice(0, 5) || [];

    // Generate image variations using DALL-E
    const imagePrompts = [
      `${prompt} - minimalist modern style`,
      `${prompt} - vibrant colorful style`,
      `${prompt} - professional corporate style`,
      `${prompt} - playful fun style`,
      `${prompt} - elegant luxury style`,
    ];

    const imageGenerationPromises = imagePrompts.slice(0, 3).map(async (imagePrompt) => {
      try {
        const imageResponse = await openai.images.generate({
          model: 'dall-e-3',
          prompt: `Create a social media advertisement image: ${imagePrompt}. High quality, engaging, suitable for social media posting.`,
          n: 1,
          size: '1024x1024',
          quality: 'standard',
        });
        return imageResponse.data?.[0]?.url || '';
      } catch (error) {
        console.error('Image generation error:', error);
        return `https://via.placeholder.com/400x400/9966ff/ffffff?text=Ad+${Math.floor(Math.random() * 100)}`;
      }
    });

    const generatedImages = await Promise.all(imageGenerationPromises);

    // Combine generated content with fallback data
    const variations: AdVariation[] = [];
    
    for (let i = 0; i < 5; i++) {
      variations.push({
        imageUrl: generatedImages[i] || `https://via.placeholder.com/400x400/9966ff/ffffff?text=Ad+${i + 1}`,
        caption: captions[i] || `🚀 Discover something amazing! Transform your experience with this incredible product. #innovation #growth`,
        style: ['Minimalist', 'Vibrant', 'Professional', 'Playful', 'Elegant'][i],
      });
    }

    return variations;
  } catch (error) {
    console.error('Error generating ad variations:', error);
    
    // Return fallback variations
    return [
      {
        imageUrl: 'https://via.placeholder.com/400x400/9966ff/ffffff?text=Ad+1',
        caption: '🚀 Transform your business with AI-powered growth hacking! #innovation #growth',
        style: 'Minimalist',
      },
      {
        imageUrl: 'https://via.placeholder.com/400x400/ff6b9d/ffffff?text=Ad+2',
        caption: '✨ Unlock unlimited potential with smart automation! Ready to scale? #automation #success',
        style: 'Vibrant',
      },
      {
        imageUrl: 'https://via.placeholder.com/400x400/4ecdc4/ffffff?text=Ad+3',
        caption: '📈 Professional-grade tools for serious entrepreneurs. Elevate your game! #professional #tools',
        style: 'Professional',
      },
      {
        imageUrl: 'https://via.placeholder.com/400x400/ffe66d/ffffff?text=Ad+4',
        caption: '🎯 Fun meets function! Making growth hacking accessible for everyone! #fun #accessible',
        style: 'Playful',
      },
      {
        imageUrl: 'https://via.placeholder.com/400x400/a8e6cf/ffffff?text=Ad+5',
        caption: '💎 Premium solutions for discerning professionals. Excellence delivered. #premium #luxury',
        style: 'Elegant',
      },
    ];
  }
}

// Mock data generator for when API key is not available
function generateMockVariations(): AdVariation[] {
  return [
    {
      imageUrl: 'https://via.placeholder.com/400x400/9966ff/ffffff?text=Ad+1',
      caption: '🚀 Transform your business with AI-powered growth hacking! #innovation #growth',
      style: 'Minimalist',
    },
    {
      imageUrl: 'https://via.placeholder.com/400x400/ff6b9d/ffffff?text=Ad+2',
      caption: '✨ Unlock unlimited potential with smart automation! Ready to scale? #automation #success',
      style: 'Vibrant',
    },
    {
      imageUrl: 'https://via.placeholder.com/400x400/4ecdc4/ffffff?text=Ad+3',
      caption: '📈 Professional-grade tools for serious entrepreneurs. Elevate your game! #professional #tools',
      style: 'Professional',
    },
    {
      imageUrl: 'https://via.placeholder.com/400x400/ffe66d/ffffff?text=Ad+4',
      caption: '🎯 Fun meets function! Making growth hacking accessible for everyone! #fun #accessible',
      style: 'Playful',
    },
    {
      imageUrl: 'https://via.placeholder.com/400x400/a8e6cf/ffffff?text=Ad+5',
      caption: '💎 Premium solutions for discerning professionals. Excellence delivered. #premium #luxury',
      style: 'Elegant',
    },
  ];
}

export { openai };
