import { describe, it, expect, beforeEach } from 'vitest';
import {
  addFavorite,
  removeFavorite,
  getFavorites,
  isFavorite,
  toggleFavorite,
  clearFavorites,
} from '../src/favorites';

describe('Favorites System (localStorage)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  // --- Happy path ---

  it('should add a recipe ID to favorites', () => {
    addFavorite('recipe-1');
    expect(getFavorites()).toContain('recipe-1');
  });

  it('should remove a recipe ID from favorites', () => {
    addFavorite('recipe-1');
    addFavorite('recipe-2');
    removeFavorite('recipe-1');
    expect(getFavorites()).not.toContain('recipe-1');
    expect(getFavorites()).toContain('recipe-2');
  });

  it('should return true when checking a favorited recipe', () => {
    addFavorite('recipe-1');
    expect(isFavorite('recipe-1')).toBe(true);
  });

  it('should return false when checking a non-favorited recipe', () => {
    expect(isFavorite('recipe-999')).toBe(false);
  });

  it('should toggle a non-favorite recipe to favorite', () => {
    toggleFavorite('recipe-1');
    expect(isFavorite('recipe-1')).toBe(true);
  });

  it('should toggle a favorite recipe back to non-favorite', () => {
    addFavorite('recipe-1');
    toggleFavorite('recipe-1');
    expect(isFavorite('recipe-1')).toBe(false);
  });

  it('should persist favorites across getFavorites calls', () => {
    addFavorite('recipe-1');
    addFavorite('recipe-2');
    addFavorite('recipe-3');
    const favorites = getFavorites();
    expect(favorites).toHaveLength(3);
    expect(favorites).toEqual(expect.arrayContaining(['recipe-1', 'recipe-2', 'recipe-3']));
  });

  it('should clear all favorites when clearFavorites is called', () => {
    addFavorite('recipe-1');
    addFavorite('recipe-2');
    clearFavorites();
    expect(getFavorites()).toEqual([]);
  });

  // --- Edge cases ---

  it('should not add duplicate favorite entries', () => {
    addFavorite('recipe-1');
    addFavorite('recipe-1');
    addFavorite('recipe-1');
    expect(getFavorites().filter((id) => id === 'recipe-1')).toHaveLength(1);
  });

  it('should return an empty array when no favorites exist', () => {
    expect(getFavorites()).toEqual([]);
  });

  it('should handle removing a recipe that is not in favorites gracefully', () => {
    removeFavorite('non-existent');
    expect(getFavorites()).toEqual([]);
  });

  // --- localStorage persistence ---

  it('should store favorites in localStorage under the correct key', () => {
    addFavorite('recipe-1');
    const stored = localStorage.getItem('recipe-finder-favorites');
    expect(stored).not.toBeNull();
    const parsed = JSON.parse(stored!);
    expect(parsed).toContain('recipe-1');
  });
});
