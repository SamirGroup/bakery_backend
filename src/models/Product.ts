import mongoose, { Document, Schema } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  price: number;
  image: string;
  category: 'classic' | 'special' | 'meat';
  isNew: boolean;
  description?: string;
}

const productSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  image: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    enum: ['classic', 'special', 'meat'],
    required: true,
  },
  isNew: {
    type: Boolean,
    default: false,
  },
  description: {
    type: String,
    trim: true,
  },
}, {
  timestamps: true,
});

export default mongoose.model('Product', productSchema);
