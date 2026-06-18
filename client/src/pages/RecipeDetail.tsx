import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import Skeleton from '@mui/material/Skeleton';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PeopleIcon from '@mui/icons-material/People';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import toast from 'react-hot-toast';
import { getRecipeById, deleteRecipe } from '../api/recipes';
import { useAuth } from '../hooks/useAuth';
import LikeButton from '../components/recipe/LikeButton';
import ErrorMessage from '../components/common/ErrorMessage';

const gradients = [
  'linear-gradient(135deg, #FF5A36 0%, #FF9A6C 100%)',
  'linear-gradient(135deg, #2A1810 0%, #6B5C52 100%)',
  'linear-gradient(135deg, #FF9A6C 0%, #FFD4C2 100%)',
];
const getGradient = (title: string) => gradients[title.charCodeAt(0) % gradients.length];

const RecipeDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const { data: recipe, isLoading, error } = useQuery({
    queryKey: ['recipe', id],
    queryFn: () => getRecipeById(id!),
    enabled: !!id,
  });

  const deleteMutation = useMutation({
    mutationFn: () => deleteRecipe(id!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['recipes'] });
      toast.success('Recipe deleted');
      navigate('/');
    },
    onError: () => toast.error('Failed to delete recipe'),
  });

  if (isLoading) {
    return (
      <Box>
        <Skeleton variant="rectangular" width="100%" height={400} />
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <Skeleton width="60%" height={60} />
          <Skeleton width="30%" height={24} sx={{ mt: 1 }} />
          <Skeleton width="50%" height={24} sx={{ mt: 2 }} />
        </Container>
      </Box>
    );
  }

  if (error || !recipe) {
    return (
      <Container maxWidth="sm" sx={{ py: 8 }}>
        <ErrorMessage message="Recipe not found." />
      </Container>
    );
  }

  const isOwner = user && user._id === recipe.author._id;

  return (
    <Box>
      <Box sx={{ width: '100%', height: 400, position: 'relative', overflow: 'hidden' }}>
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
                fontSize: 120,
                fontWeight: 600,
                color: 'rgba(255,255,255,0.9)',
                textTransform: 'uppercase',
              }}
            >
              {recipe.title.charAt(0)}
            </Typography>
          </Box>
        )}
      </Box>

      <Container maxWidth="lg" sx={{ py: 5 }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, mb: 2 }}>
          <Box sx={{ flex: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
              <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.8rem' } }}>
                {recipe.title}
              </Typography>
              {recipe.isAIGenerated && (
                <Chip
                  icon={<AutoAwesomeIcon sx={{ fontSize: 14 }} />}
                  label="AI"
                  size="small"
                  sx={{ height: 22, fontSize: '0.7rem' }}
                />
              )}
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              by{' '}
              <Link
                to={`/profile/${recipe.author._id}`}
                style={{ color: 'inherit', fontWeight: 500 }}
              >
                {recipe.author.username}
              </Link>
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <LikeButton recipeId={recipe._id} likes={recipe.likes} currentUserId={user?._id} />
            {isOwner && (
              <>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => navigate(`/recipes/${id}/edit`)}
                >
                  Edit
                </Button>
                <Button
                  variant="outlined"
                  color="error"
                  size="small"
                  onClick={() => setConfirmOpen(true)}
                >
                  Delete
                </Button>
              </>
            )}
          </Box>
        </Box>

        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <AccessTimeIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
            <Typography variant="body2" color="text.secondary">{recipe.cookingTime} min</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <PeopleIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
            <Typography variant="body2" color="text.secondary">{recipe.servings} servings</Typography>
          </Box>
          <Chip
            label={recipe.difficulty}
            size="small"
            sx={{ textTransform: 'capitalize' }}
          />
          <Chip
            label={recipe.category}
            size="small"
            variant="outlined"
            sx={{ textTransform: 'capitalize' }}
          />
        </Box>

        <Typography color="text.secondary" sx={{ mb: 4 }}>
          {recipe.description}
        </Typography>

        <Box sx={{ display: 'flex', gap: 5, flexDirection: { xs: 'column', md: 'row' } }}>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h5" sx={{ mb: 2 }}>Ingredients</Typography>
            <Box component="ul" sx={{ m: 0, pl: 2.5 }}>
              {recipe.ingredients.map((ing, i) => (
                <Box
                  key={i}
                  component="li"
                  sx={{ py: 0.5, borderBottom: '1px solid rgba(0,0,0,0.05)', '&:last-child': { borderBottom: 'none' } }}
                >
                  <Typography variant="body1">
                    <strong>{ing.amount} {ing.unit}</strong> {ing.name}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>

          <Box sx={{ flex: 2 }}>
            <Typography variant="h5" sx={{ mb: 2 }}>Instructions</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              {recipe.instructions.map((step, i) => (
                <Box key={i} sx={{ display: 'flex', gap: 2 }}>
                  <Typography
                    sx={{
                      minWidth: 32,
                      height: 32,
                      borderRadius: '50%',
                      backgroundColor: 'primary.main',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      fontSize: '0.875rem',
                      flexShrink: 0,
                      mt: 0.25,
                    }}
                  >
                    {i + 1}
                  </Typography>
                  <Typography variant="body1" sx={{ lineHeight: 1.7 }}>{step}</Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Container>

      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle>Delete recipe?</DialogTitle>
        <DialogContent>
          <Typography>This action cannot be undone.</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)}>Cancel</Button>
          <Button
            color="error"
            variant="contained"
            onClick={() => deleteMutation.mutate()}
            disabled={deleteMutation.isPending}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default RecipeDetail;
