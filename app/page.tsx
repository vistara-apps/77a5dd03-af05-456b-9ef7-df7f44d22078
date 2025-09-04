'use client';

import { useState } from 'react';
import { ConnectWallet } from '@coinbase/onchainkit/wallet';
import { Identity } from '@coinbase/onchainkit/identity';
import { useAccount } from 'wagmi';
import { ImageUploader } from './components/ImageUploader';
import { AdCard } from './components/AdCard';
import { ProgressIndicator } from './components/ProgressIndicator';
import { SocialFeedPreview } from './components/SocialFeedPreview';
import { Sidebar } from './components/Sidebar';
import { StatsCard } from './components/StatsCard';
import { generateAdVariations, AdVariation } from './lib/openai';
import { 
  Zap, 
  Image as ImageIcon, 
  Share2, 
  TrendingUp, 
  Users,
  Sparkles,
  Target,
  Eye
} from 'lucide-react';

export default function Home() {
  const { address, isConnected } = useAccount();
  const [uploadedImage, setUploadedImage] = useState<string>('');
  const [prompt, setPrompt] = useState<string>('');
  const [adVariations, setAdVariations] = useState<AdVariation[]>([]);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isPosting, setIsPosting] = useState<{ [key: number]: boolean }>({});

  const handleImageUpload = (imageUrl: string) => {
    setUploadedImage(imageUrl);
  };

  const handleGenerateAds = async () => {
    if (!uploadedImage) return;

    setIsGenerating(true);
    try {
      const variations = await generateAdVariations(uploadedImage, prompt);
      setAdVariations(variations);
    } catch (error) {
      console.error('Error generating ads:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePostAd = async (index: number) => {
    setIsPosting(prev => ({ ...prev, [index]: true }));
    
    // Simulate posting to Farcaster
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsPosting(prev => ({ ...prev, [index]: false }));
    
    // Show success message (you can implement a toast here)
    alert(`Ad ${index + 1} posted successfully to Farcaster!`);
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 shadow-2xl max-w-md w-full text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center mx-auto mb-6">
            <Zap className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Remix</h1>
          <p className="text-lg text-gray-600 mb-4">AI Growth Hacker</p>
          <p className="text-gray-500 mb-8">Spin ads, post everywhere. Effortlessly.</p>
          <ConnectWallet className="w-full" />
          
          <div className="mt-8 pt-6 border-t border-gray-100">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <ImageIcon className="w-4 h-4 text-purple-600" />
                </div>
                <p className="text-xs text-gray-600">Upload Image</p>
              </div>
              <div>
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Sparkles className="w-4 h-4 text-blue-600" />
                </div>
                <p className="text-xs text-gray-600">AI Generate</p>
              </div>
              <div>
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Share2 className="w-4 h-4 text-green-600" />
                </div>
                <p className="text-xs text-gray-600">Auto Post</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <div className="flex h-screen">
        {/* Sidebar */}
        <Sidebar />
        
        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          {/* Header */}
          <div className="bg-white border-b border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Remix Our Business AI
                </h1>
                <p className="text-gray-600">
                  Marketing creation as for your 1→5 variations.
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <Identity
                  address={address}
                  className="bg-gray-100 rounded-lg px-4 py-2"
                >
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-purple-500 rounded-full"></div>
                    <span className="text-sm font-medium">Connected</span>
                  </div>
                </Identity>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatsCard
                title="Product"
                value="25"
                change="10%"
                icon={ImageIcon}
                color="blue"
              />
              <StatsCard
                title="1st Ads"
                value="3.7K"
                change="22%"
                icon={Target}
                color="green"
              />
              <StatsCard
                title="Views"
                value="45K"
                change="15%"
                icon={Eye}
                color="purple"
              />
              <StatsCard
                title="Conversations"
                value="281"
                change="8%"
                icon={Users}
                color="orange"
              />
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column - Upload and Generate */}
              <div className="lg:col-span-2 space-y-6">
                {/* Upload Section */}
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">
                    Upload Product Image
                  </h2>
                  <ImageUploader 
                    onImageUpload={handleImageUpload}
                    isUploading={isGenerating}
                  />
                  
                  {uploadedImage && (
                    <div className="mt-4 space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Style Prompt (Optional)
                        </label>
                        <input
                          type="text"
                          value={prompt}
                          onChange={(e) => setPrompt(e.target.value)}
                          placeholder="e.g., 'modern minimalist', 'vibrant and playful', 'professional corporate'"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          disabled={isGenerating}
                        />
                      </div>
                      <button
                        onClick={handleGenerateAds}
                        disabled={isGenerating}
                        className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-3 px-6 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                      >
                        {isGenerating ? (
                          <ProgressIndicator size="sm" />
                        ) : (
                          <Sparkles size={20} />
                        )}
                        <span>
                          {isGenerating ? 'Generating Ad Variations...' : 'Generate 5 Ad Variations'}
                        </span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Generated Ads Grid */}
                {adVariations.length > 0 && (
                  <div className="bg-white rounded-2xl p-6 shadow-sm">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">
                      Generated Ad Variations
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {adVariations.map((ad, index) => (
                        <AdCard
                          key={index}
                          ad={ad}
                          variant="withPostButton"
                          onPost={() => handlePostAd(index)}
                          isPosting={isPosting[index]}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column - Preview and Analytics */}
              <div className="space-y-6">
                {/* Social Feed Preview */}
                {adVariations.length > 0 && (
                  <SocialFeedPreview ads={adVariations.slice(0, 3)} />
                )}

                {/* Engagement Insights */}
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Engagement Insights
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Oni stories</span>
                      <span className="font-semibold">1,896</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Lana Daily</span>
                      <span className="font-semibold">2,456</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Creative Flow</span>
                      <span className="font-semibold">1,847</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Innovate Plus</span>
                      <span className="font-semibold">4,563,643</span>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Quick Actions
                  </h3>
                  <div className="space-y-3">
                    <button className="w-full bg-gray-50 hover:bg-gray-100 text-gray-700 py-3 px-4 rounded-lg text-left transition-colors">
                      📊 View Analytics
                    </button>
                    <button className="w-full bg-gray-50 hover:bg-gray-100 text-gray-700 py-3 px-4 rounded-lg text-left transition-colors">
                      🎯 Schedule Posts
                    </button>
                    <button className="w-full bg-gray-50 hover:bg-gray-100 text-gray-700 py-3 px-4 rounded-lg text-left transition-colors">
                      💡 Get AI Suggestions
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
