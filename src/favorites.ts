const STORAGE_KEY = 'recipe-finder-favorites';

/**
 * Reads the favorites array from localStorage.
 * @returns The current favorites array from storage
 */
function readFromStorage(): string[] {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    return [];
  }
  return JSON.parse(stored) as string[];
}

/**
 * Writes the favorites array to localStorage.
 * @param favorites - The favorites array to persist
 */
function writeToStorage(favorites: string[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
}

/**
 * Adds a recipe ID to the favorites list. Prevents duplicates.
 * @param recipeId - The recipe ID to add to favorites
 */
export function addFavorite(recipeId: string): void {
  const favorites = readFromStorage();
  if (!favorites.includes(recipeId)) {
    favorites.push(recipeId);
    writeToStorage(favorites);
  }
}

/**
 * Removes a recipe ID from the favorites list. No-op if not found.
 * @param recipeId - The recipe ID to remove from favorites
 */
export function removeFavorite(recipeId: string): void {
  const favorites = readFromStorage();
  const filtered = favorites.filter((id) => id !== recipeId);
  writeToStorage(filtered);
}

/**
 * Returns all favorited recipe IDs.
 * @returns Array of favorited recipe IDs
 */
export function getFavorites(): string[] {
  return readFromStorage();
}

/**
 * Checks whether a recipe is currently favorited.
 * @param recipeId - The recipe ID to check
 * @returns True if the recipe is in the favorites list
 */
export function isFavorite(recipeId: string): boolean {
  return readFromStorage().includes(recipeId);
}

/**
 * Toggles a recipe's favorite status. Adds if not present, removes if present.
 * @param recipeId - The recipe ID to toggle
 */
export function toggleFavorite(recipeId: string): void {
  if (isFavorite(recipeId)) {
    removeFavorite(recipeId);
  } else {
    addFavorite(recipeId);
  }
}

/**
 * Removes all recipes from the favorites list.
 */
export function clearFavorites(): void {
  writeToStorage([]);
}
