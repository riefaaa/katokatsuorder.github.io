import React from 'react';

export function Header() {
  return (
    <header className="bg-surface docked full-width top-0 border-b-2 border-outline-variant shadow-sm z-50 sticky">
      <div className="flex justify-between items-center w-full px-margin-mobile py-sm">
        <div className="flex items-center gap-sm">
          <span className="material-symbols-outlined text-primary">restaurant</span>
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile font-black tracking-tight text-primary">KATO</h1>
        </div>
        <div className="bg-primary-container/10 px-4 py-1.5 rounded-full border border-primary/20">
          <span className="font-label-lg text-label-lg text-primary font-bold">Meja 05</span>
        </div>
      </div>
    </header>
  );
}
