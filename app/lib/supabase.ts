import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseKey);

// Database types
export interface User {
  userId: string;
  walletAddress: string;
  createdAt: string;
}

export interface UploadedImage {
  imageId: string;
  userId: string;
  imageUrl: string;
  uploadedAt: string;
}

export interface GeneratedAd {
  adId: string;
  imageId: string;
  userId: string;
  prompt: string;
  generatedImageUrl: string;
  generatedCaption: string;
  createdAt: string;
  postedToFarcasterAt?: string;
  farcasterTxHash?: string;
}
