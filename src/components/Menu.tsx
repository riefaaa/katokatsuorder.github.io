import React, { useState, useEffect } from 'react';

interface MenuProps {
  cartItemCount: number;
  cartTotal: number;
  onViewCart: () => void;
  onAddToCart: (item: any) => void;
}

const CATEGORIES = ['Semua', 'Kopi', 'Makan', 'Minum', 'Bento'];

export function Menu({ cartItemCount, cartTotal, onViewCart, onAddToCart }: MenuProps) {
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [menuItems, setMenuItems] = useState<any[]>([]);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await fetch('http://localhost:3000/api/menu');
        if (res.ok) {
          const data = await res.json();
          setMenuItems(data);
        }
      } catch (e) {
        console.error('Failed to fetch menu:', e);
      }
    };
    
    fetchMenu();
    // Poll for menu updates (so stock status stays in sync)
    const interval = setInterval(fetchMenu, 3000);
    return () => clearInterval(interval);
  }, []);

  const filteredItems = activeCategory === 'Semua' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <div className="bg-background text-on-surface min-h-screen">
      <main className="pt-[72px] pb-32">
        {/* Sticky Category Tabs */}
        <nav className="sticky top-[60px] z-40 bg-surface py-md px-margin-mobile overflow-x-auto no-scrollbar flex gap-sm border-b border-outline-variant/30">
          {CATEGORIES.map(category => (
            <button 
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`flex-shrink-0 px-lg py-sm rounded-full font-label-lg text-label-lg transition-colors ${
                activeCategory === category 
                  ? 'bg-primary text-on-primary shadow-sm' 
                  : 'bg-surface-container text-on-surface-variant hover:bg-surface-variant'
              }`}
            >
              {category}
            </button>
          ))}
        </nav>

        {/* Menu Section */}
        <div className="px-margin-mobile mt-lg">
          <div className="flex items-center justify-between mb-md">
            <h2 className="font-headline-md text-headline-md text-on-surface">
              {activeCategory === 'Semua' ? 'Populer Hari Ini' : `Kategori: ${activeCategory}`}
            </h2>
            <span className="material-symbols-outlined text-on-surface-variant">sort</span>
          </div>

          {/* Bento-style Grid for Menu Items */}
          <div className="grid grid-cols-1 gap-lg">
            {filteredItems.map((item) => (
              <div 
                key={item.id}
                onClick={() => {
                  if (item.isAvailable) onAddToCart(item);
                }} 
                className={`cursor-pointer bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden bento-shadow flex flex-row items-stretch transition-transform duration-150 ${item.isAvailable ? 'active:scale-95 group' : 'grayscale opacity-60'}`}
              >
                <div className="w-1/3 min-h-[120px] relative">
                  <img alt={item.imageAlt} className="absolute inset-0 w-full h-full object-cover" src={item.image} />
                  {!item.isAvailable && (
                    <div className="absolute inset-0 bg-inverse-surface/40 flex items-center justify-center">
                      <span className="bg-error text-on-error font-label-md text-label-md px-sm py-xs rounded-lg uppercase tracking-widest">Habis</span>
                    </div>
                  )}
                </div>
                <div className="w-2/3 p-md flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="font-headline-md text-[18px] leading-tight text-on-surface">{item.name}</h3>
                      {item.badge && (
                        <span className="bg-tertiary-fixed text-on-tertiary-fixed px-xs py-[2px] rounded text-[10px] font-bold uppercase tracking-wider">{item.badge}</span>
                      )}
                    </div>
                    <p className="font-body-md text-label-md text-on-surface-variant mt-xs line-clamp-1">{item.description}</p>
                  </div>
                  <div className="flex justify-between items-center mt-sm">
                    <span className={`font-headline-md ${item.isAvailable ? 'text-primary' : 'text-on-surface-variant'}`}>
                      Rp {item.price.toLocaleString('id-ID')}
                    </span>
                    <button 
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        if (item.isAvailable) {
                          onAddToCart(item);
                        }
                      }}
                      disabled={!item.isAvailable}
                      className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center ${item.isAvailable ? 'bg-primary text-on-primary shadow-sm' : 'bg-outline-variant text-on-surface-variant cursor-not-allowed'}`}
                    >
                      <span className="material-symbols-outlined text-[20px]">{item.isAvailable ? 'add' : 'block'}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
            
            {filteredItems.length === 0 && (
              <div className="text-center py-8 text-on-surface-variant font-body-lg">
                Tidak ada menu di kategori ini.
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Floating Action Button: Lihat Keranjang */}
      {cartItemCount > 0 && (
        <div className="fixed bottom-[90px] left-0 w-full px-margin-mobile pointer-events-none z-50">
          <button 
            onClick={onViewCart}
            className="pointer-events-auto w-full bg-primary text-on-primary rounded-full py-md px-lg flex items-center justify-between primary-glow active:scale-[0.98] transition-transform duration-150 border-b-2 border-on-primary-fixed-variant"
          >
            <div className="flex items-center gap-sm">
              <span className="material-symbols-outlined">shopping_basket</span>
              <span className="font-label-lg text-label-lg">Lihat Keranjang ({cartItemCount})</span>
            </div>
            <span className="font-headline-md text-[18px]">Rp {cartTotal.toLocaleString('id-ID')}</span>
          </button>
        </div>
      )}
    </div>
  );
}
