import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Skeleton from '@mui/material/Skeleton';
import { getAllRecipes, getMyLikes } from '../api/recipes';
import { useAuth } from '../hooks/useAuth';
import RecipeGrid from '../components/recipe/RecipeGrid';
import ErrorMessage from '../components/common/ErrorMessage';

const Profile = () => {
  const { userId } = useParams<{ userId: string }>();
  const { user: currentUser } = useAuth();
  const [tab, setTab] = useState(0);

  const isOwn = currentUser && currentUser._id === userId;

  const recipesQuery = useQuery({
    queryKey: ['recipes', { author: userId }],
    queryFn: () => getAllRecipes({ author: userId }),
    enabled: !!userId,
  });

  const likesQuery = useQuery({
    queryKey: ['my-likes'],
    queryFn: getMyLikes,
    enabled: !!isOwn,
  });

  const targetUsername =
    isOwn ? currentUser?.username : recipesQuery.data?.[0]?.author.username ?? 'User';

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <Box sx={{ mb: 4 }}>
        {recipesQuery.isLoading ? (
          <Skeleton width={200} height={56} />
        ) : (
          <Typography variant="h2">{targetUsername}</Typography>
        )}
      </Box>

      {isOwn && (
        <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 3 }}>
          <Tab label="Recipes" />
          <Tab label="Likes" />
        </Tabs>
      )}

      {tab === 0 && (
        <>
          {recipesQuery.error ? (
            <ErrorMessage message="Failed to load recipes." />
          ) : !recipesQuery.isLoading && recipesQuery.data?.length === 0 ? (
            <Typography color="text.secondary">No recipes yet.</Typography>
          ) : (
            <RecipeGrid
              recipes={recipesQuery.data ?? []}
              currentUserId={currentUser?._id}
              loading={recipesQuery.isLoading}
            />
          )}
        </>
      )}

      {tab === 1 && isOwn && (
        <>
          {likesQuery.error ? (
            <ErrorMessage message="Failed to load liked recipes." />
          ) : !likesQuery.isLoading && likesQuery.data?.length === 0 ? (
            <Typography color="text.secondary">No liked recipes yet.</Typography>
          ) : (
            <RecipeGrid
              recipes={likesQuery.data ?? []}
              currentUserId={currentUser?._id}
              loading={likesQuery.isLoading}
            />
          )}
        </>
      )}
    </Container>
  );
};

export default Profile;
