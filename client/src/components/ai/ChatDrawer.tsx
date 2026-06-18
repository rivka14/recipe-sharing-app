import { useEffect, useRef, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useDispatch, useSelector } from 'react-redux';
import Drawer from '@mui/material/Drawer';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import CloseIcon from '@mui/icons-material/Close';
import type { RootState } from '../../store';
import { closeChat, addMessage, setLoading } from '../../store/chatSlice';
import { sendChatMessage } from '../../api/ai';
import type { ChatMessage } from '@recipe/shared';
import ChatMsg from './ChatMessage';
import ChatInput from './ChatInput';
import SuggestedPrompts from './SuggestedPrompts';

const TypingIndicator = () => (
  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, px: 2, py: 1 }}>
    {[0, 1, 2].map(i => (
      <Box
        key={i}
        sx={{
          width: 7,
          height: 7,
          borderRadius: '50%',
          backgroundColor: 'text.secondary',
          opacity: 0.5,
          animation: 'bounce 1s ease-in-out infinite',
          animationDelay: `${i * 0.15}s`,
          '@keyframes bounce': {
            '0%, 100%': { transform: 'translateY(0)' },
            '50%': { transform: 'translateY(-5px)' },
          },
        }}
      />
    ))}
  </Box>
);

const ChatDrawer = () => {
  const dispatch = useDispatch();
  const { isOpen, messages, isLoading } = useSelector((state: RootState) => state.chat);
  const bottomRef = useRef<HTMLDivElement>(null);
  const [prefill, setPrefill] = useState<string | undefined>();

  const hasUserMessages = messages.some(m => m.role === 'user');

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const { mutate } = useMutation({
    mutationFn: (msgs: ChatMessage[]) => sendChatMessage(msgs),
    onSuccess: (data) => {
      dispatch(
        addMessage({
          role: 'assistant',
          content: data.message,
          recipe: data.recipe,
          timestamp: Date.now(),
        })
      );
      dispatch(setLoading(false));
    },
    onError: (err) => {
      const content = (err as { response?: { data?: { message?: string } } })?.response?.data?.message
        ?? 'The AI assistant is temporarily unavailable. Please try again later.';
      dispatch(addMessage({ role: 'assistant', content, recipe: null, timestamp: Date.now() }));
      dispatch(setLoading(false));
    },
  });

  const handleSend = (text: string) => {
    setPrefill(undefined);
    const userMsg: ChatMessage = { role: 'user', content: text, recipe: null, timestamp: Date.now() };
    dispatch(addMessage(userMsg));
    dispatch(setLoading(true));

    const history = [...messages, userMsg]
      .filter(m => m.role === 'user' || m.role === 'assistant')
      .slice(-10);

    mutate(history);
  };

  const handlePromptSelect = (prompt: string) => {
    setPrefill(prompt);
  };

  return (
    <Drawer
      anchor="right"
      open={isOpen}
      onClose={() => dispatch(closeChat())}
      PaperProps={{
        sx: {
          width: { xs: '100%', sm: 420 },
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: 'background.paper',
        },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          px: 2,
          py: 1.5,
          borderBottom: '1px solid rgba(0,0,0,0.08)',
          background: 'linear-gradient(135deg, rgba(255,90,54,0.06) 0%, rgba(255,139,107,0.04) 100%)',
        }}
      >
        <AutoAwesomeIcon sx={{ color: 'primary.main', fontSize: 22 }} />
        <Typography variant="h6" sx={{ flex: 1, fontFamily: 'Fraunces, serif', fontWeight: 600, fontSize: '1.1rem' }}>
          Recipe Assistant
        </Typography>
        <IconButton onClick={() => dispatch(closeChat())} size="small" aria-label="Close chat">
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>

      <Box sx={{ flex: 1, overflowY: 'auto', px: 2, py: 2 }}>
        {messages.map((msg, i) => (
          <ChatMsg key={i} message={msg} />
        ))}
        {isLoading && <TypingIndicator />}
        <div ref={bottomRef} />
      </Box>

      {!hasUserMessages && !isLoading && (
        <SuggestedPrompts onSelect={handlePromptSelect} />
      )}

      <ChatInput onSend={handleSend} isLoading={isLoading} prefill={prefill} />
    </Drawer>
  );
};

export default ChatDrawer;
