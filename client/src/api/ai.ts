import client from './client';
import type { ChatMessage, ChatResponse } from '@recipe/shared';

export const sendChatMessage = async (messages: ChatMessage[]): Promise<ChatResponse> => {
  const { data } = await client.post<ChatResponse>('/ai/chat', { messages });
  return data;
};
