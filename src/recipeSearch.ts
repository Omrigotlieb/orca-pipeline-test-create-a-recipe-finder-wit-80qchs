import type { Recipe, CuisineType, DietaryPreference, SearchFilters, AutocompleteSuggestion } from './types';
import { getAllIngredients, recipes as allRecipes } from './recipeData';

/**
 * Searches recipes by ingredient names. Returns recipes containing ALL specified ingredients.
 * Uses partial, case-insensitive matching on ingredient names.
 * @param recipes - The recipe list to search within
 * @param ingredients - Ingredient search terms (matched with AND logic)
 * @returns Filtered array of recipes matching all ingredients
 */
export function searchByIngredients(recipes: Recipe[], ingredients: string[]): Recipe[] {
  const trimmed = ingredients
    .map((i) => i.trim().toLowerCase())
    .filter((i) => i.length > 0);

  if (trimmed.length === 0) {
    return recipes;
  }

  return recipes.filter((recipe) => {
    const recipeIngredientNames = recipe.ingredients.map((i) => i.name.toLowerCase());
    return trimmed.every((searchTerm) =>
      recipeIngredientNames.some((name) => name.includes(searchTerm))
    );
  });
}

/**
 * Filters recipes by cuisine type.
 * @param recipes - The recipe list to filter
 * @param cuisine - The cuisine type to filter by, or undefined to return all
 * @returns Filtered array of recipes matching the cuisine
 */
export function filterByCuisine(recipes: Recipe[], cuisine: CuisineType | undefined): Recipe[] {
  if (cuisine === undefined) {
    return recipes;
  }
  return recipes.filter((recipe) => recipe.cuisine === cuisine);
}

/**
 * Filters recipes by dietary preference.
 * @param recipes - The recipe list to filter
 * @param dietary - The dietary preference to filter by, or undefined to return all
 * @returns Filtered array of recipes matching the dietary preference
 */
export function filterByDietary(recipes: Recipe[], dietary: DietaryPreference | undefined): Recipe[] {
  if (dietary === undefined) {
    return recipes;
  }
  return recipes.filter((recipe) => recipe.dietary.includes(dietary));
}

/**
 * Applies multiple search filters (ingredients, cuisine, dietary) simultaneously.
 * Equivalent to chaining searchByIngredients, filterByCuisine, and filterByDietary.
 * @param recipes - The recipe list to filter
 * @param filters - Combined search filters object
 * @returns Filtered array of recipes matching all active filters
 */
export function applyFilters(recipes: Recipe[], filters: SearchFilters): Recipe[] {
  let result = searchByIngredients(recipes, filters.ingredients);
  result = filterByCuisine(result, filters.cuisine);
  result = filterByDietary(result, filters.dietary);
  return result;
}

/**
 * Generates autocomplete suggestions for ingredient input.
 * Returns matching ingredients with their recipe match count, sorted descending by count.
 * @param input - The prefix text to match against ingredient names
 * @returns Array of autocomplete suggestions sorted by match count (descending)
 */
export function getAutocompleteSuggestions(input: string): AutocompleteSuggestion[] {
  const trimmed = input.trim().toLowerCase();
  if (trimmed.length === 0) {
    return [];
  }

  const uniqueIngredients = getAllIngredients();
  const matching = uniqueIngredients.filter((name) => name.includes(trimmed));

  const suggestions: AutocompleteSuggestion[] = matching.map((ingredient) => {
    const matchCount = allRecipes.filter((recipe) =>
      recipe.ingredients.some((i) => i.name.toLowerCase() === ingredient)
    ).length;
    return { ingredient, matchCount };
  });

  suggestions.sort((a, b) => b.matchCount - a.matchCount);

  return suggestions;
}
