import { Request, Response, NextFunction } from 'express';
import { chatWithAssistant } from '../services/recipeChat';
import type { ChatMessage } from '@recipe/shared';

export const chat = async (req: Request, res: Response, next: NextFunction) => {
  const { messages } = req.body as { messages?: ChatMessage[] };

  if (!Array.isArray(messages) || messages.length === 0) {
    res.status(400).json({ message: 'messages must be a non-empty array' });
    return;
  }

  try {
    const response = await chatWithAssistant(messages);
    res.json(response);
  } catch (err) {
    const e = err as Error;
    const msg = e.message ?? '';
    console.error('Gemini error:', msg);
    if (msg.includes('403') || msg.includes('PERMISSION_DENIED') || msg.includes('denied access')) {
      res.status(503).json({ message: "The AI service is currently unavailable due to a Google-side issue. Please try again later." });
      return;
    }
    if (msg.includes('429') || msg.includes('quota') || msg.includes('RESOURCE_EXHAUSTED')) {
      res.status(503).json({ message: "Google's AI service has hit its usage limit. Please try again later." });
      return;
    }
    res.status(503).json({ message: "Google's AI service is temporarily unavailable. Please try again later." });
  }
};
