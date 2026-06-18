import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import type { AxiosError } from 'axios';
import type { AppDispatch } from '../store';
import { setUser, setLoading } from '../store/authSlice';
import { getMe } from '../api/auth';

const MAX_RETRIES = 5;
const RETRY_DELAY = 1000;

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const useCurrentUser = () => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    let cancelled = false;

    const tryGetMe = async (attempt = 0): Promise<void> => {
      try {
        const { user } = await getMe();
        if (!cancelled) dispatch(setUser(user));
      } catch (err) {
        const error = err as AxiosError;
        const status = error.response?.status ?? 0;
        if ((status === 0 || status >= 500) && attempt < MAX_RETRIES) {
          await sleep(RETRY_DELAY);
          if (!cancelled) await tryGetMe(attempt + 1);
        } else if (!cancelled) {
          dispatch(setLoading(false));
        }
      }
    };

    tryGetMe();
    return () => {
      cancelled = true;
    };
  }, [dispatch]);
};
