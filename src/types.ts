export interface Recipe {
  id: string;
  title: string;
  description: string;
  ingredients: Ingredient[];
  instructions: string[];
  cookingTime: number; // in minutes
  difficulty: 'easy' | 'medium' | 'hard';
  cuisine: CuisineType;
  dietary: DietaryPreference[];
  servings: number;
  imageUrl: string;
}

export interface Ingredient {
  name: string;
  amount: string;
  unit: string;
}

export type CuisineType = 'Italian' | 'Asian' | 'Mexican' | 'American';

export type DietaryPreference = 'vegetarian' | 'vegan' | 'gluten-free';

export interface SearchFilters {
  ingredients: string[];
  cuisine?: CuisineType;
  dietary?: DietaryPreference;
}

export interface AutocompleteSuggestion {
  ingredient: string;
  matchCount: number;
}
