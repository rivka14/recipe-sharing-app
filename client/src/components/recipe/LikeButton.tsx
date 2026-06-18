import { useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import toast from 'react-hot-toast';
import { toggleLike } from '../../api/recipes';
import type { Recipe } from '@recipe/shared';

interface Props {
  recipeId: string;
  likes: string[];
  currentUserId?: string;
}

const LikeButton = ({ recipeId, likes, currentUserId }: Props) => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const liked = !!currentUserId && likes.includes(currentUserId);

  const mutation = useMutation({
    mutationFn: () => toggleLike(recipeId),
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: ['recipe', recipeId] });

      const prev = queryClient.getQueryData<Recipe>(['recipe', recipeId]);

      if (prev) {
        const nextLikes = liked
          ? prev.likes.filter(id => id !== currentUserId)
          : [...prev.likes, currentUserId!];
        queryClient.setQueryData(['recipe', recipeId], { ...prev, likes: nextLikes });
      }

      // Also update in the list caches
      queryClient.setQueriesData<Recipe[]>({ queryKey: ['recipes'] }, old => {
        if (!old) return old;
        return old.map(r => {
          if (r._id !== recipeId) return r;
          const nextLikes = liked
            ? r.likes.filter(id => id !== currentUserId)
            : [...r.likes, currentUserId!];
          return { ...r, likes: nextLikes };
        });
      });

      return { prev };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.prev) {
        queryClient.setQueryData(['recipe', recipeId], ctx.prev);
      }
      queryClient.invalidateQueries({ queryKey: ['recipes'] });
      toast.error('Failed to update like');
    },
    onSuccess: data => {
      queryClient.setQueryData(['recipe', recipeId], data);
      queryClient.invalidateQueries({ queryKey: ['my-likes'] });
    },
  });

  const handleClick = () => {
    if (!currentUserId) {
      navigate('/login');
      return;
    }
    mutation.mutate();
  };

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', px: 0.5 }}>
      <IconButton
        size="small"
        onClick={handleClick}
        disabled={mutation.isPending}
        sx={{ p: 0.5 }}
      >
        {liked ? (
          <FavoriteIcon sx={{ fontSize: 18, color: '#e53935' }} />
        ) : (
          <FavoriteBorderIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
        )}
      </IconButton>
      {likes.length > 0 && (
        <Typography variant="caption" sx={{ color: 'text.secondary', mr: 0.5 }}>
          {likes.length}
        </Typography>
      )}
    </Box>
  );
};

export default LikeButton;
