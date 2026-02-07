import { describe, it, expect, beforeEach } from 'vitest';
import type { Recipe, SearchFilters } from '../src/types';
import { recipes, getRecipeById } from '../src/recipeData';
import { searchByIngredients, filterByCuisine, filterByDietary, applyFilters } from '../src/recipeSearch';
import { addFavorite, removeFavorite, getFavorites, isFavorite, toggleFavorite } from '../src/favorites';
import { renderRecipeCard, renderRecipeDetail, renderRecipeList } from '../src/uiRenderer';
import { initApp, handleSearch, handleFilterChange, handleFavoriteToggle } from '../src/app';

describe('Search + Filter Integration', () => {
  it('should narrow results when combining ingredient search with cuisine filter', () => {
    // First search by ingredients
    const ingredientResults = searchByIngredients(recipes, ['tomato']);
    // Then filter by cuisine
    const filtered = filterByCuisine(ingredientResults, 'Italian');
    // All results should have tomato AND be Italian
    expect(filtered.length).toBeLessThanOrEqual(ingredientResults.length);
    filtered.forEach((r: Recipe) => {
      expect(r.cuisine).toBe('Italian');
      const names = r.ingredients.map((i) => i.name.toLowerCase());
      expect(names.some((n) => n.includes('tomato'))).toBe(true);
    });
  });

  it('should further narrow results when adding dietary filter on top of ingredient + cuisine', () => {
    const ingredientResults = searchByIngredients(recipes, ['garlic']);
    const cuisineFiltered = filterByCuisine(ingredientResults, 'Asian');
    const dietaryFiltered = filterByDietary(cuisineFiltered, 'vegetarian');
    expect(dietaryFiltered.length).toBeLessThanOrEqual(cuisineFiltered.length);
    dietaryFiltered.forEach((r: Recipe) => {
      expect(r.cuisine).toBe('Asian');
      expect(r.dietary).toContain('vegetarian');
    });
  });

  it('should produce the same results whether using applyFilters or chaining individual filters', () => {
    const filters: SearchFilters = {
      ingredients: ['garlic'],
      cuisine: 'Italian',
      dietary: 'vegetarian',
    };
    const combinedResult = applyFilters(recipes, filters);
    const chainedResult = filterByDietary(
      filterByCuisine(searchByIngredients(recipes, ['garlic']), 'Italian'),
      'vegetarian'
    );
    expect(combinedResult).toEqual(chainedResult);
  });
});

describe('Favorites + Recipe Data Integration', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should retrieve full recipe details for all favorited recipe IDs', () => {
    addFavorite(recipes[0].id);
    addFavorite(recipes[1].id);
    addFavorite(recipes[2].id);
    const favoriteIds = getFavorites();
    const favoriteRecipes = favoriteIds
      .map((id) => getRecipeById(id))
      .filter((r): r is Recipe => r !== undefined);
    expect(favoriteRecipes).toHaveLength(3);
    expect(favoriteRecipes[0].id).toBe(recipes[0].id);
  });

  it('should maintain favorites consistency after toggling multiple times', () => {
    const id = recipes[0].id;
    toggleFavorite(id); // add
    expect(isFavorite(id)).toBe(true);
    toggleFavorite(id); // remove
    expect(isFavorite(id)).toBe(false);
    toggleFavorite(id); // add again
    expect(isFavorite(id)).toBe(true);
    expect(getFavorites()).toContain(id);
  });

  it('should handle favoriting a recipe then searching - favorites persist through search', () => {
    addFavorite(recipes[0].id);
    const searchResults = searchByIngredients(recipes, ['chicken']);
    // Favorites should still be intact regardless of search
    expect(isFavorite(recipes[0].id)).toBe(true);
    expect(getFavorites()).toHaveLength(1);
  });
});

describe('UI + Data Integration', () => {
  it('should render cards for all recipes returned by a search', () => {
    const results = searchByIngredients(recipes, ['chicken']);
    const list = renderRecipeList(results);
    const cards = list.querySelectorAll('.recipe-card');
    expect(cards.length).toBe(results.length);
  });

  it('should render detail view with correct data from getRecipeById', () => {
    const recipe = getRecipeById(recipes[0].id);
    expect(recipe).toBeDefined();
    const detail = renderRecipeDetail(recipe!);
    expect(detail.querySelector('.detail-title')?.textContent).toBe(recipes[0].title);
    const ingredientItems = detail.querySelectorAll('.ingredient-item');
    expect(ingredientItems.length).toBe(recipes[0].ingredients.length);
  });

  it('should show favorite state on rendered recipe cards', () => {
    addFavorite(recipes[0].id);
    const card = renderRecipeCard(recipes[0]);
    const favBtn = card.querySelector('.favorite-btn');
    expect(favBtn?.classList.contains('active') || favBtn?.getAttribute('data-favorited') === 'true').toBe(true);
  });
});

describe('App Controller - missing DOM element', () => {
  beforeEach(() => {
    document.body.innerHTML = '<div id="app"></div>';
  });

  it('should not throw when initApp is called without recipe-list element', () => {
    expect(() => initApp()).not.toThrow();
    expect(document.querySelector('.recipe-card')).toBeNull();
  });

  it('should not throw when handleSearch is called without recipe-list element', () => {
    expect(() => handleSearch(['chicken'])).not.toThrow();
  });

  it('should not throw when handleFilterChange is called without recipe-list element', () => {
    expect(() => handleFilterChange({ ingredients: [], cuisine: 'Mexican' })).not.toThrow();
  });
});

describe('App Controller Integration', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="app">
        <input id="search-input" type="text" />
        <div id="cuisine-filter"></div>
        <div id="dietary-filter"></div>
        <div id="recipe-list"></div>
        <div id="recipe-detail" style="display:none"></div>
      </div>
    `;
  });

  it('should initialize the app and render all recipes on startup', () => {
    initApp();
    const recipeList = document.getElementById('recipe-list');
    const cards = recipeList?.querySelectorAll('.recipe-card');
    expect(cards?.length).toBeGreaterThanOrEqual(20);
  });

  it('should update displayed recipes when handleSearch is called with ingredients', () => {
    initApp();
    handleSearch(['chicken']);
    const recipeList = document.getElementById('recipe-list');
    const cards = recipeList?.querySelectorAll('.recipe-card');
    expect(cards).toBeDefined();
    expect(cards!.length).toBeGreaterThan(0);
    expect(cards!.length).toBeLessThan(recipes.length);
  });

  it('should update displayed recipes when handleFilterChange is called', () => {
    initApp();
    handleFilterChange({ ingredients: [], cuisine: 'Mexican' });
    const recipeList = document.getElementById('recipe-list');
    const cards = recipeList?.querySelectorAll('.recipe-card');
    expect(cards).toBeDefined();
    cards?.forEach((card) => {
      const cuisineEl = card.querySelector('.recipe-cuisine');
      expect(cuisineEl?.textContent).toContain('Mexican');
    });
  });

  it('should toggle favorite state when handleFavoriteToggle is called', () => {
    initApp();
    const recipeId = recipes[0].id;
    handleFavoriteToggle(recipeId);
    expect(isFavorite(recipeId)).toBe(true);
    handleFavoriteToggle(recipeId);
    expect(isFavorite(recipeId)).toBe(false);
  });
});
