import { describe, it, expect } from 'vitest';
import type { Recipe, SearchFilters } from '../src/types';
import {
  searchByIngredients,
  filterByCuisine,
  filterByDietary,
  applyFilters,
  getAutocompleteSuggestions,
} from '../src/recipeSearch';
import { recipes } from '../src/recipeData';

describe('Search By Ingredients', () => {
  // --- Happy path ---

  it('should return recipes that contain the searched ingredient', () => {
    const results = searchByIngredients(recipes, ['tomato']);
    expect(results.length).toBeGreaterThan(0);
    results.forEach((r: Recipe) => {
      const ingredientNames = r.ingredients.map((i) => i.name.toLowerCase());
      const hasMatch = ingredientNames.some((name) => name.includes('tomato'));
      expect(hasMatch).toBe(true);
    });
  });

  it('should return recipes matching ALL specified ingredients when multiple given', () => {
    const results = searchByIngredients(recipes, ['cheese', 'tomato']);
    expect(results.length).toBeGreaterThan(0);
    results.forEach((r: Recipe) => {
      const ingredientNames = r.ingredients.map((i) => i.name.toLowerCase());
      const hasCheese = ingredientNames.some((name) => name.includes('cheese'));
      const hasTomato = ingredientNames.some((name) => name.includes('tomato'));
      expect(hasCheese).toBe(true);
      expect(hasTomato).toBe(true);
    });
  });

  it('should perform case-insensitive ingredient search', () => {
    const resultsLower = searchByIngredients(recipes, ['chicken']);
    const resultsUpper = searchByIngredients(recipes, ['CHICKEN']);
    const resultsMixed = searchByIngredients(recipes, ['Chicken']);
    expect(resultsLower).toEqual(resultsUpper);
    expect(resultsLower).toEqual(resultsMixed);
  });

  // --- Edge cases ---

  it('should return all recipes when no ingredients are specified', () => {
    const results = searchByIngredients(recipes, []);
    expect(results).toEqual(recipes);
  });

  it('should return empty array when searching for a non-existent ingredient', () => {
    const results = searchByIngredients(recipes, ['unicornmeat']);
    expect(results).toEqual([]);
  });

  it('should handle whitespace-only ingredient search gracefully', () => {
    const results = searchByIngredients(recipes, ['  ']);
    expect(results).toEqual(recipes);
  });

  it('should trim ingredient names before searching', () => {
    const resultsTrimmed = searchByIngredients(recipes, ['chicken']);
    const resultsWithSpaces = searchByIngredients(recipes, ['  chicken  ']);
    expect(resultsTrimmed).toEqual(resultsWithSpaces);
  });

  // --- Error handling ---

  it('should return empty array when searching with an empty recipe list', () => {
    const results = searchByIngredients([], ['tomato']);
    expect(results).toEqual([]);
  });
});

describe('Filter By Cuisine', () => {
  it('should return only recipes of the specified cuisine type', () => {
    const results = filterByCuisine(recipes, 'Italian');
    expect(results.length).toBeGreaterThan(0);
    results.forEach((r: Recipe) => {
      expect(r.cuisine).toBe('Italian');
    });
  });

  it('should return all recipes when no cuisine filter is specified', () => {
    const results = filterByCuisine(recipes, undefined);
    expect(results).toEqual(recipes);
  });

  it('should return empty array when cuisine has no matching recipes', () => {
    const results = filterByCuisine([], 'Italian');
    expect(results).toEqual([]);
  });
});

describe('Filter By Dietary Preference', () => {
  it('should return only recipes matching the dietary preference', () => {
    const results = filterByDietary(recipes, 'vegetarian');
    expect(results.length).toBeGreaterThan(0);
    results.forEach((r: Recipe) => {
      expect(r.dietary).toContain('vegetarian');
    });
  });

  it('should return only vegan recipes when filtering for vegan', () => {
    const results = filterByDietary(recipes, 'vegan');
    expect(results.length).toBeGreaterThan(0);
    results.forEach((r: Recipe) => {
      expect(r.dietary).toContain('vegan');
    });
  });

  it('should return only gluten-free recipes when filtering for gluten-free', () => {
    const results = filterByDietary(recipes, 'gluten-free');
    expect(results.length).toBeGreaterThan(0);
    results.forEach((r: Recipe) => {
      expect(r.dietary).toContain('gluten-free');
    });
  });

  it('should return all recipes when no dietary filter is specified', () => {
    const results = filterByDietary(recipes, undefined);
    expect(results).toEqual(recipes);
  });
});

describe('Apply Combined Filters', () => {
  it('should apply ingredient search and cuisine filter together', () => {
    const filters: SearchFilters = {
      ingredients: ['tomato'],
      cuisine: 'Italian',
    };
    const results = applyFilters(recipes, filters);
    expect(results.length).toBeGreaterThan(0);
    results.forEach((r: Recipe) => {
      expect(r.cuisine).toBe('Italian');
      const ingredientNames = r.ingredients.map((i) => i.name.toLowerCase());
      expect(ingredientNames.some((name) => name.includes('tomato'))).toBe(true);
    });
  });

  it('should apply ingredient search and dietary filter together', () => {
    const filters: SearchFilters = {
      ingredients: ['rice'],
      dietary: 'vegetarian',
    };
    const results = applyFilters(recipes, filters);
    results.forEach((r: Recipe) => {
      expect(r.dietary).toContain('vegetarian');
      const ingredientNames = r.ingredients.map((i) => i.name.toLowerCase());
      expect(ingredientNames.some((name) => name.includes('rice'))).toBe(true);
    });
  });

  it('should apply all three filters simultaneously', () => {
    const filters: SearchFilters = {
      ingredients: [],
      cuisine: 'Asian',
      dietary: 'vegetarian',
    };
    const results = applyFilters(recipes, filters);
    results.forEach((r: Recipe) => {
      expect(r.cuisine).toBe('Asian');
      expect(r.dietary).toContain('vegetarian');
    });
  });

  it('should return all recipes when no filters are active', () => {
    const filters: SearchFilters = {
      ingredients: [],
    };
    const results = applyFilters(recipes, filters);
    expect(results).toEqual(recipes);
  });
});

describe('Autocomplete Suggestions', () => {
  it('should return ingredient suggestions matching the input prefix', () => {
    const suggestions = getAutocompleteSuggestions('chi');
    expect(suggestions.length).toBeGreaterThan(0);
    suggestions.forEach((s) => {
      expect(s.ingredient.toLowerCase()).toContain('chi');
    });
  });

  it('should perform case-insensitive autocomplete matching', () => {
    const suggestionsLower = getAutocompleteSuggestions('tom');
    const suggestionsUpper = getAutocompleteSuggestions('TOM');
    expect(suggestionsLower.map((s) => s.ingredient)).toEqual(
      suggestionsUpper.map((s) => s.ingredient)
    );
  });

  it('should return empty array for empty input string', () => {
    const suggestions = getAutocompleteSuggestions('');
    expect(suggestions).toEqual([]);
  });

  it('should return empty array when no ingredients match', () => {
    const suggestions = getAutocompleteSuggestions('zzzzzzz');
    expect(suggestions).toEqual([]);
  });

  it('should include the match count for each suggestion', () => {
    const suggestions = getAutocompleteSuggestions('tom');
    suggestions.forEach((s) => {
      expect(s.matchCount).toBeGreaterThan(0);
      expect(typeof s.matchCount).toBe('number');
    });
  });

  it('should return suggestions sorted by match count descending', () => {
    const suggestions = getAutocompleteSuggestions('c');
    for (let i = 1; i < suggestions.length; i++) {
      expect(suggestions[i - 1].matchCount).toBeGreaterThanOrEqual(suggestions[i].matchCount);
    }
  });
});
