import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import type { RootState, AppDispatch } from '../store';
import { setUser, clearUser } from '../store/authSlice';
import {
  login as apiLogin,
  register as apiRegister,
  logout as apiLogout,
} from '../api/auth';

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { user, isAuthenticated, isLoading } = useSelector((state: RootState) => state.auth);

  const login = async (email: string, password: string) => {
    const { user: u } = await apiLogin(email, password);
    dispatch(setUser(u));
    navigate('/');
  };

  const register = async (username: string, email: string, password: string) => {
    const { user: u } = await apiRegister(username, email, password);
    dispatch(setUser(u));
    navigate('/');
  };

  const logout = async () => {
    await apiLogout();
    dispatch(clearUser());
    navigate('/login');
  };

  return { user, isAuthenticated, isLoading, login, register, logout };
};
