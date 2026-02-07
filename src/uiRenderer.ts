import type { Recipe } from './types';
import { isFavorite } from './favorites';

/**
 * Renders a single recipe card element with title, description, image, cooking time,
 * difficulty badge, cuisine label, and favorite toggle button.
 * @param recipe - The recipe to render as a card
 * @returns An HTMLElement representing the recipe card
 */
export function renderRecipeCard(recipe: Recipe): HTMLElement {
  const card = document.createElement('div');
  card.className = 'recipe-card';
  card.dataset.recipeId = recipe.id;

  const image = document.createElement('div');
  image.className = 'recipe-image';
  image.style.backgroundImage = `url(${recipe.imageUrl})`;
  card.appendChild(image);

  const title = document.createElement('h3');
  title.className = 'recipe-title';
  title.textContent = recipe.title;
  card.appendChild(title);

  const description = document.createElement('p');
  description.className = 'recipe-description';
  description.textContent = recipe.description;
  card.appendChild(description);

  const cookingTime = document.createElement('span');
  cookingTime.className = 'recipe-cooking-time';
  cookingTime.textContent = `${recipe.cookingTime} min`;
  card.appendChild(cookingTime);

  const difficulty = document.createElement('span');
  difficulty.className = 'recipe-difficulty';
  difficulty.textContent = recipe.difficulty;
  card.appendChild(difficulty);

  const cuisine = document.createElement('span');
  cuisine.className = 'recipe-cuisine';
  cuisine.textContent = recipe.cuisine;
  card.appendChild(cuisine);

  const favBtn = document.createElement('button');
  favBtn.className = 'favorite-btn';
  const favorited = isFavorite(recipe.id);
  if (favorited) {
    favBtn.classList.add('active');
    favBtn.setAttribute('data-favorited', 'true');
  } else {
    favBtn.setAttribute('data-favorited', 'false');
  }
  favBtn.textContent = favorited ? 'Unfavorite' : 'Favorite';
  card.appendChild(favBtn);

  return card;
}

/**
 * Renders a detailed view of a recipe including full ingredient list, step-by-step
 * instructions, servings info, and dietary tags.
 * @param recipe - The recipe to render in detail view
 * @returns An HTMLElement representing the recipe detail view
 */
export function renderRecipeDetail(recipe: Recipe): HTMLElement {
  const detail = document.createElement('div');
  detail.className = 'recipe-detail';

  const title = document.createElement('h2');
  title.className = 'detail-title';
  title.textContent = recipe.title;
  detail.appendChild(title);

  const servings = document.createElement('p');
  servings.className = 'detail-servings';
  servings.textContent = `Servings: ${recipe.servings}`;
  detail.appendChild(servings);

  const ingredientsList = document.createElement('ul');
  ingredientsList.className = 'ingredients-list';
  for (const ingredient of recipe.ingredients) {
    const li = document.createElement('li');
    li.className = 'ingredient-item';
    li.textContent = `${ingredient.amount} ${ingredient.unit} ${ingredient.name}`;
    ingredientsList.appendChild(li);
  }
  detail.appendChild(ingredientsList);

  const instructionsList = document.createElement('ol');
  instructionsList.className = 'instructions-list';
  for (const step of recipe.instructions) {
    const li = document.createElement('li');
    li.className = 'instruction-step';
    li.textContent = step;
    instructionsList.appendChild(li);
  }
  detail.appendChild(instructionsList);

  const dietaryContainer = document.createElement('div');
  dietaryContainer.className = 'dietary-tags-container';
  for (const tag of recipe.dietary) {
    const span = document.createElement('span');
    span.className = 'dietary-tag';
    span.textContent = tag;
    dietaryContainer.appendChild(span);
  }
  detail.appendChild(dietaryContainer);

  return detail;
}

/**
 * Renders a grid list of recipe cards. Shows a "No recipes found" message when the list is empty.
 * @param recipes - Array of recipes to render as cards
 * @returns An HTMLElement containing the recipe card grid or empty state message
 */
export function renderRecipeList(recipes: Recipe[]): HTMLElement {
  const container = document.createElement('div');
  container.className = 'recipe-grid';

  if (recipes.length === 0) {
    const noResults = document.createElement('p');
    noResults.className = 'no-results';
    noResults.textContent = 'No recipes found';
    container.appendChild(noResults);
    return container;
  }

  for (const recipe of recipes) {
    const card = renderRecipeCard(recipe);
    container.appendChild(card);
  }

  return container;
}

/**
 * Renders a print-friendly version of a recipe without interactive elements.
 * @param recipe - The recipe to render for print
 * @returns An HTMLElement with the print-friendly recipe layout
 */
export function renderPrintView(recipe: Recipe): HTMLElement {
  const printView = document.createElement('div');
  printView.className = 'print-view';

  const title = document.createElement('h1');
  title.textContent = recipe.title;
  printView.appendChild(title);

  const description = document.createElement('p');
  description.textContent = recipe.description;
  printView.appendChild(description);

  const meta = document.createElement('p');
  meta.textContent = `Cooking Time: ${recipe.cookingTime} min | Servings: ${recipe.servings} | Difficulty: ${recipe.difficulty}`;
  printView.appendChild(meta);

  const ingredientsHeading = document.createElement('h2');
  ingredientsHeading.textContent = 'Ingredients';
  printView.appendChild(ingredientsHeading);

  const ingredientsList = document.createElement('ul');
  for (const ingredient of recipe.ingredients) {
    const li = document.createElement('li');
    li.className = 'print-ingredient';
    li.textContent = `${ingredient.amount} ${ingredient.unit} ${ingredient.name}`;
    ingredientsList.appendChild(li);
  }
  printView.appendChild(ingredientsList);

  const stepsHeading = document.createElement('h2');
  stepsHeading.textContent = 'Instructions';
  printView.appendChild(stepsHeading);

  const stepsList = document.createElement('ol');
  for (const step of recipe.instructions) {
    const li = document.createElement('li');
    li.className = 'print-step';
    li.textContent = step;
    stepsList.appendChild(li);
  }
  printView.appendChild(stepsList);

  return printView;
}
