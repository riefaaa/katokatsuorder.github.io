import React, { useEffect, useState } from 'react';

interface StatusProps {
  cart: any[];
  subtotal: number;
  serviceFee: number;
  orderId?: number | null;
}

export function Status({ cart, subtotal, serviceFee, orderId }: StatusProps) {
  const [scale, setScale] = useState(1);
  const [direction, setDirection] = useState(1);
  const [showPopup, setShowPopup] = useState(false);
  const [orderStatus, setOrderStatus] = useState('PESANAN BARU');
  
  const total = subtotal + serviceFee;
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Poll for order status
  useEffect(() => {
    if (!orderId) return;
    
    const fetchStatus = async () => {
      try {
        const res = await fetch('http://localhost:3000/api/orders');
        if (res.ok) {
          const orders = await res.json();
          const currentOrder = orders.find((o: any) => o.id === orderId);
          if (currentOrder) {
            setOrderStatus(currentOrder.status);
          }
        }
      } catch (e) {
        console.error('Failed to fetch order status', e);
      }
    };

    fetchStatus();
    const interval = setInterval(fetchStatus, 3000);
    return () => clearInterval(interval);
  }, [orderId]);

  // Micro-interaction for status pulsing
  useEffect(() => {
    const interval = setInterval(() => {
      setScale(prev => {
        let newScale = prev + 0.05 * direction;
        let newDir = direction;
        
        if(newScale > 1.2) newDir = -1;
        if(newScale < 1) newDir = 1;
        
        setDirection(newDir);
        return newScale;
      });
    }, 100); 

    return () => clearInterval(interval);
  }, [direction]);

  const getStatusText = () => {
    if (orderStatus === 'DIPROSES') return 'Status: Sedang Diproses Dapur';
    if (orderStatus === 'SELESAI') return 'Status: Pesanan Disajikan';
    return 'Status: Menunggu Konfirmasi';
  };

  const isBaru = orderStatus === 'PESANAN BARU';
  const isDiproses = orderStatus === 'DIPROSES';
  const isSelesai = orderStatus === 'SELESAI';

  return (
    <div className="bg-surface text-on-surface min-h-screen pb-24">
      <main className="pt-24 px-margin-mobile flex flex-col gap-lg">
        {/* Order Progress Stepper */}
        <div className="bg-surface-container-lowest rounded-xl p-lg bento-glow border border-outline-variant/30">
          <div className="flex justify-between items-center mb-md">
            
            <div className={`flex flex-col items-center gap-xs ${!isBaru && 'opacity-40'}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isBaru ? 'bg-primary text-on-primary shadow-[0_2px_0_#832600]' : 'bg-primary/20 text-primary'}`}>
                <span className="material-symbols-outlined">{isBaru ? 'pending_actions' : 'check'}</span>
              </div>
              <span className={`font-label-md text-label-md ${isBaru ? 'text-primary font-bold' : ''}`}>Menunggu</span>
            </div>
            
            <div className={`stepper-line mx-sm flex-1 h-[4px] rounded-[2px] ${!isBaru ? 'bg-secondary' : 'bg-outline-variant'}`}></div>
            
            <div className={`flex flex-col items-center gap-xs ${!isDiproses && 'opacity-40'}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isDiproses ? 'bg-secondary text-on-primary shadow-[0_2px_0_#004b84]' : (isSelesai ? 'bg-secondary/20 text-secondary' : 'bg-surface-variant text-on-surface-variant')}`}>
                <span className="material-symbols-outlined">{isSelesai ? 'check' : 'outdoor_grill'}</span>
              </div>
              <span className={`font-label-md text-label-md ${isDiproses ? 'text-secondary font-bold' : ''}`}>Diproses</span>
            </div>
            
            <div className={`stepper-line mx-sm flex-1 h-[4px] rounded-[2px] ${isSelesai ? 'bg-tertiary-container' : 'bg-outline-variant'}`}></div>
            
            <div className={`flex flex-col items-center gap-xs ${!isSelesai && 'opacity-40'}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isSelesai ? 'bg-tertiary-container text-on-tertiary shadow-[0_2px_0_#432e00]' : 'bg-surface-variant text-on-surface-variant'}`}>
                <span className="material-symbols-outlined">check_circle</span>
              </div>
              <span className={`font-label-md text-label-md ${isSelesai ? 'text-tertiary font-bold' : ''}`}>Disajikan</span>
            </div>
          </div>
        </div>

        {/* Status Card */}
        <section className={`${isSelesai ? 'bg-tertiary-container text-on-tertiary' : (isDiproses ? 'bg-secondary text-white' : 'bg-primary text-on-primary')} rounded-xl p-lg relative overflow-hidden shadow-lg transform active:scale-[0.98] transition-all`}>
          <div className="absolute top-0 right-0 p-lg opacity-20">
            <span 
              className="material-symbols-outlined !text-[80px]"
              style={{ transform: `scale(${scale})`, transition: 'transform 0.1s linear' }}
            >
              {isSelesai ? 'restaurant' : 'timer'}
            </span>
          </div>
          <div className="relative z-10">
            <h2 className="font-headline-md text-headline-md mb-xs">{getStatusText()}</h2>
            <div className={`flex items-center gap-xs ${isBaru ? 'text-primary-fixed' : 'text-white/80'}`}>
              <span className="material-symbols-outlined text-body-md">schedule</span>
              <p className="font-body-md text-body-md">Sistem Real-time KATO</p>
            </div>
          </div>
          <div className="mt-lg pt-md border-t border-white/20 flex justify-between items-center">
            <span className="font-label-lg text-label-lg opacity-80 uppercase tracking-widest">Order ID: #{orderId || 'MOCK'}</span>
            <span className="material-symbols-outlined">chevron_right</span>
          </div>
        </section>

        {/* Item Summary Bento Grid */}
        <div className="grid grid-cols-1 gap-md">
          <div className="bg-surface-container-lowest rounded-xl p-lg bento-glow border border-outline-variant/30">
            <div className="flex justify-between items-center mb-lg">
              <h3 className="font-headline-md text-headline-md text-on-surface">Ringkasan Pesanan</h3>
              <span className="font-label-lg text-label-lg text-secondary font-bold">{cartItemCount} Item</span>
            </div>
            
            <div className="space-y-md">
              {cart.map((item, index) => (
                <React.Fragment key={item.id}>
                  <div className="flex items-center gap-md">
                    <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-surface-variant border border-outline-variant/20">
                      <img className="w-full h-full object-cover" alt={item.imageAlt} src={item.image}/>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <span className="font-body-lg text-body-lg font-bold">{item.name}</span>
                        <span className="font-label-lg text-label-lg text-on-surface-variant">{item.quantity}x</span>
                      </div>
                      {/* Show note if available, otherwise fallback to something simple or omit */}
                      <p className="font-label-md text-label-md text-on-surface-variant">
                        {item.note || '-'}
                      </p>
                    </div>
                  </div>
                  {index < cart.length - 1 && <div className="h-px bg-outline-variant/30"></div>}
                </React.Fragment>
              ))}
              
              {cart.length === 0 && (
                <div className="text-center py-4 text-on-surface-variant font-body-lg">
                  Pesanan Kosong
                </div>
              )}
            </div>
            
            <div className="mt-xl pt-lg border-t-2 border-dashed border-outline-variant flex justify-between items-center">
              <span className="font-headline-md text-headline-md text-on-surface">Total</span>
              <span className="font-display-lg-mobile text-display-lg-mobile text-primary">
                Rp {total.toLocaleString('id-ID')}
              </span>
            </div>
          </div>
        </div>

        {/* Help Section */}
        <button 
          onClick={() => {
            setShowPopup(true);
            setTimeout(() => setShowPopup(false), 3000);
          }}
          className="w-full py-md px-lg bg-secondary text-on-secondary rounded-full flex items-center justify-center gap-sm shadow-md active:translate-y-0.5 transition-all"
        >
          <span className="material-symbols-outlined">support_agent</span>
          <span className="font-label-lg text-label-lg uppercase">Panggil Pelayan</span>
        </button>

        {/* Popup / Modal */}
        {showPopup && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-inverse-surface/40 px-margin-mobile transition-opacity duration-300">
            <div className="bg-surface text-on-surface p-lg rounded-xl shadow-xl flex flex-col items-center gap-md transform animate-bounce-short">
              <span className="material-symbols-outlined text-[48px] text-primary">room_service</span>
              <p className="font-headline-md text-headline-md text-center">Pelayan akan segera datang ^^</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
