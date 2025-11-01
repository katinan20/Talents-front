import { createApi } from 'unsplash-js';


export const unsplash = createApi({
  accessKey: process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY || '',
});

export const fetchImages = async (page: number = 1, perPage: number = 12) => {
  try {
    const result = await unsplash.photos.list({
      page,
      perPage,
      orderBy: 'popular',
    });

    if (result.errors) {
      console.error('Unsplash API Error:', result.errors);
      return { images: [], total: 0 };
    }

    return {
      images: result.response?.results || [],
      total: result.response?.total || 0,
    };
  } catch (error) {
    console.error('Error fetching images:', error);
    return { images: [], total: 0 };
  }
};
