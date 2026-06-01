import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product';
import { IProduct } from './models/Product';

dotenv.config();

const menuProducts: Partial<IProduct>[] = [
  {
    name: 'Сутли Нон',
    price: 10000,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop',
    category: 'classic' as const,
    isNew: true,
    description: 'Yumshoq sutli non, oilangiz uchun eng yaxshi tanlov',
  },
  {
    name: 'Қора Нон',
    price: 10000,
    image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=400&h=300&fit=crop',
    category: 'classic' as const,
    isNew: false,
    description: 'An\'anaviy qora non, mazali va sog\'liq uchun foydali',
  },
  {
    name: 'Қовоқли Нон',
    price: 10000,
    image: 'https://images.unsplash.com/photo-1623689406187-0a8a5752d534?w=400&h=300&fit=crop',
    category: 'special' as const,
    isNew: true,
    description: 'Qovoq bilan tayyorlangan mazali non',
  },
  {
    name: 'Юпқа Нон',
    price: 12000,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop',
    category: 'classic' as const,
    isNew: false,
    description: 'Ingichka va mazali yupqa non',
  },
  {
    name: 'Пойғирли Нон',
    price: 12000,
    image: 'https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?w=400&h=300&fit=crop',
    category: 'classic' as const,
    isNew: true,
    description: 'Bezdrojja (yupqa) non',
  },
  {
    name: 'Қизил Нон',
    price: 15000,
    image: 'https://images.unsplash.com/photo-1573140247632-f84660f67627?w=400&h=300&fit=crop',
    category: 'special' as const,
    isNew: true,
    description: 'Qizil rangli mazali non',
  },
  {
    name: 'Қатлама Нон',
    price: 15000,
    image: 'https://images.unsplash.com/photo-1623689406187-0a8a5752d534?w=400&h=300&fit=crop',
    category: 'special' as const,
    isNew: true,
    description: 'Qatlama non, nozik va mazali',
  },
  {
    name: 'Пиёзли Нон',
    price: 20000,
    image: 'https://images.unsplash.com/photo-1600745602334-01b989f00361?w=400&h=300&fit=crop',
    category: 'special' as const,
    isNew: true,
    description: 'Piyozli maxsus non',
  },
  {
    name: 'Гўштли Нон',
    price: 35000,
    image: 'https://images.unsplash.com/photo-1623689406187-0a8a5752d534?w=400&h=300&fit=crop',
    category: 'meat' as const,
    isNew: true,
    description: 'Go\'sht bilan tayyorlangan maxsus non',
  },
];

async function seedAdmin() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/bunyod-non');
    console.log('✅ MongoDB ga ulanildi');

    await Product.deleteMany({});
    console.log('🗑 Eski mahsulotlar o\'chirildi');

    const products = await Product.insertMany(menuProducts);
    console.log(`✅ ${products.length} ta mahsulot qo\'shildi`);
    console.log('\n📋 Mahsulotlar ro\'yxati:');
    products.forEach((p, i) => {
      console.log(`${i + 1}. ${p.name} - ${p.price} so\'m (${p.category})`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Xatolik:', error);
    process.exit(1);
  }
}

seedAdmin();
