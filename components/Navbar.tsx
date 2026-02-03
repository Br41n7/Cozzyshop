
import React from 'react';

interface NavbarProps {
  onNavigate: (view: 'gallery' | 'cart') => void;
  cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, cartCount }) => {
  return (
    <nav className="sticky top-0 z-50 bg-stone-50/80 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div 
            className="flex-shrink-0 flex items-center cursor-pointer" 
            onClick={() => onNavigate('gallery')}
          >
            <h1 className="text-2xl font-serif tracking-tight uppercase text-stone-900">
              Cozzy<span className="text-amber-700 font-bold italic">Shop</span> <span className="text-stone-400 font-light lowercase text-lg ml-1">Arts</span>
            </h1>
          </div>
          
          <div className="hidden md:flex items-center space-x-8 uppercase tracking-widest text-xs font-medium text-stone-600">
            <button onClick={() => onNavigate('gallery')} className="hover:text-amber-800 transition-colors">Exhibitions</button>
            <button className="hover:text-amber-800 transition-colors">Artists</button>
            <button className="hover:text-amber-800 transition-colors">About</button>
            <button className="hover:text-amber-800 transition-colors">Visit</button>
          </div>

          <div className="flex items-center space-x-6">
            <button 
              onClick={() => onNavigate('cart')}
              className="relative p-2 text-stone-700 hover:text-amber-800 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-[10px] font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-amber-800 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="md:hidden p-2 text-stone-700">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
