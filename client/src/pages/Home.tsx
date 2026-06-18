import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import SearchIcon from '@mui/icons-material/Search';
import type { AxiosError } from 'axios';
import { getAllRecipes } from '../api/recipes';
import type { RecipeCategory } from '@recipe/shared';
import { useAuth } from '../hooks/useAuth';
import CategoryChips from '../components/recipe/CategoryChips';
import RecipeGrid from '../components/recipe/RecipeGrid';
import ErrorMessage from '../components/common/ErrorMessage';

const Home = () => {
  const { user } = useAuth();
  const [category, setCategory] = useState<RecipeCategory | ''>('');
  const [search, setSearch] = useState('');

  const { data: recipes, isLoading, error } = useQuery({
    queryKey: ['recipes', { category }],
    queryFn: () => getAllRecipes({ category: category || undefined }),
  });

  const axiosError = error as AxiosError | null;
  const isServerUnavailable = !!error && (
    !axiosError?.response || axiosError.response.status >= 500
  );

  const filtered = recipes?.filter(r =>
    search.trim() ? r.title.toLowerCase().includes(search.toLowerCase()) : true,
  );

  return (
    <Box>
      {/* Hero */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #FFF1E8 0%, #FFE0D0 100%)',
          py: { xs: 6, md: 10 },
          px: 2,
          textAlign: 'center',
        }}
      >
        <Typography
          variant="h1"
          sx={{ fontSize: { xs: '2.2rem', md: '3.5rem' }, mb: 1.5 }}
        >
          Discover Recipes
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, mb: 4 }}>
          Cook something new today
        </Typography>
        <Box sx={{ maxWidth: 480, mx: 'auto' }}>
          <TextField
            fullWidth
            placeholder="Search recipes..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: 'text.secondary' }} />
                </InputAdornment>
              ),
            }}
            sx={{ backgroundColor: 'background.paper', borderRadius: 2 }}
          />
        </Box>
      </Box>

      <Container maxWidth="lg" sx={{ py: 5 }}>
        <Box sx={{ mb: 3 }}>
          <CategoryChips value={category} onChange={setCategory} />
        </Box>

        {error && !isServerUnavailable ? (
          <ErrorMessage message="Failed to load recipes." />
        ) : !isLoading && !isServerUnavailable && filtered?.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 10 }}>
            <Typography variant="h5" color="text.secondary" gutterBottom>
              No recipes yet.
            </Typography>
            <Typography color="text.secondary">Be the first to share one!</Typography>
          </Box>
        ) : (
          <RecipeGrid
            recipes={filtered ?? []}
            currentUserId={user?._id}
            loading={isLoading || isServerUnavailable}
          />
        )}
      </Container>
    </Box>
  );
};

export default Home;
