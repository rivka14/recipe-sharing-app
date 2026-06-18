import { Schema, model } from 'mongoose';

const IngredientSchema = new Schema(
  {
    name: { type: String, required: true },
    amount: { type: Number, required: true },
    unit: { type: String, required: true },
  },
  { _id: false }
);

const RecipeSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    ingredients: [IngredientSchema],
    instructions: [{ type: String }],
    image: { type: String },
    cookingTime: { type: Number, required: true },
    servings: { type: Number, required: true },
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'], required: true },
    category: {
      type: String,
      enum: ['breakfast', 'lunch', 'dinner', 'dessert', 'snack', 'drink'],
      required: true,
    },
    author: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    likes: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    isAIGenerated: { type: Boolean, default: false },
  },
  { timestamps: true }
);

RecipeSchema.index({ likes: 1 });

export default model('Recipe', RecipeSchema);
