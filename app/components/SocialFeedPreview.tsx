'use client';

import { AdVariation } from '../lib/openai';
import { Heart, MessageCircle, Share, MoreHorizontal } from 'lucide-react';
import Image from 'next/image';

interface SocialFeedPreviewProps {
  ads: AdVariation[];
  variant?: 'simpleCast';
}

export function SocialFeedPreview({ ads, variant = 'simpleCast' }: SocialFeedPreviewProps) {
  return (
    <div className="bg-surface rounded-xl shadow-card p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-textPrimary">Social Feed Preview</h3>
        <span className="text-xs text-textSecondary bg-gray-100 px-2 py-1 rounded-full">
          Live Preview
        </span>
      </div>

      <div className="space-y-4 max-h-96 overflow-y-auto">
        {ads.map((ad, index) => (
          <div key={index} className="border rounded-lg p-3 bg-gray-50">
            {/* User header */}
            <div className="flex items-center space-x-2 mb-3">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">R</span>
              </div>
              <div className="flex-1">
                <p className="font-medium text-textPrimary text-sm">Remix AI</p>
                <p className="text-xs text-textSecondary">@remix-ai • 2m ago</p>
              </div>
              <button className="text-gray-400 hover:text-gray-600">
                <MoreHorizontal size={16} />
              </button>
            </div>

            {/* Content */}
            <div className="mb-3">
              <p className="text-sm text-textPrimary mb-2">{ad.caption}</p>
              <div className="relative h-32 w-full bg-gray-200 rounded-lg overflow-hidden">
                <Image
                  src={ad.imageUrl}
                  alt={`Social post ${index + 1}`}
                  fill
                  className="object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `https://via.placeholder.com/300x200/9966ff/ffffff?text=Post+${index + 1}`;
                  }}
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between text-gray-500">
              <div className="flex items-center space-x-4">
                <button className="flex items-center space-x-1 hover:text-red-500 transition-colors">
                  <Heart size={14} />
                  <span className="text-xs">{Math.floor(Math.random() * 50) + 10}</span>
                </button>
                <button className="flex items-center space-x-1 hover:text-blue-500 transition-colors">
                  <MessageCircle size={14} />
                  <span className="text-xs">{Math.floor(Math.random() * 20) + 3}</span>
                </button>
                <button className="flex items-center space-x-1 hover:text-green-500 transition-colors">
                  <Share size={14} />
                  <span className="text-xs">{Math.floor(Math.random() * 15) + 2}</span>
                </button>
              </div>
              <span className="text-xs text-textSecondary">
                {Math.floor(Math.random() * 500) + 100} views
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
