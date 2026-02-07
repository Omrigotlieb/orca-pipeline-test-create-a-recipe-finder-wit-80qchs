import type { Recipe } from './types';

// TODO: Implement 20+ hardcoded recipes
export const recipes: Recipe[] = [];

export function getAllIngredients(): string[] {
  throw new Error('Not implemented');
}

export function getRecipeById(id: string): Recipe | undefined {
  throw new Error('Not implemented');
}
