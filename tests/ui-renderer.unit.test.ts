import { describe, it, expect, beforeEach } from 'vitest';
import {
  renderRecipeCard,
  renderRecipeDetail,
  renderRecipeList,
  renderPrintView,
} from '../src/uiRenderer';
import { recipes } from '../src/recipeData';
import type { Recipe } from '../src/types';

describe('Recipe Card Renderer', () => {
  let container: HTMLElement;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  // --- Happy path ---

  it('should render a recipe card with title and description', () => {
    const recipe = recipes[0];
    const card = renderRecipeCard(recipe);
    expect(card.querySelector('.recipe-title')?.textContent).toBe(recipe.title);
    expect(card.querySelector('.recipe-description')?.textContent).toBe(recipe.description);
  });

  it('should render cooking time on the recipe card', () => {
    const recipe = recipes[0];
    const card = renderRecipeCard(recipe);
    const timeEl = card.querySelector('.recipe-cooking-time');
    expect(timeEl?.textContent).toContain(String(recipe.cookingTime));
  });

  it('should render difficulty badge on the recipe card', () => {
    const recipe = recipes[0];
    const card = renderRecipeCard(recipe);
    const difficultyEl = card.querySelector('.recipe-difficulty');
    expect(difficultyEl?.textContent?.toLowerCase()).toContain(recipe.difficulty);
  });

  it('should render an image placeholder on the recipe card', () => {
    const recipe = recipes[0];
    const card = renderRecipeCard(recipe);
    const imageEl = card.querySelector('.recipe-image');
    expect(imageEl).not.toBeNull();
  });

  it('should render cuisine type on the recipe card', () => {
    const recipe = recipes[0];
    const card = renderRecipeCard(recipe);
    const cuisineEl = card.querySelector('.recipe-cuisine');
    expect(cuisineEl?.textContent).toContain(recipe.cuisine);
  });

  it('should include a favorite toggle button on each card', () => {
    const recipe = recipes[0];
    const card = renderRecipeCard(recipe);
    const favBtn = card.querySelector('.favorite-btn');
    expect(favBtn).not.toBeNull();
  });
});

describe('Recipe Detail Renderer', () => {
  it('should render the full recipe title in detail view', () => {
    const recipe = recipes[0];
    const detail = renderRecipeDetail(recipe);
    expect(detail.querySelector('.detail-title')?.textContent).toBe(recipe.title);
  });

  it('should render all ingredients in the detail view', () => {
    const recipe = recipes[0];
    const detail = renderRecipeDetail(recipe);
    const ingredientItems = detail.querySelectorAll('.ingredient-item');
    expect(ingredientItems.length).toBe(recipe.ingredients.length);
  });

  it('should render each ingredient with amount and unit', () => {
    const recipe = recipes[0];
    const detail = renderRecipeDetail(recipe);
    const firstIngredient = detail.querySelector('.ingredient-item');
    expect(firstIngredient?.textContent).toContain(recipe.ingredients[0].amount);
    expect(firstIngredient?.textContent).toContain(recipe.ingredients[0].name);
  });

  it('should render step-by-step instructions in order', () => {
    const recipe = recipes[0];
    const detail = renderRecipeDetail(recipe);
    const steps = detail.querySelectorAll('.instruction-step');
    expect(steps.length).toBe(recipe.instructions.length);
    steps.forEach((step, index) => {
      expect(step.textContent).toContain(recipe.instructions[index]);
    });
  });

  it('should render servings information in detail view', () => {
    const recipe = recipes[0];
    const detail = renderRecipeDetail(recipe);
    const servingsEl = detail.querySelector('.detail-servings');
    expect(servingsEl?.textContent).toContain(String(recipe.servings));
  });

  it('should render dietary tags in the detail view', () => {
    const veggieRecipe = recipes.find((r) => r.dietary.includes('vegetarian'));
    expect(veggieRecipe).toBeDefined();
    const detail = renderRecipeDetail(veggieRecipe!);
    const dietaryTags = detail.querySelectorAll('.dietary-tag');
    expect(dietaryTags.length).toBe(veggieRecipe!.dietary.length);
  });
});

describe('Recipe List Renderer', () => {
  it('should render multiple recipe cards in a grid container', () => {
    const testRecipes = recipes.slice(0, 5);
    const list = renderRecipeList(testRecipes);
    const cards = list.querySelectorAll('.recipe-card');
    expect(cards.length).toBe(5);
  });

  it('should render a message when no recipes match the search', () => {
    const list = renderRecipeList([]);
    const emptyMessage = list.querySelector('.no-results');
    expect(emptyMessage).not.toBeNull();
    expect(emptyMessage?.textContent).toContain('No recipes found');
  });
});

describe('Print-Friendly View', () => {
  it('should render a print-friendly version of the recipe', () => {
    const recipe = recipes[0];
    const printView = renderPrintView(recipe);
    expect(printView.classList.contains('print-view')).toBe(true);
  });

  it('should include all ingredients in the print view', () => {
    const recipe = recipes[0];
    const printView = renderPrintView(recipe);
    const ingredients = printView.querySelectorAll('.print-ingredient');
    expect(ingredients.length).toBe(recipe.ingredients.length);
  });

  it('should include all instruction steps in the print view', () => {
    const recipe = recipes[0];
    const printView = renderPrintView(recipe);
    const steps = printView.querySelectorAll('.print-step');
    expect(steps.length).toBe(recipe.instructions.length);
  });

  it('should not include interactive elements like favorite buttons in print view', () => {
    const recipe = recipes[0];
    const printView = renderPrintView(recipe);
    const favBtn = printView.querySelector('.favorite-btn');
    expect(favBtn).toBeNull();
  });
});
