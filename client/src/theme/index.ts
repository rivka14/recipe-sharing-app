import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#FF5A36',
      dark: '#E04420',
      light: '#FF7A5C',
    },
    secondary: {
      main: '#2A1810',
    },
    background: {
      default: '#FFF8F1',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#2A1810',
      secondary: '#6B5C52',
    },
  },
  typography: {
    fontFamily: 'Inter, sans-serif',
    h1: { fontFamily: 'Fraunces, serif', fontWeight: 600, lineHeight: 1.2 },
    h2: { fontFamily: 'Fraunces, serif', fontWeight: 600, lineHeight: 1.25 },
    h3: { fontFamily: 'Fraunces, serif', fontWeight: 500, lineHeight: 1.3 },
    h4: { fontFamily: 'Fraunces, serif', fontWeight: 500, lineHeight: 1.35 },
    h5: { fontFamily: 'Fraunces, serif', fontWeight: 500, lineHeight: 1.4 },
    h6: { fontFamily: 'Fraunces, serif', fontWeight: 500, lineHeight: 1.4 },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 8,
          fontWeight: 500,
          padding: '8px 20px',
        },
        contained: {
          boxShadow: '0 2px 8px rgba(255, 90, 54, 0.25)',
          '&:hover': {
            boxShadow: '0 4px 16px rgba(255, 90, 54, 0.35)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
      },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
            backgroundColor: '#FFFFFF',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          borderRadius: 10,
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          marginTop: 4,
        },
      },
    },
  },
});

export default theme;
