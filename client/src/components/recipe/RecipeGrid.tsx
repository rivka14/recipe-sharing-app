import Grid from '@mui/material/Grid';
import Skeleton from '@mui/material/Skeleton';
import Box from '@mui/material/Box';
import type { Recipe } from '@recipe/shared';
import RecipeCard from './RecipeCard';

interface Props {
  recipes: Recipe[];
  currentUserId?: string;
  loading?: boolean;
}

const CardSkeleton = () => (
  <Box sx={{ borderRadius: 2, overflow: 'hidden' }}>
    <Skeleton variant="rectangular" sx={{ aspectRatio: '4/3', width: '100%' }} />
    <Box sx={{ p: 2 }}>
      <Skeleton width="80%" height={24} />
      <Skeleton width="40%" height={16} sx={{ mt: 0.5 }} />
      <Skeleton width="60%" height={16} sx={{ mt: 1 }} />
    </Box>
  </Box>
);

const RecipeGrid = ({ recipes, currentUserId, loading }: Props) => {
  if (loading) {
    return (
      <Grid container spacing={3}>
        {Array.from({ length: 6 }).map((_, i) => (
          <Grid item xs={12} sm={6} md={4} key={i}>
            <CardSkeleton />
          </Grid>
        ))}
      </Grid>
    );
  }

  return (
    <Grid container spacing={3}>
      {recipes.map(recipe => (
        <Grid item xs={12} sm={6} md={4} key={recipe._id}>
          <RecipeCard recipe={recipe} currentUserId={currentUserId} />
        </Grid>
      ))}
    </Grid>
  );
};

export default RecipeGrid;
