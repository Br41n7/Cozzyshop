
import React from 'react';
import { ArtPiece } from '../types';

interface ArtCardProps {
  art: ArtPiece;
  onClick: (art: ArtPiece) => void;
  onAddToCart: (art: ArtPiece) => void;
}

const ArtCard: React.FC<ArtCardProps> = ({ art, onClick, onAddToCart }) => {
  return (
    <div className="group relative bg-white overflow-hidden art-card-shadow transition-all duration-500 hover:-translate-y-2">
      <div 
        className="aspect-[3/4] overflow-hidden cursor-pointer bg-stone-100"
        onClick={() => onClick(art)}
      >
        <img 
          src={art.imageUrl} 
          alt={art.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <div>
            <div className="flex gap-2 mb-1">
              <p className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold">{art.category}</p>
              <span className="text-[10px] text-stone-300">&bull;</span>
              <p className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold">{art.style}</p>
            </div>
            <h3 className="text-xl font-serif text-stone-800 leading-tight group-hover:text-stone-600 transition-colors">{art.title}</h3>
            <p className="text-sm italic text-stone-500">{art.artistName}</p>
          </div>
          <p className="text-lg font-medium text-stone-900">${art.price.toLocaleString()}</p>
        </div>
        
        <div className="mt-6 flex gap-2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button 
            onClick={() => onClick(art)}
            className="flex-1 py-2 px-4 border border-stone-900 text-stone-900 text-xs uppercase tracking-widest font-semibold hover:bg-stone-900 hover:text-white transition-all duration-300"
          >
            Details
          </button>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(art);
            }}
            className="p-2 bg-stone-900 text-white hover:bg-stone-700 transition-colors"
            title="Add to Cart"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ArtCard;
