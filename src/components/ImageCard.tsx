'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Heart } from 'lucide-react';
import { toggleLike, isImageLiked } from '@/lib/db';
import { useAuth } from '@/contexts/AuthContext';
import {UnsplashImage} from "../../business/dto/UnsplashImage";

interface ImageCardProps {
  image: UnsplashImage;
}

export default function ImageCard({ image }: ImageCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const checkLikeStatus = async () => {
      if (user) {
        const liked = await isImageLiked(image.id, user.username);
        setIsLiked(liked);
      }
    };

    checkLikeStatus();
  }, [image.id, user]);

  const handleLike = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user || isLoading) return;

    setIsLoading(true);
    const newLikeStatus = await toggleLike(image.id, user.username);
    setIsLiked(newLikeStatus);
    setIsLoading(false);
  };

  return (
    <div className="group relative bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      <div className="relative aspect-square overflow-hidden bg-gray-200">
        <Image
          src={image.urls.small}
          alt={image.alt_description || image.description || 'Unsplash image'}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <p className="font-medium text-sm truncate">{image.user.name}</p>
          <p className="text-xs opacity-80 truncate">@{image.user.username}</p>
        </div>
      </div>

      <div className="absolute top-3 right-3 z-10">
        <button
          onClick={handleLike}
          disabled={isLoading}
          className={`
            p-2 rounded-full backdrop-blur-md transition-all duration-200
            ${isLiked
              ? 'bg-red-500/90 hover:bg-red-600/90 scale-110'
              : 'bg-white/80 hover:bg-white/100'
            }
            disabled:opacity-50 disabled:cursor-not-allowed
            transform hover:scale-125 active:scale-95
          `}
          aria-label={isLiked ? 'Unlike' : 'Like'}
        >
          <Heart
            className={`w-5 h-5 transition-all duration-200 ${
              isLiked ? 'fill-white text-white' : 'text-gray-700'
            }`}
          />
        </button>
      </div>

      <div className="p-3 flex items-center justify-between">
        <div className="flex items-center space-x-1 text-gray-600">
          <Heart className="w-4 h-4" />
          <span className="text-sm font-medium">{image.likes}</span>
        </div>
        {image.description && (
          <p className="text-xs text-gray-500 truncate flex-1 ml-3">
            {image.description}
          </p>
        )}
      </div>
    </div>
  );
}
