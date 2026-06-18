import { useRef, useState, DragEvent } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import CloseIcon from '@mui/icons-material/Close';
import { useMutation } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { uploadImage as uploadImageApi } from '../../api/upload';

interface Props {
  value: string;
  onChange: (url: string) => void;
}

const ImageUpload = ({ value, onChange }: Props) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState('');

  const { mutate, isPending } = useMutation({
    mutationFn: uploadImageApi,
    onSuccess: (data) => {
      onChange(data.url);
      setError('');
    },
    onError: (err: unknown) => {
      const axiosErr = err as AxiosError<{ message: string }>;
      const msg = axiosErr.response?.data?.message ?? (err instanceof Error ? err.message : 'Upload failed');
      setError(msg);
    },
  });

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('Only image files are allowed');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('File too large (max 5MB)');
      return;
    }
    setError('');
    mutate(file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(true);
  };

  const handleDragLeave = () => setDragging(false);

  const handleClick = () => inputRef.current?.click();

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    e.target.value = '';
  };

  return (
    <Box>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={handleInput}
      />

      {value ? (
        <Box
          sx={{
            position: 'relative',
            borderRadius: 2,
            overflow: 'hidden',
            maxWidth: 400,
            border: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Box
            component="img"
            src={value}
            alt="Recipe"
            sx={{
              width: '100%',
              aspectRatio: '16/9',
              objectFit: 'cover',
              display: 'block',
            }}
          />
          {isPending && (
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                bgcolor: 'rgba(0,0,0,0.45)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 1.5,
              }}
            >
              <CircularProgress size={20} sx={{ color: '#fff' }} />
              <Typography variant="body2" color="#fff">Uploading...</Typography>
            </Box>
          )}
          <Box
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              display: 'flex',
              gap: 1,
            }}
          >
            <Button
              size="small"
              variant="contained"
              onClick={handleClick}
              disabled={isPending}
              sx={{ fontSize: 12, py: 0.5, px: 1.5 }}
            >
              Change
            </Button>
            <IconButton
              size="small"
              onClick={() => onChange('')}
              disabled={isPending}
              sx={{
                bgcolor: 'rgba(0,0,0,0.5)',
                color: '#fff',
                '&:hover': { bgcolor: 'rgba(0,0,0,0.7)' },
                width: 28,
                height: 28,
              }}
            >
              <CloseIcon sx={{ fontSize: 16 }} />
            </IconButton>
          </Box>
        </Box>
      ) : (
        <Box
          onClick={handleClick}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          sx={{
            border: '2px dashed',
            borderColor: dragging ? 'primary.main' : 'divider',
            borderRadius: 2,
            p: 4,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 1,
            cursor: 'pointer',
            bgcolor: dragging ? 'rgba(255,90,54,0.04)' : '#FFFFFF',
            transition: 'border-color 0.2s, background-color 0.2s',
            maxWidth: 400,
            position: 'relative',
            '&:hover': {
              borderColor: 'primary.light',
              bgcolor: 'rgba(255,90,54,0.04)',
            },
          }}
        >
          {isPending ? (
            <>
              <CircularProgress size={28} color="primary" />
              <Typography variant="body2" color="text.secondary">Uploading...</Typography>
            </>
          ) : (
            <>
              <CloudUploadIcon sx={{ fontSize: 36, color: 'primary.main', opacity: 0.8 }} />
              <Typography variant="body2" fontWeight={500}>Click or drag an image here</Typography>
              <Typography variant="caption" color="text.secondary">PNG, JPG, WEBP up to 5MB</Typography>
            </>
          )}
        </Box>
      )}

      {error && (
        <Typography variant="caption" color="error" sx={{ mt: 0.75, display: 'block' }}>
          {error}
        </Typography>
      )}
    </Box>
  );
};

export default ImageUpload;
