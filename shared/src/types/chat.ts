import type { GeneratedRecipe } from './recipe';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  recipe?: GeneratedRecipe | null;
  timestamp: number;
}

export interface ChatResponse {
  message: string;
  recipe: GeneratedRecipe | null;
}
