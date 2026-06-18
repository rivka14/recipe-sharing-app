import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import type { ChatMessage as ChatMsg } from '@recipe/shared';
import RecipeCardInChat from './RecipeCardInChat';

interface Props {
  message: ChatMsg;
}

const ChatMessage = ({ message }: Props) => {
  const isUser = message.role === 'user';
  const time = new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: isUser ? 'flex-end' : 'flex-start',
        mb: 1.5,
      }}
    >
      <Box sx={{ maxWidth: '85%', position: 'relative' }}>
        <Box
          sx={{
            px: 1.5,
            py: 1,
            borderRadius: isUser ? '12px 12px 4px 12px' : '12px 12px 12px 4px',
            backgroundColor: isUser ? 'primary.main' : 'rgba(0,0,0,0.05)',
            color: isUser ? '#fff' : 'text.primary',
            '&:hover .timestamp': { opacity: 1 },
          }}
        >
          <Typography variant="body2" sx={{ lineHeight: 1.5, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
            {message.content}
          </Typography>

          <Typography
            className="timestamp"
            variant="caption"
            sx={{
              display: 'block',
              mt: 0.5,
              opacity: 0,
              transition: 'opacity 0.2s',
              color: isUser ? 'rgba(255,255,255,0.65)' : 'text.secondary',
              fontSize: '0.65rem',
              textAlign: isUser ? 'right' : 'left',
            }}
          >
            {time}
          </Typography>
        </Box>

        {message.recipe && <RecipeCardInChat recipe={message.recipe} />}
      </Box>
    </Box>
  );
};

export default ChatMessage;
