import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Collapse from '@mui/material/Collapse';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PeopleIcon from '@mui/icons-material/People';
import CheckIcon from '@mui/icons-material/Check';
import toast from 'react-hot-toast';
import type { GeneratedRecipe } from '@recipe/shared';
import { createRecipe } from '../../api/recipes';

interface Props {
  recipe: GeneratedRecipe;
}

const RecipeCardInChat = ({ recipe }: Props) => {
  const [showIngredients, setShowIngredients] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);
  const [saved, setSaved] = useState(false);

  const { mutate, isPending } = useMutation({
    mutationFn: () =>
      createRecipe({
        title: recipe.title,
        description: recipe.description,
        ingredients: recipe.ingredients,
        instructions: recipe.instructions,
        cookingTime: recipe.cookingTime,
        servings: recipe.servings,
        difficulty: recipe.difficulty,
        category: recipe.category,
        isAIGenerated: true,
      }),
    onSuccess: () => {
      setSaved(true);
    },
    onError: () => {
      toast.error('Failed to save recipe. Try again.', {
        duration: 4000,
      });
    },
  });

  return (
    <Box
      sx={{
        mt: 1.5,
        borderRadius: 2,
        border: '1px solid rgba(255,90,54,0.2)',
        backgroundColor: 'rgba(255,248,241,0.8)',
        overflow: 'hidden',
      }}
    >
      <Box sx={{ p: 1.5, borderBottom: '1px solid rgba(255,90,54,0.1)' }}>
        <Typography
          sx={{
            fontFamily: 'Fraunces, serif',
            fontWeight: 600,
            fontSize: '1rem',
            color: 'text.primary',
            mb: 0.75,
          }}
        >
          {recipe.title}
        </Typography>

        <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.4 }}>
            <AccessTimeIcon sx={{ fontSize: 13, color: 'text.secondary' }} />
            <Typography variant="caption" color="text.secondary">
              {recipe.cookingTime}m
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.4 }}>
            <PeopleIcon sx={{ fontSize: 13, color: 'text.secondary' }} />
            <Typography variant="caption" color="text.secondary">
              {recipe.servings} servings
            </Typography>
          </Box>
          <Typography
            variant="caption"
            sx={{
              textTransform: 'capitalize',
              color:
                recipe.difficulty === 'easy'
                  ? '#2e7d32'
                  : recipe.difficulty === 'medium'
                  ? '#e65100'
                  : '#c62828',
              fontWeight: 500,
            }}
          >
            {recipe.difficulty}
          </Typography>
        </Box>
      </Box>

      <Box sx={{ px: 1.5, pt: 1 }}>
        <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
          <Button
            size="small"
            variant="text"
            onClick={() => setShowIngredients(v => !v)}
            sx={{ fontSize: '0.75rem', p: '2px 8px', minWidth: 0, color: 'primary.main' }}
          >
            {showIngredients ? 'Hide' : 'Show'} ingredients
          </Button>
          <Button
            size="small"
            variant="text"
            onClick={() => setShowInstructions(v => !v)}
            sx={{ fontSize: '0.75rem', p: '2px 8px', minWidth: 0, color: 'primary.main' }}
          >
            {showInstructions ? 'Hide' : 'Show'} instructions
          </Button>
        </Box>

        <Collapse in={showIngredients}>
          <Box sx={{ mb: 1 }}>
            {recipe.ingredients.map((ing, i) => (
              <Typography key={i} variant="caption" display="block" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                {ing.amount} {ing.unit} {ing.name}
              </Typography>
            ))}
          </Box>
        </Collapse>

        <Collapse in={showInstructions}>
          <Box sx={{ mb: 1 }}>
            {recipe.instructions.map((step, i) => (
              <Typography key={i} variant="caption" display="block" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                {i + 1}. {step}
              </Typography>
            ))}
          </Box>
        </Collapse>
      </Box>

      <Box sx={{ px: 1.5, pb: 1.5 }}>
        <Button
          fullWidth
          variant="contained"
          size="small"
          disabled={isPending || saved}
          onClick={() => mutate()}
          startIcon={saved ? <CheckIcon /> : undefined}
          sx={{ fontSize: '0.8rem' }}
        >
          {saved ? 'Saved' : isPending ? 'Saving...' : 'Save Recipe'}
        </Button>
      </Box>
    </Box>
  );
};

export default RecipeCardInChat;
