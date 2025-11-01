import { Level } from 'level';
import {LikeData} from "../../business/dto/LikeData";

let db: Level | null = null;

export const getDB = async (): Promise<Level> => {
  if (typeof window === 'undefined') {
    throw new Error('Database can only be accessed on the client side');
  }

  if (!db) {
    db = new Level('./db/likes', { valueEncoding: 'json' });
  }

  return db;
};

export const getUserLikes = async (username: string): Promise<string[]> => {
  try {
    const database = await getDB();
    const likes: string[] = [];

    for await (const [key, value] of database.iterator()) {
      const likeData = value as LikeData;
      if (likeData.username === username) {
        likes.push(likeData.imageId);
      }
    }

    return likes;
  } catch (error) {
    console.error('Error getting user likes:', error);
    return [];
  }
};

export const toggleLike = async (imageId: string, username: string): Promise<boolean> => {
  try {
    const database = await getDB();
    const key = `${username}:${imageId}`;

    try {
      await database.get(key);

      await database.del(key);
      return false;
    } catch (error) {

      const likeData: LikeData = {
        imageId,
        username,
        timestamp: Date.now(),
      };
      await database.put(key, likeData);
      return true;
    }
  } catch (error) {
    console.error('Error toggling like:', error);
    return false;
  }
};


export const isImageLiked = async (imageId: string, username: string): Promise<boolean> => {
  try {
    const database = await getDB();
    const key = `${username}:${imageId}`;

    try {
      await database.get(key);
      return true;
    } catch (error) {
      return false;
    }
  } catch (error) {
    console.error('Error checking if image is liked:', error);
    return false;
  }
};
