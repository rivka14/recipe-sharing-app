import Alert from '@mui/material/Alert';

interface Props {
  message: string;
}

const ErrorMessage = ({ message }: Props) => (
  <Alert severity="error" sx={{ borderRadius: 2 }}>
    {message}
  </Alert>
);

export default ErrorMessage;
