import { describe, it, expect } from 'vitest';
import type { Recipe, CuisineType, DietaryPreference } from '../src/types';
import { recipes, getAllIngredients, getRecipeById } from '../src/recipeData';

describe('Recipe Data Store', () => {
  // --- Happy path tests ---

  it('should contain at least 20 recipes in the mock data', () => {
    expect(recipes.length).toBeGreaterThanOrEqual(20);
  });

  it('should have unique IDs for every recipe', () => {
    const ids = recipes.map((r: Recipe) => r.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });

  it('should include all four cuisine types across recipes', () => {
    const cuisines = new Set(recipes.map((r: Recipe) => r.cuisine));
    expect(cuisines).toContain('Italian');
    expect(cuisines).toContain('Asian');
    expect(cuisines).toContain('Mexican');
    expect(cuisines).toContain('American');
  });

  it('should include recipes with each dietary preference', () => {
    const allDietary = new Set(recipes.flatMap((r: Recipe) => r.dietary));
    expect(allDietary).toContain('vegetarian');
    expect(allDietary).toContain('vegan');
    expect(allDietary).toContain('gluten-free');
  });

  it('should have valid difficulty levels for all recipes', () => {
    const validDifficulties = ['easy', 'medium', 'hard'];
    recipes.forEach((r: Recipe) => {
      expect(validDifficulties).toContain(r.difficulty);
    });
  });

  it('should have positive cooking times for all recipes', () => {
    recipes.forEach((r: Recipe) => {
      expect(r.cookingTime).toBeGreaterThan(0);
    });
  });

  it('should have at least one ingredient for every recipe', () => {
    recipes.forEach((r: Recipe) => {
      expect(r.ingredients.length).toBeGreaterThanOrEqual(1);
    });
  });

  it('should have at least one instruction step for every recipe', () => {
    recipes.forEach((r: Recipe) => {
      expect(r.instructions.length).toBeGreaterThanOrEqual(1);
    });
  });

  it('should have non-empty titles and descriptions for all recipes', () => {
    recipes.forEach((r: Recipe) => {
      expect(r.title.trim()).not.toBe('');
      expect(r.description.trim()).not.toBe('');
    });
  });

  // --- getAllIngredients tests ---

  it('should return a deduplicated list of all ingredient names', () => {
    const ingredients = getAllIngredients();
    const uniqueIngredients = new Set(ingredients);
    expect(uniqueIngredients.size).toBe(ingredients.length);
    expect(ingredients.length).toBeGreaterThan(0);
  });

  it('should return ingredient names in lowercase', () => {
    const ingredients = getAllIngredients();
    ingredients.forEach((name: string) => {
      expect(name).toBe(name.toLowerCase());
    });
  });

  // --- getRecipeById tests ---

  it('should return the correct recipe when given a valid ID', () => {
    const firstRecipe = recipes[0];
    const found = getRecipeById(firstRecipe.id);
    expect(found).toEqual(firstRecipe);
  });

  it('should return undefined when given a non-existent ID', () => {
    const found = getRecipeById('non-existent-id-xyz');
    expect(found).toBeUndefined();
  });

  it('should return undefined when given an empty string ID', () => {
    const found = getRecipeById('');
    expect(found).toBeUndefined();
  });
});
