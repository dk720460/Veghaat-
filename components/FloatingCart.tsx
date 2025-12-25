
import React, { useEffect, useState } from 'react';
import { useApp } from '../state/AppContext';
import { ShoppingBag } from 'lucide-react';

export const FloatingCart = () => {
  const { cart, navigate, triggerCartShake, currentScreen } = useApp();
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    if (cart.length > 0 && !hasMounted) {
      setHasMounted(true);
    } else if (cart.length === 0 && hasMounted) {
      setHasMounted(false);
    }
  }, [cart.length]);

  // Don't show floating cart if empty OR if we are on screens where it would be redundant
  if (cart.length === 0 || ['Cart', 'OrderSummary', 'Splash', 'Onboarding', 'Auth', 'Address'].includes(currentScreen)) return null;

  const totalQty = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  // Dynamic positioning:
  // On ProductDetails, it must sit above the 'Add to cart' sticky bar (bottom-60 + bar height ~100)
  // On other screens, it sits just above the Bottom Navigation (bottom-60)
  const bottomPosition = currentScreen === 'ProductDetails' ? 'bottom-[165px]' : 'bottom-[75px]';

  return (
    <div className={`fixed ${bottomPosition} left-0 right-0 z-[60] flex justify-center items-center pointer-events-none transition-all duration-300 ease-out`}>
      <button 
        onClick={() => navigate('Cart')}
        className={`
          bg-[#0C831F] w-14 h-14 rounded-full shadow-[0_10px_30px_rgba(12,131,31,0.5)] flex flex-col items-center justify-center pointer-events-auto border-[3px] border-white active:scale-90 transition-transform 
          ${triggerCartShake ? 'animate-cart-pulse' : ''} 
          ${hasMounted ? '' : 'animate-pop-in-up'}
        `}
      >
        <div className="relative">
          <ShoppingBag className="text-white" size={20} strokeWidth={3} />
          <div className="absolute -top-2.5 -right-2.5 bg-red-600 text-white text-[9px] font-black h-5 w-5 flex items-center justify-center rounded-full border-2 border-white shadow-sm scale-110">
            {totalQty}
          </div>
        </div>
        <span className="text-[9px] text-white font-black mt-0.5 tracking-tighter">₹{totalPrice}</span>
      </button>
    </div>
  );
};
