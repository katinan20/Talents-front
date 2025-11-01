'use client';

import React, { useState, useEffect } from 'react';
import ImageCard from './ImageCard';
import { Loader2, AlertCircle } from 'lucide-react';
import {UnsplashImage} from "../../business/dto/UnsplashImage";

export default function Gallery() {
  const [images, setImages] = useState<UnsplashImage[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    fetchImages();
  }, [page]);

  const fetchImages = async () => {
    if (loading) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/images?page=${page}&perPage=12`);

      if (!response.ok) {
        throw new Error('Failed to fetch images');
      }

      const data = await response.json();

      if (data.images && data.images.length > 0) {
        setImages(prev => page === 1 ? data.images : [...prev, ...data.images]);
        setHasMore(data.images.length === 12);
      } else {
        setHasMore(false);
      }
    } catch (err) {
      setError('Erreur lors du chargement des images. Veuillez vérifier votre clé API Unsplash.');
      console.error('Error fetching images:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadMore = () => {
    if (!loading && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  if (error && images.length === 0) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Erreur de chargement</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <p className="text-sm text-gray-500">
            Assurez-vous d'avoir configuré votre clé API Unsplash dans le fichier .env.local
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {images.map((image) => (
          <ImageCard key={image.id} image={image} />
        ))}
      </div>

      {loading && (
        <div className="flex justify-center items-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
          <span className="ml-3 text-gray-600">Chargement des images...</span>
        </div>
      )}

      {!loading && hasMore && images.length > 0 && (
        <div className="flex justify-center mt-12">
          <button
            onClick={loadMore}
            className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold py-3 px-8 rounded-lg hover:from-indigo-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 transform hover:scale-105"
          >
            Charger plus d'images
          </button>
        </div>
      )}

      {!loading && !hasMore && images.length > 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600">Toutes les images ont été chargées</p>
        </div>
      )}

      {!loading && images.length === 0 && !error && (
        <div className="text-center py-12">
          <p className="text-gray-600">Aucune image disponible</p>
        </div>
      )}
    </div>
  );
}
