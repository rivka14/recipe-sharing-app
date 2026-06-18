import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import toast from 'react-hot-toast';
import { createRecipe, type RecipeInput } from '../api/recipes';
import RecipeForm from '../components/recipe/RecipeForm';

const CreateRecipe = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [serverError, setServerError] = useState('');

  const mutation = useMutation({
    mutationFn: createRecipe,
    onSuccess: recipe => {
      queryClient.invalidateQueries({ queryKey: ['recipes'] });
      toast.success('Recipe created');
      navigate(`/recipes/${recipe._id}`);
    },
    onError: (err: unknown) => {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      setServerError(msg ?? 'Something went wrong');
    },
  });

  const handleSubmit = async (data: RecipeInput) => {
    setServerError('');
    mutation.mutate(data);
  };

  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3">Create Recipe</Typography>
      </Box>
      <RecipeForm
        onSubmit={handleSubmit}
        onCancel={() => navigate('/')}
        loading={mutation.isPending}
        serverError={serverError}
      />
    </Container>
  );
};

export default CreateRecipe;
