
import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

/**
 * Utility to provide safe access to placeholder images.
 * Returns an empty array if the source JSON is malformed or missing.
 */
export const PlaceHolderImages: ImagePlaceholder[] = (data && Array.isArray(data.placeholderImages)) 
  ? data.placeholderImages 
  : [];

/**
 * Helper to get a placeholder image by ID.
 * @param id The unique ID of the image
 */
export function getPlaceholderImage(id: string): ImagePlaceholder | undefined {
  return PlaceHolderImages.find(img => img.id === id);
}
