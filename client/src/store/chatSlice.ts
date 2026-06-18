import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ChatMessage } from '@recipe/shared';

const GREETING: ChatMessage = {
  role: 'assistant',
  content: "Hi! I'm your recipe assistant. Tell me what ingredients you have, what you're craving, or any dietary preferences - I'll suggest something delicious.",
  recipe: null,
  timestamp: Date.now(),
};

interface ChatState {
  isOpen: boolean;
  messages: ChatMessage[];
  isLoading: boolean;
}

const initialState: ChatState = {
  isOpen: false,
  messages: [],
  isLoading: false,
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    openChat(state) {
      state.isOpen = true;
      if (state.messages.length === 0) {
        state.messages = [{ ...GREETING, timestamp: Date.now() }];
      }
    },
    closeChat(state) {
      state.isOpen = false;
    },
    addMessage(state, action: PayloadAction<ChatMessage>) {
      state.messages.push(action.payload);
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload;
    },
    clearChat(state) {
      state.messages = [];
      state.isLoading = false;
    },
  },
});

export const { openChat, closeChat, addMessage, setLoading, clearChat } = chatSlice.actions;
export default chatSlice.reducer;
