import { useState, useRef, useEffect } from 'react';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import SendIcon from '@mui/icons-material/Send';

interface Props {
  onSend: (text: string) => void;
  isLoading: boolean;
  prefill?: string;
}

const ChatInput = ({ onSend, isLoading, prefill }: Props) => {
  const [value, setValue] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (prefill) {
      setValue(prefill);
      textareaRef.current?.focus();
    }
  }, [prefill]);

  const adjustHeight = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 96) + 'px';
  };

  const submit = () => {
    const text = value.trim();
    if (!text || isLoading) return;
    onSend(text);
    setValue('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <Box sx={{ borderTop: '1px solid rgba(0,0,0,0.08)', p: 1.5 }}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'flex-end',
          gap: 1,
          backgroundColor: 'rgba(0,0,0,0.04)',
          borderRadius: 2,
          px: 1.5,
          py: 1,
        }}
      >
        <Box
          component="textarea"
          ref={textareaRef}
          value={value}
          disabled={isLoading}
          onChange={e => {
            setValue(e.target.value);
            adjustHeight();
          }}
          onKeyDown={handleKeyDown}
          placeholder="Tell me what you have or what you're craving..."
          rows={1}
          sx={{
            flex: 1,
            border: 'none',
            outline: 'none',
            resize: 'none',
            background: 'transparent',
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.875rem',
            lineHeight: 1.5,
            color: 'text.primary',
            maxHeight: 96,
            overflow: 'auto',
            '&::placeholder': { color: 'text.secondary' },
            '&:disabled': { opacity: 0.5, cursor: 'not-allowed' },
          }}
        />
        <IconButton
          onClick={submit}
          disabled={!value.trim() || isLoading}
          size="small"
          sx={{ color: 'primary.main', flexShrink: 0 }}
          aria-label="Send"
        >
          <SendIcon fontSize="small" />
        </IconButton>
      </Box>

      {isLoading && (
        <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block', pl: 0.5 }}>
          AI is thinking...
        </Typography>
      )}
    </Box>
  );
};

export default ChatInput;
