import emailjs from '@emailjs/browser';
import { CartItem, Restaurant, User } from '../types';

// These should be configured in your .env file once you have the EmailJS account
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';

if (EMAILJS_PUBLIC_KEY) {
  emailjs.init(EMAILJS_PUBLIC_KEY);
}

export const sendOrderEmail = async (
  restaurant: Restaurant,
  customer: User | null,
  cart: CartItem[],
  totalAmount: number,
  deliveryAddress: string
) => {
  if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID) {
    console.warn('EmailJS not configured. Order email not sent.');
    return false;
  }

  // Format order items for the email body
  const orderDetails = cart.map(item => 
    `${item.quantity}x ${item.foodItem.name.en} (₹${item.foodItem.price})`
  ).join('\n');

  try {
    // Map to the specific template variables shown in the user's EmailJS screenshot
    // {{name}}, {{email}}, {{title}}, {{message}}
    const emailMessage = `
NEW ORDER DETAILS:
------------------
Customer: ${customer?.name || 'Guest User'}
Phone: ${customer?.phone || 'No phone provided'}
Delivery Address: ${deliveryAddress}

ITEMS:
${orderDetails}

Total Amount: ₹${totalAmount}
Order Time: ${new Date().toLocaleString('en-IN')}
    `.trim();

    const templateParams = {
      name: `Order from ${customer?.name || 'Customer'}`,
      email: customer?.email || 'noreply@nammamlp.com',
      title: `New Order for ${restaurant.name}`,
      message: emailMessage,
      restaurant_email: restaurant.ownerEmail || 'nammamlp@gmail.com'
    };

    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams,
      EMAILJS_PUBLIC_KEY
    );
    
    return true;
  } catch (error) {
    console.error('Failed to send order email:', error);
    return false;
  }
};

export const getWhatsAppLink = (
  restaurant: Restaurant,
  customer: User | null,
  cart: CartItem[],
  totalAmount: number,
  deliveryAddress: string
): string => {
  if (!restaurant.ownerPhone) return '';

  const customerName = customer?.name || 'A customer';
  const customerPhone = customer?.phone || 'No phone provided';

  // Format order items
  const orderDetails = cart.map(item => 
    `▫️ ${item.quantity}x ${item.foodItem.name.en} - ₹${item.foodItem.price * item.quantity}`
  ).join('%0A');

  const message = `*NEW ORDER RECEIVED!* 🚨%0A%0A` +
    `*Customer:* ${customerName}%0A` +
    `*Phone:* ${customerPhone}%0A` +
    `*Delivery To:* ${deliveryAddress}%0A%0A` +
    `*Order Details:*%0A${orderDetails}%0A%0A` +
    `*Total Amount:* ₹${totalAmount}%0A%0A` +
    `Please confirm the order. Thank you!`;

  // Remove any non-numeric characters from phone (e.g., spaces, +91)
  const cleanPhone = restaurant.ownerPhone.replace(/\D/g, '');
  
  // Assuming Indian numbers, prepend 91 if it's 10 digits
  const formattedPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;

  return `https://wa.me/${formattedPhone}?text=${message}`;
};
