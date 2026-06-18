import jwt from 'jsonwebtoken';

const secret = () => {
  const s = process.env.JWT_SECRET;
  if (!s) throw new Error('JWT_SECRET is not defined');
  return s;
};

export const signToken = (userId: string) =>
  jwt.sign({ userId }, secret(), { expiresIn: '7d' });

export const verifyToken = (token: string) =>
  jwt.verify(token, secret()) as { userId: string };
