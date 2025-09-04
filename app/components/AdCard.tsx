'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Share2, Heart, MessageCircle, Eye, ExternalLink } from 'lucide-react';
import { AdVariation } from '../lib/openai';

interface AdCardProps {
  ad: AdVariation;
  variant?: 'creativesOnly' | 'withPostButton';
  onPost?: () => void;
  isPosting?: boolean;
}

export function AdCard({ 
  ad, 
  variant = 'creativesOnly', 
  onPost,
  isPosting = false 
}: AdCardProps) {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="bg-surface rounded-xl shadow-card overflow-hidden card-hover">
      {/* Image */}
      <div className="relative h-48 w-full bg-gray-100">
        <Image
          src={ad.imageUrl}
          alt={`Ad variation - ${ad.style}`}
          fill
          className="object-cover"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = `https://via.placeholder.com/400x300/9966ff/ffffff?text=${ad.style}+Ad`;
          }}
        />
        <div className="absolute top-2 right-2">
          <span className="px-2 py-1 bg-black bg-opacity-70 text-white text-xs rounded-full">
            {ad.style}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-textPrimary text-sm mb-3 leading-relaxed">
          {ad.caption}
        </p>

        {/* Social Media Preview Actions */}
        <div className="flex items-center justify-between text-gray-500 mb-4">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsLiked(!isLiked)}
              className={`flex items-center space-x-1 hover:text-red-500 transition-colors ${
                isLiked ? 'text-red-500' : ''
              }`}
            >
              <Heart size={16} fill={isLiked ? 'currentColor' : 'none'} />
              <span className="text-xs">
                {isLiked ? Math.floor(Math.random() * 50) + 25 : Math.floor(Math.random() * 25) + 5}
              </span>
            </button>
            <div className="flex items-center space-x-1">
              <MessageCircle size={16} />
              <span className="text-xs">{Math.floor(Math.random() * 10) + 2}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Eye size={16} />
              <span className="text-xs">{Math.floor(Math.random() * 200) + 50}</span>
            </div>
          </div>
        </div>

        {/* Post Button */}
        {variant === 'withPostButton' && (
          <button
            onClick={onPost}
            disabled={isPosting}
            className="w-full bg-accent hover:bg-purple-600 text-white py-2 px-4 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {isPosting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Posting...</span>
              </>
            ) : (
              <>
                <Share2 size={16} />
                <span>Post to Farcaster</span>
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
