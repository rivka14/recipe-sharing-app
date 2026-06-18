import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import AddIcon from '@mui/icons-material/Add';

interface Props {
  value: string[];
  onChange: (val: string[]) => void;
}

const InstructionInput = ({ value, onChange }: Props) => {
  const update = (i: number, text: string) => {
    onChange(value.map((s, idx) => (idx === i ? text : s)));
  };

  const remove = (i: number) => onChange(value.filter((_, idx) => idx !== i));

  const moveUp = (i: number) => {
    if (i === 0) return;
    const next = [...value];
    [next[i - 1], next[i]] = [next[i], next[i - 1]];
    onChange(next);
  };

  const moveDown = (i: number) => {
    if (i === value.length - 1) return;
    const next = [...value];
    [next[i], next[i + 1]] = [next[i + 1], next[i]];
    onChange(next);
  };

  const add = () => onChange([...value, '']);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
      {value.map((step, i) => (
        <Box key={i} sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}>
          <Typography
            sx={{
              minWidth: 28,
              height: 36,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 600,
              color: 'primary.main',
              fontFamily: 'Fraunces, serif',
              fontSize: '1rem',
              mt: '4px',
            }}
          >
            {i + 1}
          </Typography>
          <TextField
            multiline
            minRows={2}
            size="small"
            placeholder={`Step ${i + 1}`}
            value={step}
            onChange={e => update(i, e.target.value)}
            sx={{ flex: 1 }}
          />
          <Box sx={{ display: 'flex', flexDirection: 'column' }}>
            <IconButton size="small" onClick={() => moveUp(i)} disabled={i === 0}>
              <KeyboardArrowUpIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" onClick={() => moveDown(i)} disabled={i === value.length - 1}>
              <KeyboardArrowDownIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" onClick={() => remove(i)} disabled={value.length === 1}>
              <DeleteOutlineIcon fontSize="small" />
            </IconButton>
          </Box>
        </Box>
      ))}
      <Button
        startIcon={<AddIcon />}
        size="small"
        variant="outlined"
        onClick={add}
        sx={{ alignSelf: 'flex-start', mt: 0.5 }}
      >
        Add step
      </Button>
    </Box>
  );
};

export default InstructionInput;
