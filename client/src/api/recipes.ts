import client from './client';
import type { Recipe } from '@recipe/shared';

export interface RecipeFilters {
  category?: string;
  author?: string;
  page?: number;
  limit?: number;
}

export interface RecipeInput {
  title: string;
  description: string;
  category: string;
  cookingTime: number;
  servings: number;
  difficulty: 'easy' | 'medium' | 'hard';
  image?: string;
  ingredients: { name: string; amount: number; unit: string }[];
  instructions: string[];
  isAIGenerated?: boolean;
}

export const getAllRecipes = async (filters: RecipeFilters = {}): Promise<Recipe[]> => {
  const { data } = await client.get<Recipe[]>('/recipes', { params: filters });
  return data;
};

export const getRecipeById = async (id: string): Promise<Recipe> => {
  const { data } = await client.get<Recipe>(`/recipes/${id}`);
  return data;
};

export const createRecipe = async (input: RecipeInput): Promise<Recipe> => {
  const { data } = await client.post<Recipe>('/recipes', input);
  return data;
};

export const updateRecipe = async (id: string, input: Partial<RecipeInput>): Promise<Recipe> => {
  const { data } = await client.put<Recipe>(`/recipes/${id}`, input);
  return data;
};

export const deleteRecipe = async (id: string): Promise<void> => {
  await client.delete(`/recipes/${id}`);
};

export const toggleLike = async (id: string): Promise<Recipe> => {
  const { data } = await client.post<Recipe>(`/recipes/${id}/like`);
  return data;
};

export const getMyLikes = async (): Promise<Recipe[]> => {
  const { data } = await client.get<Recipe[]>('/recipes/me/likes');
  return data;
};
