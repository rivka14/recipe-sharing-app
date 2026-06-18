import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { ThemeProvider } from '@mui/material/styles';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { Toaster } from 'react-hot-toast';
import { store } from './store';
import theme from './theme';
import { GlobalStyles } from './theme/GlobalStyles';
import App from './App';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: (failureCount, error) => {
        const e = error as AxiosError;
        const status = e.response?.status ?? 0;
        return (status === 0 || status >= 500) && failureCount < 10;
      },
      retryDelay: 1000,
      refetchOnWindowFocus: false,
    },
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider theme={theme}>
          <StyledThemeProvider theme={theme}>
            <GlobalStyles />
            <Toaster position="bottom-right" toastOptions={{ duration: 3000 }} />
            <App />
          </StyledThemeProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </Provider>
  </StrictMode>,
);
