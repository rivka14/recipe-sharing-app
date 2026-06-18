import { useState } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import type { Recipe, RecipeCategory } from '@recipe/shared';
import type { RecipeInput } from '../../api/recipes';
import IngredientInput, { type IngredientRow } from './IngredientInput';
import InstructionInput from './InstructionInput';
import ImageUpload from '../common/ImageUpload';

interface Props {
  initial?: Recipe;
  onSubmit: (data: RecipeInput) => Promise<void>;
  onCancel: () => void;
  loading: boolean;
  serverError?: string;
}

interface FormErrors {
  title?: string;
  description?: string;
  category?: string;
  cookingTime?: string;
  servings?: string;
  difficulty?: string;
  ingredients?: string;
  instructions?: string;
}

const CATEGORIES: RecipeCategory[] = ['breakfast', 'lunch', 'dinner', 'dessert', 'snack', 'drink'];

const RecipeForm = ({ initial, onSubmit, onCancel, loading, serverError }: Props) => {
  const [title, setTitle] = useState(initial?.title ?? '');
  const [description, setDescription] = useState(initial?.description ?? '');
  const [category, setCategory] = useState<RecipeCategory | ''>(initial?.category ?? '');
  const [cookingTime, setCookingTime] = useState<number>(initial?.cookingTime ?? 30);
  const [servings, setServings] = useState<number>(initial?.servings ?? 2);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard' | ''>(
    initial?.difficulty ?? '',
  );
  const [image, setImage] = useState(initial?.image ?? '');
  const [ingredients, setIngredients] = useState<IngredientRow[]>(
    initial?.ingredients ?? [{ name: '', amount: 1, unit: 'g' }],
  );
  const [instructions, setInstructions] = useState<string[]>(initial?.instructions ?? ['']);
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): boolean => {
    const e: FormErrors = {};
    if (!title.trim()) e.title = 'Title is required';
    if (!description.trim()) e.description = 'Description is required';
    if (!category) e.category = 'Category is required';
    if (!cookingTime || cookingTime < 1) e.cookingTime = 'Enter a valid time';
    if (!servings || servings < 1) e.servings = 'Enter a valid number';
    if (!difficulty) e.difficulty = 'Difficulty is required';
    if (ingredients.length === 0 || ingredients.some(i => !i.name.trim()))
      e.ingredients = 'All ingredients need a name';
    if (instructions.length === 0 || instructions.some(s => !s.trim()))
      e.instructions = 'All steps must have content';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    await onSubmit({
      title: title.trim(),
      description: description.trim(),
      category: category as RecipeCategory,
      cookingTime,
      servings,
      difficulty: difficulty as 'easy' | 'medium' | 'hard',
      image: image.trim() || undefined,
      ingredients,
      instructions: instructions.map(s => s.trim()),
    });
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <TextField
        label="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
        error={!!errors.title}
        helperText={errors.title}
        required
      />

      <TextField
        label="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
        multiline
        minRows={3}
        error={!!errors.description}
        helperText={errors.description}
        required
      />

      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <FormControl sx={{ flex: 1, minWidth: 160 }} error={!!errors.category}>
          <InputLabel>Category</InputLabel>
          <Select
            value={category}
            label="Category"
            onChange={e => setCategory(e.target.value as RecipeCategory)}
          >
            {CATEGORIES.map(c => (
              <MenuItem key={c} value={c} sx={{ textTransform: 'capitalize' }}>{c}</MenuItem>
            ))}
          </Select>
          {errors.category && <FormHelperText>{errors.category}</FormHelperText>}
        </FormControl>

        <FormControl sx={{ flex: 1, minWidth: 140 }} error={!!errors.difficulty}>
          <InputLabel>Difficulty</InputLabel>
          <Select
            value={difficulty}
            label="Difficulty"
            onChange={e => setDifficulty(e.target.value as 'easy' | 'medium' | 'hard')}
          >
            <MenuItem value="easy">Easy</MenuItem>
            <MenuItem value="medium">Medium</MenuItem>
            <MenuItem value="hard">Hard</MenuItem>
          </Select>
          {errors.difficulty && <FormHelperText>{errors.difficulty}</FormHelperText>}
        </FormControl>

        <TextField
          label="Cooking time (min)"
          type="number"
          value={cookingTime}
          onChange={e => setCookingTime(parseInt(e.target.value) || 0)}
          inputProps={{ min: 1 }}
          error={!!errors.cookingTime}
          helperText={errors.cookingTime}
          sx={{ flex: 1, minWidth: 140 }}
        />

        <TextField
          label="Servings"
          type="number"
          value={servings}
          onChange={e => setServings(parseInt(e.target.value) || 0)}
          inputProps={{ min: 1 }}
          error={!!errors.servings}
          helperText={errors.servings}
          sx={{ flex: 1, minWidth: 120 }}
        />
      </Box>

      <Box>
        <Typography variant="subtitle1" fontWeight={600} gutterBottom>
          Image (optional)
        </Typography>
        <ImageUpload value={image} onChange={(url) => setImage(url)} />
      </Box>

      <Box>
        <Typography variant="subtitle1" fontWeight={600} gutterBottom>
          Ingredients
        </Typography>
        <IngredientInput value={ingredients} onChange={setIngredients} />
        {errors.ingredients && (
          <Typography variant="caption" color="error" sx={{ mt: 0.5, display: 'block' }}>
            {errors.ingredients}
          </Typography>
        )}
      </Box>

      <Box>
        <Typography variant="subtitle1" fontWeight={600} gutterBottom>
          Instructions
        </Typography>
        <InstructionInput value={instructions} onChange={setInstructions} />
        {errors.instructions && (
          <Typography variant="caption" color="error" sx={{ mt: 0.5, display: 'block' }}>
            {errors.instructions}
          </Typography>
        )}
      </Box>

      {serverError && (
        <Typography color="error" variant="body2">
          {serverError}
        </Typography>
      )}

      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
        <Button variant="outlined" onClick={onCancel} disabled={loading}>
          Cancel
        </Button>
        <Button type="submit" variant="contained" disabled={loading}>
          {loading ? 'Saving...' : initial ? 'Save changes' : 'Create recipe'}
        </Button>
      </Box>
    </Box>
  );
};

export default RecipeForm;
