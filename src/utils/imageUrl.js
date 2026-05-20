import { SERVER_URL } from "../services/config";

/**
 * Ensures the image URL is complete by prepending the SERVER_URL if needed.
 * @param {string} path - The image path or URL.
 * @returns {string} - The complete image URL.
 */
export const getImageUrl = (path) => {
  if (!path) return null;
  if (path.startsWith("http")) return path;
  
  // Ensure the path starts with a /
  const formattedPath = path.startsWith("/") ? path : `/${path}`;
  return `${SERVER_URL}${formattedPath}`;
};
