import { Request, Response } from 'express';
import mongoose from 'mongoose';
import Recipe from '../models/Recipe';

const authorFields = '_id username';

export const getAll = async (req: Request, res: Response) => {
  const page = Math.max(1, parseInt(req.query.page as string) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit as string) || 12));
  const skip = (page - 1) * limit;

  const filter: Record<string, unknown> = {};
  if (req.query.category) filter.category = req.query.category;
  if (req.query.author) filter.author = req.query.author;

  const recipes = await Recipe.find(filter)
    .populate('author', authorFields)
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });

  res.json(recipes);
};

export const getById = async (req: Request, res: Response) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(400).json({ message: 'Invalid id' });
    return;
  }

  const recipe = await Recipe.findById(req.params.id).populate('author', authorFields);
  if (!recipe) {
    res.status(404).json({ message: 'Recipe not found' });
    return;
  }

  res.json(recipe);
};

export const create = async (req: Request, res: Response) => {
  const { title, description, ingredients, instructions, image, cookingTime, servings, difficulty, category, isAIGenerated } = req.body;

  if (!title || !description || !ingredients || !instructions || !cookingTime || !servings || !difficulty || !category) {
    res.status(400).json({ message: 'Missing required fields' });
    return;
  }
  if (!Array.isArray(ingredients) || ingredients.length === 0) {
    res.status(400).json({ message: 'Ingredients must be a non-empty array' });
    return;
  }
  if (!Array.isArray(instructions) || instructions.length === 0) {
    res.status(400).json({ message: 'Instructions must be a non-empty array' });
    return;
  }

  const recipe = await Recipe.create({
    title,
    description,
    ingredients,
    instructions,
    image,
    cookingTime,
    servings,
    difficulty,
    category,
    author: req.userId,
    isAIGenerated: isAIGenerated ?? false,
  });

  const populated = await recipe.populate('author', authorFields);
  res.status(201).json(populated);
};

export const update = async (req: Request, res: Response) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(400).json({ message: 'Invalid id' });
    return;
  }

  const recipe = await Recipe.findById(req.params.id);
  if (!recipe) {
    res.status(404).json({ message: 'Recipe not found' });
    return;
  }
  if (recipe.author.toString() !== req.userId) {
    res.status(403).json({ message: 'Forbidden' });
    return;
  }

  const { title, description, ingredients, instructions, image, cookingTime, servings, difficulty, category } = req.body;
  const allowed = { title, description, ingredients, instructions, image, cookingTime, servings, difficulty, category };
  const changes = Object.fromEntries(Object.entries(allowed).filter(([, v]) => v !== undefined));

  const updated = await Recipe.findByIdAndUpdate(req.params.id, changes, { new: true, runValidators: true })
    .populate('author', authorFields);

  res.json(updated);
};

export const remove = async (req: Request, res: Response) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(400).json({ message: 'Invalid id' });
    return;
  }

  const recipe = await Recipe.findById(req.params.id);
  if (!recipe) {
    res.status(404).json({ message: 'Recipe not found' });
    return;
  }
  if (recipe.author.toString() !== req.userId) {
    res.status(403).json({ message: 'Forbidden' });
    return;
  }

  await recipe.deleteOne();
  res.json({ message: 'Recipe deleted' });
};

export const toggleLike = async (req: Request, res: Response) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(400).json({ message: 'Invalid id' });
    return;
  }

  const recipe = await Recipe.findById(req.params.id);
  if (!recipe) {
    res.status(404).json({ message: 'Recipe not found' });
    return;
  }

  const liked = recipe.likes.some(id => id.toString() === req.userId);
  const op = liked
    ? { $pull: { likes: req.userId } }
    : { $addToSet: { likes: req.userId } };

  const updated = await Recipe.findByIdAndUpdate(req.params.id, op, { new: true })
    .populate('author', authorFields);

  res.json(updated);
};

export const getMyLikes = async (req: Request, res: Response) => {
  const recipes = await Recipe.find({ likes: req.userId })
    .populate('author', authorFields)
    .sort({ createdAt: -1 });

  res.json(recipes);
};
