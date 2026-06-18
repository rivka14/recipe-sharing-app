import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';

const PROMPTS = [
  'What can I make with chicken and rice?',
  'Quick vegan dinner ideas',
  'Something sweet for dessert',
  'Light breakfast under 15 minutes',
];

interface Props {
  onSelect: (prompt: string) => void;
}

const SuggestedPrompts = ({ onSelect }: Props) => (
  <Box sx={{ px: 2, pb: 1.5, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
    {PROMPTS.map(p => (
      <Chip
        key={p}
        label={p}
        size="small"
        onClick={() => onSelect(p)}
        sx={{
          cursor: 'pointer',
          fontSize: '0.75rem',
          borderColor: 'primary.light',
          color: 'primary.main',
          '&:hover': { backgroundColor: 'rgba(255,90,54,0.08)' },
        }}
        variant="outlined"
      />
    ))}
  </Box>
);

export default SuggestedPrompts;
