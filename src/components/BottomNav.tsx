import React from 'react';

interface BottomNavProps {
  activeScreen: 'menu' | 'cart' | 'status';
  setActiveScreen: (screen: 'menu' | 'cart' | 'status') => void;
  cartItemCount: number;
}

export function BottomNav({ activeScreen, setActiveScreen, cartItemCount }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-4 pt-2 shadow-lg rounded-t-xl bg-surface-container-lowest border-t border-outline-variant/20">
      {/* Menu */}
      <button 
        onClick={() => setActiveScreen('menu')}
        className={`flex flex-col items-center justify-center px-4 py-2 transition-all ${
          activeScreen === 'menu' 
            ? 'bg-primary text-on-primary rounded-full px-6 py-1.5 shadow-[0_2px_0_#832600] translate-y-0.5' 
            : 'text-on-surface-variant hover:bg-surface-variant'
        }`}
      >
        <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: activeScreen === 'menu' ? "'FILL' 1" : "'FILL' 0" }}>restaurant_menu</span>
        <span className="font-label-md text-label-md mt-1">Menu</span>
      </button>
      
      {/* Cart */}
      <button 
        onClick={() => setActiveScreen('cart')}
        className={`flex flex-col items-center justify-center px-4 py-2 transition-all relative ${
          activeScreen === 'cart' 
            ? 'bg-primary text-on-primary rounded-full px-6 py-1.5 shadow-[0_2px_0_#832600] translate-y-0.5' 
            : 'text-on-surface-variant hover:bg-surface-variant'
        }`}
      >
        <div className="relative">
          <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: activeScreen === 'cart' ? "'FILL' 1" : "'FILL' 0" }}>shopping_cart</span>
          {cartItemCount > 0 && activeScreen !== 'cart' && (
            <span className="absolute -top-1 -right-2 bg-error text-on-error text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
              {cartItemCount}
            </span>
          )}
        </div>
        <span className="font-label-md text-label-md mt-1">Cart</span>
      </button>
      
      {/* Status */}
      <button 
        onClick={() => setActiveScreen('status')}
        className={`flex flex-col items-center justify-center px-4 py-2 transition-all ${
          activeScreen === 'status' 
            ? 'bg-primary text-on-primary rounded-full px-6 py-1.5 shadow-[0_2px_0_#832600] translate-y-0.5' 
            : 'text-on-surface-variant hover:bg-surface-variant'
        }`}
      >
        <div className="relative">
          <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: activeScreen === 'status' ? "'FILL' 1" : "'FILL' 0" }}>receipt_long</span>
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-error rounded-full"></span>
        </div>
        <span className="font-label-md text-label-md mt-1">Status</span>
      </button>
    </nav>
  );
}
