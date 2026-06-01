import { Request, Response } from 'express';
import Product, { IProduct } from '../models/Product';

export const getAllProducts = async (req: Request, res: Response): Promise<void> => {
  try {
    const { category, isNew } = req.query;

    let query: any = {};

    if (category) {
      query.category = category;
    }

    if (isNew === 'true') {
      query.isNew = true;
    }

    const products = await Product.find(query).sort({ createdAt: -1 });

    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Mahsulotlarni olishda xatolik', error });
  }
};

export const getProductById = async (req: Request, res: Response): Promise<void> => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      res.status(404).json({ message: 'Mahsulot topilmadi' });
      return;
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: 'Xatolik', error });
  }
};

export const createProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const productData: Partial<IProduct> = req.body;
    const product = new Product(productData);
    await product.save();

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: 'Mahsulot yaratishda xatolik', error });
  }
};

export const updateProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!product) {
      res.status(404).json({ message: 'Mahsulot topilmadi' });
      return;
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: 'Mahsulotni yangilashda xatolik', error });
  }
};

export const deleteProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      res.status(404).json({ message: 'Mahsulot topilmadi' });
      return;
    }

    res.json({ message: 'Mahsulot o\'chirildi' });
  } catch (error) {
    res.status(500).json({ message: 'Mahsulotni o\'chirishda xatolik', error });
  }
};
