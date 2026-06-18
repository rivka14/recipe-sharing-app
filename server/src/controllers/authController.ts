import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import User from '../models/User';
import { signToken } from '../utils/jwt';

const cookieOpts = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: (process.env.NODE_ENV === 'production' ? 'none' : 'lax') as 'none' | 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

export const register = async (req: Request, res: Response) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    res.status(400).json({ message: 'Username, email and password are required' });
    return;
  }
  if (username.length < 3) {
    res.status(400).json({ message: 'Username must be at least 3 characters' });
    return;
  }
  if (password.length < 6) {
    res.status(400).json({ message: 'Password must be at least 6 characters' });
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    res.status(400).json({ message: 'Invalid email' });
    return;
  }

  const existing = await User.findOne({ $or: [{ email }, { username }] });
  if (existing) {
    res.status(400).json({ message: 'Username or email already taken' });
    return;
  }

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ username, email, password: hashed });
  const token = signToken(user._id.toString());

  res.cookie('token', token, cookieOpts);
  res.status(201).json({ user: { _id: user._id, username: user.username } });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400).json({ message: 'Email and password are required' });
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    res.status(400).json({ message: 'Invalid email' });
    return;
  }

  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    res.status(401).json({ message: 'Invalid credentials' });
    return;
  }

  const match = await bcrypt.compare(password, user.password as string);
  if (!match) {
    res.status(401).json({ message: 'Invalid credentials' });
    return;
  }

  const token = signToken(user._id.toString());
  res.cookie('token', token, cookieOpts);
  res.json({ user: { _id: user._id, username: user.username } });
};

export const logout = (_req: Request, res: Response) => {
  res.clearCookie('token', cookieOpts);
  res.json({ message: 'Logged out' });
};

export const me = async (req: Request, res: Response) => {
  const user = await User.findById(req.userId).select('_id username');
  if (!user) {
    res.status(404).json({ message: 'User not found' });
    return;
  }
  res.json({ user: { _id: user._id, username: user.username } });
};
