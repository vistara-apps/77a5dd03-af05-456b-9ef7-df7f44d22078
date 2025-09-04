'use client';

import { useState, useCallback } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import Image from 'next/image';

interface ImageUploaderProps {
  onImageUpload: (imageUrl: string) => void;
  isUploading?: boolean;
}

export function ImageUploader({ onImageUpload, isUploading = false }: ImageUploaderProps) {
  const [dragActive, setDragActive] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  }, []);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  }, []);

  const handleFiles = (files: FileList) => {
    const file = files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string;
        setUploadedImage(imageUrl);
        onImageUpload(imageUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setUploadedImage(null);
  };

  if (uploadedImage) {
    return (
      <div className="relative w-full h-64 bg-surface rounded-lg border-2 border-gray-200 overflow-hidden">
        <Image
          src={uploadedImage}
          alt="Uploaded product"
          fill
          className="object-cover"
        />
        <button
          onClick={removeImage}
          className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
          disabled={isUploading}
        >
          <X size={16} />
        </button>
        {isUploading && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="text-white text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-2"></div>
              <p>Generating ads...</p>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-64 border-2 border-dashed rounded-lg transition-colors ${
        dragActive 
          ? 'border-accent bg-purple-50' 
          : 'border-gray-300 hover:border-accent'
      } ${isUploading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
    >
      <input
        type="file"
        accept="image/*"
        onChange={handleChange}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        disabled={isUploading}
      />
      <div className="flex flex-col items-center justify-center h-full text-gray-500">
        <div className="mb-4">
          {isUploading ? (
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
          ) : (
            <div className={`p-4 rounded-full ${dragActive ? 'bg-accent text-white' : 'bg-gray-100'}`}>
              <ImageIcon size={24} />
            </div>
          )}
        </div>
        <div className="text-center">
          <p className="font-medium">
            {isUploading ? 'Processing...' : 'Drop your product image here'}
          </p>
          <p className="text-sm text-gray-400 mt-1">
            {isUploading ? 'Generating ad variations' : 'or click to browse files'}
          </p>
        </div>
      </div>
    </div>
  );
}
