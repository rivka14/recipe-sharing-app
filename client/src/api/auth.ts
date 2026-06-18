import client from './client';
import type { UserPublic } from '@recipe/shared';

interface AuthResult {
  user: UserPublic;
}

export const login = async (email: string, password: string): Promise<AuthResult> => {
  const { data } = await client.post<AuthResult>('/auth/login', { email, password });
  return data;
};

export const register = async (
  username: string,
  email: string,
  password: string,
): Promise<AuthResult> => {
  const { data } = await client.post<AuthResult>('/auth/register', { username, email, password });
  return data;
};

export const logout = async (): Promise<void> => {
  await client.post('/auth/logout');
};

export const getMe = async (): Promise<AuthResult> => {
  const { data } = await client.get<AuthResult>('/auth/me');
  return data;
};
