import { UserPublic } from './user';

export interface Ingredient {
  name: string;
  amount: number;
  unit: string;
}

export type RecipeCategory = 'breakfast' | 'lunch' | 'dinner' | 'dessert' | 'snack' | 'drink';

export interface Recipe {
  _id: string;
  title: string;
  description: string;
  ingredients: Ingredient[];
  instructions: string[];
  image?: string;
  cookingTime: number;
  servings: number;
  difficulty: 'easy' | 'medium' | 'hard';
  category: RecipeCategory;
  author: UserPublic;
  likes: string[];
  isAIGenerated: boolean;
  createdAt: string;
  updatedAt: string;
}

export type GeneratedRecipe = Pick<Recipe, 'title' | 'description' | 'ingredients' | 'instructions' | 'cookingTime' | 'servings' | 'difficulty' | 'category'>;
