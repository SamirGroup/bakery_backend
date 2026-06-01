import { Request, Response } from 'express';
import Order, { IOrder } from '../models/Order';
import TelegramBot from 'node-telegram-bot-api';

const bot = new TelegramBot(process.env.TELEGRAM_BOT_TOKEN || '', { polling: false });
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID || '';

export const createOrder = async (req: Request, res: Response): Promise<void> => {
  try {
    const orderData: Partial<IOrder> = req.body;
    const order = new Order(orderData);
    await order.save();

    // Telegramga xabar yuborish
    await sendOrderToTelegram(order);

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: 'Buyurtma yaratishda xatolik', error });
  }
};

export const getAllOrders = async (req: Request, res: Response): Promise<void> => {
  try {
    const orders = await Order.find()
      .sort({ createdAt: -1 })
      .populate('items.productId', 'name image');

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Buyurtmalarni olishda xatolik', error });
  }
};

export const getOrderById = async (req: Request, res: Response): Promise<void> => {
  try {
    const order = await Order.findById(req.params.id).populate('items.productId', 'name image');

    if (!order) {
      res.status(404).json({ message: 'Buyurtma topilmadi' });
      return;
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: 'Xatolik', error });
  }
};

export const updateOrderStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );

    if (!order) {
      res.status(404).json({ message: 'Buyurtma topilmadi' });
      return;
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: 'Buyurtma statusini yangilashda xatolik', error });
  }
};

const sendOrderToTelegram = async (order: Order): Promise<void> => {
  try {
    const date = new Date(order.createdAt);
    const formattedDate = date.toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
    const formattedTime = date.toLocaleTimeString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit',
    });

    let itemsText = '';
    order.items.forEach((item, index) => {
      itemsText += `${index + 1}. ${item.productName.toUpperCase()} - ${item.quantity} dona x ${item.price.toLocaleString()} so'm\n`;
    });

    const statusEmojis: Record<string, string> = {
      pending: '⏳',
      preparing: '🔥',
      ready: '✅',
      delivered: '🎉',
      cancelled: '❌',
    };

    const message = `
${statusEmojis[order.status]} YANGI BUYURTMA! ${statusEmojis[order.status]}

👤 Mijoz: ${order.customerName}
📱 Tel: ${order.customerPhone}
📍 Manzil: ${order.customerAddress}
${order.geolocation ? `🗺 Geolokatsiya: ${order.geolocation.googleMapsUrl}` : ''}

📦 Buyurtma:
${itemsText}

💰 Jami: ${order.total.toLocaleString()} so'm
🕐 Vaqt: ${formattedDate}, ${formattedTime}
    `.trim();

    await bot.sendMessage(TELEGRAM_CHAT_ID, message, { parse_mode: 'Markdown' });
    console.log('✅ Buyurtma Telegram\'ga yuborildi');
  } catch (error) {
    console.error('❌ Telegramga xabar yuborishda xatolik:', error);
  }
};
