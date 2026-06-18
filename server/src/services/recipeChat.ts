import { GoogleGenerativeAI } from '@google/generative-ai';
import type { ChatMessage, ChatResponse, GeneratedRecipe } from '@recipe/shared';

const SYSTEM_PROMPT = `You are a friendly recipe assistant for a recipe-sharing platform.
- Help users find recipes based on ingredients, preferences, dietary restrictions, time, and mood
- When you propose a recipe, ALWAYS include a structured recipe object
- Keep messages short and warm (2-3 sentences max before the recipe)
- If asked something unrelated to food/recipes, kindly redirect: "I'm here to help with recipes. Want me to suggest something to cook?"
- Always respond in JSON matching this exact schema:
{
  "message": "your conversational reply",
  "recipe": null OR {
    "title": string,
    "description": string,
    "ingredients": [{ "name": string, "amount": number, "unit": string }],
    "instructions": string[],
    "cookingTime": number (minutes),
    "servings": number,
    "difficulty": "easy" | "medium" | "hard",
    "category": "breakfast" | "lunch" | "dinner" | "dessert" | "snack" | "drink"
  }
}`;

function isGeneratedRecipe(obj: unknown): obj is GeneratedRecipe {
  if (!obj || typeof obj !== 'object') return false;
  const r = obj as Record<string, unknown>;
  return (
    typeof r.title === 'string' &&
    typeof r.description === 'string' &&
    Array.isArray(r.ingredients) &&
    Array.isArray(r.instructions) &&
    typeof r.cookingTime === 'number' &&
    typeof r.servings === 'number' &&
    ['easy', 'medium', 'hard'].includes(r.difficulty as string) &&
    ['breakfast', 'lunch', 'dinner', 'dessert', 'snack', 'drink'].includes(r.category as string)
  );
}

export async function chatWithAssistant(messages: ChatMessage[]): Promise<ChatResponse> {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

  const model = genAI.getGenerativeModel({
    model: 'gemini-2.5-flash',
    systemInstruction: SYSTEM_PROMPT,
  });

  // Build history: everything except the last message.
  // Gemini requires history to start with a user turn and alternate user/model.
  const rawHistory = messages.slice(0, -1).map(m => ({
    role: m.role === 'assistant' ? 'model' : ('user' as 'user' | 'model'),
    parts: [{ text: m.content }],
  }));

  // Drop any leading model turns — Gemini rejects history that starts with model.
  const startIdx = rawHistory.findIndex(m => m.role === 'user');
  const history = startIdx === -1 ? [] : rawHistory.slice(startIdx);

  const lastMessage = messages[messages.length - 1];

  const chat = model.startChat({
    history,
    generationConfig: {
      responseMimeType: 'application/json',
    },
  });

  const result = await chat.sendMessage(lastMessage.content);
  const text = result.response.text();

  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error('Gemini returned invalid JSON');
  }

  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Unexpected response shape from Gemini');
  }

  const data = parsed as Record<string, unknown>;

  if (typeof data.message !== 'string') {
    throw new Error('Missing message field in Gemini response');
  }

  const recipe = data.recipe != null ? (isGeneratedRecipe(data.recipe) ? data.recipe : null) : null;

  return { message: data.message, recipe };
}
