import React from 'react';

interface CartItemProps {
  name: string;
  price: number;
  quantity: number;
  image: string;
  imageAlt: string;
  note?: string;
  onIncrease: () => void;
  onDecrease: () => void;
}

export function CartItem({
  name,
  price,
  quantity,
  image,
  imageAlt,
  note,
  onIncrease,
  onDecrease
}: CartItemProps) {
  return (
    <div className="bento-card rounded-xl p-md flex flex-col gap-sm overflow-hidden relative">
      <div className="flex gap-md">
        <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
          <img className="w-full h-full object-cover" alt={imageAlt} src={image} />
        </div>
        
        <div className="flex-grow flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <h3 className="font-headline-md text-[18px] text-on-surface">{name}</h3>
            <span className="font-label-lg text-label-lg text-primary">
              Rp {price.toLocaleString('id-ID')}
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="font-label-md text-label-md bg-secondary-container/20 text-secondary px-2 py-0.5 rounded-md">
              Qty: {quantity}
            </span>
            <div className="flex items-center gap-xs">
              <button 
                onClick={onDecrease}
                className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:bg-primary-container/20 transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">remove</span>
              </button>
              <button 
                onClick={onIncrease}
                className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:bg-primary-container/20 transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">add</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {note && (
        <div className="bg-surface-container-low p-sm rounded-lg border-l-4 border-primary/40 flex items-start gap-xs">
          <span className="material-symbols-outlined text-primary text-[16px] mt-0.5">sticky_note_2</span>
          <p className="font-body-md text-label-md text-on-surface-variant italic">"{note}"</p>
        </div>
      )}
    </div>
  );
}
