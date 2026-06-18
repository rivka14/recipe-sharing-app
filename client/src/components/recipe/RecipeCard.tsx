import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PeopleIcon from '@mui/icons-material/People';
import type { Recipe } from '@recipe/shared';
import LikeButton from './LikeButton';

interface Props {
  recipe: Recipe;
  currentUserId?: string;
}

const gradients = [
  'linear-gradient(135deg, #FF5A36 0%, #FF9A6C 100%)',
  'linear-gradient(135deg, #2A1810 0%, #6B5C52 100%)',
  'linear-gradient(135deg, #FF9A6C 0%, #FFD4C2 100%)',
  'linear-gradient(135deg, #6B5C52 0%, #FF5A36 100%)',
];

const getGradient = (title: string) => gradients[title.charCodeAt(0) % gradients.length];

const RecipeCard = ({ recipe, currentUserId }: Props) => {
  const navigate = useNavigate();

  return (
    <Box
      onClick={() => navigate(`/recipes/${recipe._id}`)}
      sx={{
        borderRadius: 2,
        overflow: 'hidden',
        backgroundColor: 'background.paper',
        boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
        cursor: 'pointer',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        position: 'relative',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
        },
      }}
    >
      <Box sx={{ position: 'relative', aspectRatio: '4/3' }}>
        {recipe.image ? (
          <Box
            component="img"
            src={recipe.image}
            alt={recipe.title}
            sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        ) : (
          <Box
            sx={{
              width: '100%',
              height: '100%',
              background: getGradient(recipe.title),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Typography
              sx={{
                fontFamily: 'Fraunces, serif',
                fontSize: 64,
                fontWeight: 600,
                color: 'rgba(255,255,255,0.9)',
                textTransform: 'uppercase',
              }}
            >
              {recipe.title.charAt(0)}
            </Typography>
          </Box>
        )}

        <Box
          onClick={e => e.stopPropagation()}
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
            backdropFilter: 'blur(8px)',
            backgroundColor: 'rgba(255,255,255,0.7)',
            borderRadius: '50px',
          }}
        >
          <LikeButton recipeId={recipe._id} likes={recipe.likes} currentUserId={currentUserId} />
        </Box>
      </Box>

      <Box sx={{ p: 2 }}>
        <Typography
          variant="h6"
          sx={{
            fontFamily: 'Fraunces, serif',
            fontWeight: 600,
            fontSize: '1.05rem',
            overflow: 'hidden',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            mb: 0.5,
            lineHeight: 1.35,
          }}
        >
          {recipe.title}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 1.5, fontSize: '0.8rem' }}
        >
          by {recipe.author.username}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.4 }}>
            <AccessTimeIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
            <Typography variant="caption" color="text.secondary">
              {recipe.cookingTime}m
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.4 }}>
            <PeopleIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
            <Typography variant="caption" color="text.secondary">
              {recipe.servings}
            </Typography>
          </Box>
          <Chip
            label={recipe.difficulty}
            size="small"
            sx={{
              height: 20,
              fontSize: '0.7rem',
              textTransform: 'capitalize',
              backgroundColor:
                recipe.difficulty === 'easy'
                  ? 'rgba(76,175,80,0.12)'
                  : recipe.difficulty === 'medium'
                  ? 'rgba(255,152,0,0.12)'
                  : 'rgba(244,67,54,0.12)',
              color:
                recipe.difficulty === 'easy'
                  ? '#2e7d32'
                  : recipe.difficulty === 'medium'
                  ? '#e65100'
                  : '#c62828',
            }}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default RecipeCard;
