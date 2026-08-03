import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';
import { CartItem, Restaurant, User } from '../types';

export const createOrder = async (
  restaurant: Restaurant,
  customer: User,
  cart: CartItem[],
  totalAmount: number,
  deliveryAddress: string
) => {
  if (!db) {
    console.error('Firestore is not initialized');
    return null;
  }

  try {
    const orderData = {
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      customer: {
        uid: customer.id,
        name: customer.name,
        email: customer.email,
        phone: customer.phone || ''
      },
      items: cart.map(item => ({
        foodItemId: item.foodItem.id,
        name: item.foodItem.name.en,
        price: item.foodItem.price,
        quantity: item.quantity
      })),
      totalAmount,
      deliveryAddress,
      status: 'PENDING',
      createdAt: serverTimestamp()
    };

    const docRef = await addDoc(collection(db, 'orders'), orderData);
    return docRef.id;
  } catch (error) {
    console.error('Error creating order in Firestore:', error);
    return null;
  }
};
