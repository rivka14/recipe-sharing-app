import CssBaseline from '@mui/material/CssBaseline';
import { GlobalStyles as MuiGlobalStyles } from '@mui/material';

export const GlobalStyles = () => (
  <>
    <CssBaseline />
    <MuiGlobalStyles
      styles={{
        '#root': {
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
        },
        a: {
          color: 'inherit',
          textDecoration: 'none',
        },
        img: {
          maxWidth: '100%',
          display: 'block',
        },
      }}
    />
  </>
);
