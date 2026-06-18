import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import type { RecipeCategory } from '@recipe/shared';

const CATEGORIES: { label: string; value: RecipeCategory | '' }[] = [
  { label: 'All', value: '' },
  { label: 'Breakfast', value: 'breakfast' },
  { label: 'Lunch', value: 'lunch' },
  { label: 'Dinner', value: 'dinner' },
  { label: 'Dessert', value: 'dessert' },
  { label: 'Snack', value: 'snack' },
  { label: 'Drink', value: 'drink' },
];

interface Props {
  value: RecipeCategory | '';
  onChange: (val: RecipeCategory | '') => void;
}

const CategoryChips = ({ value, onChange }: Props) => (
  <Box
    sx={{
      display: 'flex',
      gap: 1,
      overflowX: 'auto',
      pb: 0.5,
      '&::-webkit-scrollbar': { display: 'none' },
      scrollbarWidth: 'none',
    }}
  >
    {CATEGORIES.map(cat => (
      <Chip
        key={cat.value}
        label={cat.label}
        onClick={() => onChange(cat.value)}
        variant={value === cat.value ? 'filled' : 'outlined'}
        color={value === cat.value ? 'primary' : 'default'}
        sx={{ flexShrink: 0 }}
      />
    ))}
  </Box>
);

export default CategoryChips;
