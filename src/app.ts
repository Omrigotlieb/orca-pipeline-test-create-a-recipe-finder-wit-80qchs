import type { SearchFilters } from './types';
import { recipes } from './recipeData';
import { applyFilters, searchByIngredients } from './recipeSearch';
import { toggleFavorite } from './favorites';
import { renderRecipeList } from './uiRenderer';

/**
 * Initializes the application by rendering all recipes into the recipe-list container.
 */
export function initApp(): void {
  const recipeListEl = document.getElementById('recipe-list');
  if (!recipeListEl) {
    return;
  }
  const list = renderRecipeList(recipes);
  recipeListEl.innerHTML = '';
  recipeListEl.appendChild(list);
}

/**
 * Handles ingredient-based search and updates the displayed recipe list.
 * @param ingredients - Array of ingredient search terms
 */
export function handleSearch(ingredients: string[]): void {
  const recipeListEl = document.getElementById('recipe-list');
  if (!recipeListEl) {
    return;
  }
  const results = searchByIngredients(recipes, ingredients);
  const list = renderRecipeList(results);
  recipeListEl.innerHTML = '';
  recipeListEl.appendChild(list);
}

/**
 * Handles filter changes and updates the displayed recipe list.
 * @param filters - The combined search filters to apply
 */
export function handleFilterChange(filters: SearchFilters): void {
  const recipeListEl = document.getElementById('recipe-list');
  if (!recipeListEl) {
    return;
  }
  const results = applyFilters(recipes, filters);
  const list = renderRecipeList(results);
  recipeListEl.innerHTML = '';
  recipeListEl.appendChild(list);
}

/**
 * Handles toggling the favorite state of a recipe.
 * @param recipeId - The recipe ID to toggle favorite status for
 */
export function handleFavoriteToggle(recipeId: string): void {
  toggleFavorite(recipeId);
}
