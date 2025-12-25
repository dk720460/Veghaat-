import React from 'react';
import { Home, Grid, ShoppingBag, Package } from 'lucide-react';
import { useApp } from '../state/AppContext';

export const BottomNav = () => {
  const { currentScreen, navigate, cart } = useApp();

  // Hide nav on full-screen flows. 
  // removed Tracking from hidden list as per user request
  if (['Splash', 'Onboarding', 'Auth', 'OrderSummary'].includes(currentScreen)) return null;

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const NavItem = ({ icon: Icon, label, screen }: { icon: any, label: string, screen: string }) => {
    const isActive = currentScreen === screen;
    return (
      <button 
        onClick={() => navigate(screen as any)} 
        className={`flex flex-col items-center gap-1 flex-1 py-1 ${isActive ? 'text-primary' : 'text-gray-400'}`}
      >
        <div className="relative">
          <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
          {screen === 'Cart' && cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
              {cartCount}
            </span>
          )}
        </div>
        <span className={`text-[10px] font-medium ${isActive ? 'font-bold' : ''}`}>{label}</span>
      </button>
    );
  };

  return (
    <div className="fixed bottom-0 w-full bg-white border-t border-gray-100 py-2 px-2 flex justify-between items-center z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] h-[60px]">
      <NavItem icon={Home} label="Home" screen="Home" />
      <NavItem icon={Grid} label="Categories" screen="Categories" />
      <NavItem icon={ShoppingBag} label="Cart" screen="Cart" />
      <NavItem icon={Package} label="Orders" screen="Orders" />
    </div>
  );
};
