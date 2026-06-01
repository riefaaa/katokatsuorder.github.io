import { useState } from 'react';
import { Header } from './components/Header';
import { CartItem } from './components/CartItem';
import { CartSummary } from './components/CartSummary';
import { BottomNav } from './components/BottomNav';
import { Menu } from './components/Menu';
import { Status } from './components/Status';

function App() {
  const [activeScreen, setActiveScreen] = useState<'menu' | 'cart' | 'status'>('menu');
  const [cart, setCart] = useState<any[]>([]);

  const updateQuantity = (id: string, delta: number) => {
    setCart(prevCart => 
      prevCart.map(item => {
        if (item.id === id) {
          const newQuantity = Math.max(0, item.quantity + delta);
          return { ...item, quantity: newQuantity };
        }
        return item;
      }).filter(item => item.quantity > 0)
    );
  };

  const addToCart = (menuItem: any) => {
    setCart(prevCart => {
      const existing = prevCart.find(i => i.id === menuItem.id);
      if (existing) {
        return prevCart.map(item => 
          item.id === menuItem.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...menuItem, quantity: 1 }];
      }
    });
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const serviceFee = 0; // Gratis
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const [isSending, setIsSending] = useState(false);
  const [currentOrderId, setCurrentOrderId] = useState<number | null>(null);

  const handleCheckout = async () => {
    setIsSending(true);
    try {
      const response = await fetch('http://localhost:3000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tableNumber: 'Meja 05',
          total: subtotal + serviceFee,
          items: cart.map(item => ({
            name: item.name,
            quantity: item.quantity,
            category: item.category || 'Makanan'
          }))
        })
      });
      
      if (response.ok) {
        const order = await response.json();
        setCurrentOrderId(order.id);
      }
    } catch (e) {
      console.error('Failed to send order to admin db', e);
    } finally {
      setIsSending(false);
      setActiveScreen('status');
    }
  };

  return (
    <div className="bg-surface text-on-surface selection:bg-primary-container/30 min-h-screen">
      <Header />
      
      {activeScreen === 'menu' && (
        <Menu 
          cartItemCount={cartItemCount}
          cartTotal={subtotal}
          onViewCart={() => setActiveScreen('cart')}
          onAddToCart={addToCart}
        />
      )}

      {activeScreen === 'cart' && (
        <>
          <main className="px-margin-mobile pt-lg pb-32 min-h-screen">
            <div className="flex flex-col gap-lg">
              
              <div className="flex items-end justify-between mt-16">
                <div>
                  <span className="font-label-md text-label-md text-primary uppercase tracking-widest">Review Order</span>
                  <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">Keranjang Belanja</h2>
                </div>
                <span className="material-symbols-outlined text-outline-variant text-[32px]">shopping_basket</span>
              </div>
              
              <div className="grid grid-cols-1 gap-md">
                {cart.map(item => (
                  <CartItem 
                    key={item.id}
                    name={item.name}
                    price={item.price}
                    quantity={item.quantity}
                    image={item.image}
                    imageAlt={item.imageAlt}
                    note={item.note}
                    onIncrease={() => updateQuantity(item.id, 1)}
                    onDecrease={() => updateQuantity(item.id, -1)}
                  />
                ))}
                
                {cart.length === 0 && (
                  <div className="text-center py-8 text-on-surface-variant font-body-lg">
                    Keranjang belanjamu kosong.
                  </div>
                )}
              </div>
              
              {cart.length > 0 && (
                <CartSummary subtotal={subtotal} serviceFee={serviceFee} />
              )}
              
              {cart.length > 0 && (
                <div className="mt-md">
                  <button 
                    onClick={handleCheckout}
                    disabled={isSending}
                    className="w-full bg-primary text-on-primary py-4 rounded-full font-headline-md text-headline-md primary-button-tactile transition-all flex items-center justify-center gap-sm active:scale-95 disabled:opacity-75"
                  >
                    <span className="material-symbols-outlined">{isSending ? 'sync' : 'send'}</span>
                    {isSending ? 'MENGIRIM...' : 'KIRIM PESANAN'}
                  </button>
                  <p className="text-center font-label-md text-label-md text-on-surface-variant mt-md">
                    Pesanan akan dikirim langsung ke dapur
                  </p>
                </div>
              )}
              
            </div>
          </main>
        </>
      )}

      {activeScreen === 'status' && (
        <>
          <Status 
            cart={cart}
            subtotal={subtotal}
            serviceFee={serviceFee}
            orderId={currentOrderId}
          />
        </>
      )}
      
      <BottomNav 
        activeScreen={activeScreen} 
        setActiveScreen={setActiveScreen}
        cartItemCount={cartItemCount}
      />
    </div>
  );
}

export default App;
