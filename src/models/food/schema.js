import mongoose from 'mongoose';

const foodSchema = new mongoose.Schema(
  {
    foodName: {
      type: String,
      required: true,
    },
    foodImage: {
      type: String,
      default: '',
    },
    price: {
      type: Number,
      min: 0,
    },
    rating: {
      type: Number,
      default: 1,
    },
    isActive: {
      type: Number,
      default: true,
    },
    
  },
  {
    timestamps: true,
  }
);
export default foodSchema;
