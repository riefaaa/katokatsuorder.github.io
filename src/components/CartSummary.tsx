import React from 'react';

interface CartSummaryProps {
  subtotal: number;
  serviceFee: number;
}

export function CartSummary({ subtotal, serviceFee }: CartSummaryProps) {
  const total = subtotal + serviceFee;
  
  return (
    <div className="bento-card bg-primary-container/5 rounded-2xl p-lg border-2 border-primary/10">
      <div className="flex flex-col gap-sm">
        <div className="flex justify-between items-center text-on-surface-variant">
          <span className="font-body-md text-body-md">Subtotal</span>
          <span className="font-label-lg text-label-lg">Rp {subtotal.toLocaleString('id-ID')}</span>
        </div>
        <div className="flex justify-between items-center text-on-surface-variant">
          <span className="font-body-md text-body-md">Biaya Layanan</span>
          <span className="font-label-lg text-label-lg">{serviceFee === 0 ? 'Gratis' : `Rp ${serviceFee.toLocaleString('id-ID')}`}</span>
        </div>
        <div className="h-px bg-outline-variant/30 my-base"></div>
        <div className="flex justify-between items-center text-on-surface">
          <span className="font-headline-md text-headline-md">Total</span>
          <span className="font-headline-md text-headline-md text-primary">Rp {total.toLocaleString('id-ID')}</span>
        </div>
      </div>
    </div>
  );
}
