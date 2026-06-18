import { keyframes } from '@mui/material/styles';
import Box from '@mui/material/Box';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../../store';
import { openChat } from '../../store/chatSlice';

const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
`;

const FloatingAIButton = () => {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);
  const isOpen = useSelector((state: RootState) => state.chat.isOpen);

  if (!isAuthenticated || isOpen) return null;

  return (
    <Box
      component="button"
      onClick={() => dispatch(openChat())}
      aria-label="Open recipe assistant"
      sx={{
        position: 'fixed',
        bottom: 28,
        right: 28,
        zIndex: 1300,
        width: 60,
        height: 60,
        borderRadius: '50%',
        border: 'none',
        cursor: 'pointer',
        background: 'linear-gradient(135deg, #FF5A36 0%, #FF8B6B 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 20px rgba(255, 90, 54, 0.45)',
        animation: `${pulse} 2s ease-in-out infinite`,
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        '&:hover': {
          transform: 'scale(1.1)',
          boxShadow: '0 6px 28px rgba(255, 90, 54, 0.6)',
          animation: 'none',
        },
      }}
    >
      <AutoAwesomeIcon sx={{ color: '#fff', fontSize: 26 }} />
    </Box>
  );
};

export default FloatingAIButton;
