import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  X, 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  MapPin, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  Tag
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { sendOrderEmail, getWhatsAppLink } from '../../lib/notifications';
import { createOrder } from '../../lib/orders';
import { initialRestaurants } from '../../data/restaurants';

export const CartDrawer: React.FC = () => {
  const { 
    cart, 
    updateQuantity, 
    clearCart, 
    cartTotal, 
    isCartOpen, 
    setIsCartOpen, 
    language, 
    t,
    selectedLocation,
    user,
    isAuthenticated,
    setActiveTab,
    showNotificationToast
  } = useApp();

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');

  if (!isCartOpen) return null;

  const deliveryFee = cartTotal > 300 ? 0 : 25;
  const taxes = Math.round(cartTotal * 0.05);
  const discount = promoApplied ? 50 : 0;
  const grandTotal = Math.max(0, cartTotal + deliveryFee + taxes - discount);

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'NAMMA50' || promoCode.trim().toUpperCase() === 'WELCOME') {
      setPromoApplied(true);
    }
  };

  const handlePlaceOrder = async () => {
    if (!isAuthenticated || !user) {
      showNotificationToast('Please login to place an order');
      setIsCartOpen(false);
      setActiveTab('profile');
      return;
    }

    setOrderPlaced(true);

    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.5 }
    });

    if (cart.length > 0) {
      // Find the restaurant info
      const restaurantId = cart[0].restaurantId;
      const restaurant = initialRestaurants.find(r => r.id === restaurantId);
      
      if (restaurant) {
        // 1. Write order to Firestore Database
        const orderId = await createOrder(restaurant, user, cart, grandTotal, selectedLocation);

        if (!orderId) {
          showNotificationToast('Failed to place order. Please try again.');
          return;
        }

        // 2. Send automatic EmailJS email to restaurant
        // await sendOrderEmail(restaurant, user, cart, grandTotal, selectedLocation);

        // 3. Generate WhatsApp link for manual notify
        const waLink = getWhatsAppLink(restaurant, user, cart, grandTotal, selectedLocation);
        setWhatsappUrl(waLink);
      }
    }

    setTimeout(() => {
      clearCart();
      setIsCartOpen(false);
      setOrderPlaced(false);
      setActiveTab('orders' as any);
    }, 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 backdrop-blur-xs">
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="w-full max-w-md bg-white dark:bg-slate-900 h-full shadow-2xl flex flex-col justify-between overflow-hidden border-l border-slate-100 dark:border-slate-800"
      >
        {/* Cart Header */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-[#1B6B4F] text-white">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                {t('viewCart')}
              </h2>
              {cart.length > 0 && (
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {cart[0].restaurantName}
                </p>
              )}
            </div>
          </div>

          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Success Banner */}
        {orderPlaced ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-950 text-[#1B6B4F] dark:text-emerald-400 flex items-center justify-center shadow-lg"
            >
              <CheckCircle2 className="w-10 h-10" />
            </motion.div>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {t('orderSuccessTitle')}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs">
              {t('orderSuccessDesc')}
            </p>
            <div className="pt-2 text-xs font-bold text-[#1B6B4F] bg-emerald-50 dark:bg-emerald-950/50 px-4 py-2 rounded-2xl">
              Mahalingapura Express Hero Enroute 🛵
            </div>

            {whatsappUrl && (
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 w-full py-3.5 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-[#25D366]/30 transition-all"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
                Send Order via WhatsApp
              </a>
            )}

            <button
              onClick={() => {
                setOrderPlaced(false);
                setIsCartOpen(false);
              }}
              className="mt-4 text-xs font-bold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 underline"
            >
              Close
            </button>
          </div>
        ) : cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300">
              Your cart is empty
            </h3>
            <p className="text-xs text-slate-400">
              Add items from Mahalingapura restaurants to order.
            </p>
          </div>
        ) : (
          /* Cart Content Scrollable */
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            
            {/* Delivery Address Pill */}
            <div className="p-3 bg-emerald-50/80 dark:bg-emerald-950/40 rounded-2xl border border-emerald-200/60 dark:border-emerald-900/60 flex items-center gap-2 text-xs">
              <MapPin className="w-4 h-4 text-[#1B6B4F] shrink-0" />
              <div>
                <span className="font-extrabold text-emerald-900 dark:text-emerald-300 block">
                  Delivering to Mahalingapura
                </span>
                <span className="text-[11px] text-emerald-700 dark:text-emerald-400">
                  {selectedLocation} landmark
                </span>
              </div>
            </div>

            {/* Items List */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Selected Items ({cart.length})
              </h3>

              {cart.map(item => {
                const itemName = item.foodItem.name[language] || item.foodItem.name['en'];
                return (
                  <div
                    key={item.foodItem.id}
                    className="flex items-center justify-between gap-3 p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-100 dark:border-slate-800"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`w-3 h-3 rounded-xs border flex items-center justify-center ${
                          item.foodItem.isVeg ? 'border-[#1B6B4F]' : 'border-rose-600'
                        }`}
                      >
                        <span
                          className={`w-1 h-1 rounded-full ${
                            item.foodItem.isVeg ? 'bg-[#1B6B4F]' : 'bg-rose-600'
                          }`}
                        />
                      </span>
                      <div>
                        <h4 className="text-xs font-bold text-slate-800 dark:text-white">
                          {itemName}
                        </h4>
                        <span className="text-[11px] text-[#1B6B4F] dark:text-emerald-400 font-extrabold">
                          ₹{item.foodItem.price * item.quantity}
                        </span>
                      </div>
                    </div>

                    {/* Qty Controls */}
                    <div className="flex items-center gap-2 bg-white dark:bg-slate-700 px-2 py-1 rounded-xl border border-slate-200 dark:border-slate-600">
                      <button
                        onClick={() => updateQuantity(item.foodItem.id, item.quantity - 1)}
                        className="text-slate-600 dark:text-slate-200 hover:text-rose-500"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-extrabold text-slate-800 dark:text-white w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.foodItem.id, item.quantity + 1)}
                        className="text-slate-600 dark:text-slate-200 hover:text-emerald-500"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Promo Code Coupon */}
            <div className="pt-2">
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Enter Coupon (e.g. NAMMA50)"
                    className="w-full pl-9 pr-3 py-2 text-xs bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 uppercase"
                  />
                </div>
                <button
                  onClick={handleApplyPromo}
                  className="px-3 py-2 bg-slate-800 dark:bg-slate-700 text-white rounded-xl text-xs font-bold hover:bg-slate-700"
                >
                  Apply
                </button>
              </div>
              {promoApplied && (
                <p className="text-[10px] font-bold text-[#1B6B4F] dark:text-emerald-400 mt-1">
                  ✓ ₹50 Town Promo Coupon Applied!
                </p>
              )}
            </div>

            {/* Bill Summary */}
            <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200/50 dark:border-slate-800 space-y-2 text-xs">
              <h4 className="font-bold text-slate-700 dark:text-slate-200">
                Bill Details
              </h4>
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>{t('itemTotal')}</span>
                <span>₹{cartTotal}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>{t('deliveryFee')}</span>
                <span>{deliveryFee === 0 ? t('freeDelivery') : `₹${deliveryFee}`}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>{t('taxes')}</span>
                <span>₹{taxes}</span>
              </div>
              {promoApplied && (
                <div className="flex justify-between text-[#1B6B4F] font-bold">
                  <span>Town Coupon Discount</span>
                  <span>-₹50</span>
                </div>
              )}
              <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex justify-between font-extrabold text-sm text-slate-900 dark:text-white">
                <span>{t('toPay')}</span>
                <span className="text-[#1B6B4F] dark:text-emerald-400">₹{grandTotal}</span>
              </div>
            </div>
          </div>
        )}

        {/* Footer Checkout Button */}
        {!orderPlaced && cart.length > 0 && (
          <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <button
              onClick={handlePlaceOrder}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#1B6B4F] to-teal-600 hover:from-[#2A8563] hover:to-teal-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-[#1B6B4F]/30 flex items-center justify-center gap-2"
            >
              <span>{t('placeOrder')} • ₹{grandTotal}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};
