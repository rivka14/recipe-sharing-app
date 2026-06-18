import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import toast from 'react-hot-toast';
import { getRecipeById, updateRecipe, type RecipeInput } from '../api/recipes';
import { useAuth } from '../hooks/useAuth';
import RecipeForm from '../components/recipe/RecipeForm';
import ErrorMessage from '../components/common/ErrorMessage';

const EditRecipe = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const [serverError, setServerError] = useState('');

  const { data: recipe, isLoading, error } = useQuery({
    queryKey: ['recipe', id],
    queryFn: () => getRecipeById(id!),
    enabled: !!id,
  });

  const mutation = useMutation({
    mutationFn: (data: Partial<RecipeInput>) => updateRecipe(id!, data),
    onSuccess: updated => {
      queryClient.setQueryData(['recipe', id], updated);
      queryClient.invalidateQueries({ queryKey: ['recipes'] });
      toast.success('Recipe updated');
      navigate(`/recipes/${id}`);
    },
    onError: (err: unknown) => {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      setServerError(msg ?? 'Something went wrong');
    },
  });

  if (isLoading) {
    return (
      <Container maxWidth="md" sx={{ py: 5 }}>
        <Skeleton width={200} height={50} />
        <Box sx={{ mt: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
          {Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} height={56} />)}
        </Box>
      </Container>
    );
  }

  if (error || !recipe) {
    return (
      <Container maxWidth="sm" sx={{ py: 8 }}>
        <ErrorMessage message="Recipe not found." />
      </Container>
    );
  }

  if (!user || user._id !== recipe.author._id) {
    return (
      <Container maxWidth="sm" sx={{ py: 8 }}>
        <ErrorMessage message="You don't have permission to edit this recipe." />
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3">Edit Recipe</Typography>
      </Box>
      <RecipeForm
        initial={recipe}
        onSubmit={data => { mutation.mutate(data); return Promise.resolve(); }}
        onCancel={() => navigate(`/recipes/${id}`)}
        loading={mutation.isPending}
        serverError={serverError}
      />
    </Container>
  );
};

export default EditRecipe;
