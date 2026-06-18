import { Navigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';
import RegisterForm from '../components/auth/RegisterForm';
import LoadingScreen from '../components/common/LoadingScreen';

const Register = () => {
  const { isAuthenticated, isLoading } = useSelector((state: RootState) => state.auth);

  if (isLoading) return <LoadingScreen />;
  if (isAuthenticated) return <Navigate to="/" replace />;

  return (
    <Container maxWidth="xs">
      <Box sx={{ pt: 8, pb: 6 }}>
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 4 },
            border: '1px solid',
            borderColor: 'rgba(0,0,0,0.08)',
          }}
        >
          <Typography variant="h4" sx={{ mb: 0.5 }}>
            Create account
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3.5 }}>
            Join Plates today
          </Typography>
          <RegisterForm />
        </Paper>
      </Box>
    </Container>
  );
};

export default Register;
