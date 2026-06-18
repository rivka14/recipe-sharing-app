import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import AddIcon from '@mui/icons-material/Add';

export interface IngredientRow {
  name: string;
  amount: number;
  unit: string;
}

const UNITS = ['g', 'kg', 'ml', 'l', 'tsp', 'tbsp', 'cup', 'piece'];

interface Props {
  value: IngredientRow[];
  onChange: (val: IngredientRow[]) => void;
}

const IngredientInput = ({ value, onChange }: Props) => {
  const update = (i: number, field: keyof IngredientRow, v: string | number) => {
    const next = value.map((row, idx) => (idx === i ? { ...row, [field]: v } : row));
    onChange(next);
  };

  const remove = (i: number) => onChange(value.filter((_, idx) => idx !== i));

  const add = () => onChange([...value, { name: '', amount: 1, unit: 'g' }]);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
      {value.map((row, i) => (
        <Box key={i} sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          <TextField
            size="small"
            placeholder="Ingredient"
            value={row.name}
            onChange={e => update(i, 'name', e.target.value)}
            sx={{ flex: 2 }}
          />
          <TextField
            size="small"
            type="number"
            placeholder="Amount"
            value={row.amount}
            onChange={e => update(i, 'amount', parseFloat(e.target.value) || 0)}
            inputProps={{ min: 0, step: 0.1 }}
            sx={{ flex: 1, minWidth: 80 }}
          />
          <Select
            size="small"
            value={row.unit}
            onChange={e => update(i, 'unit', e.target.value)}
            sx={{ flex: 1, minWidth: 80 }}
          >
            {UNITS.map(u => (
              <MenuItem key={u} value={u}>{u}</MenuItem>
            ))}
          </Select>
          <IconButton size="small" onClick={() => remove(i)} disabled={value.length === 1}>
            <DeleteOutlineIcon fontSize="small" />
          </IconButton>
        </Box>
      ))}
      <Button
        startIcon={<AddIcon />}
        size="small"
        variant="outlined"
        onClick={add}
        sx={{ alignSelf: 'flex-start', mt: 0.5 }}
      >
        Add ingredient
      </Button>
    </Box>
  );
};

export default IngredientInput;
