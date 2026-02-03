
import React from 'react';
import { motion } from 'framer-motion';
import { Artist, ArtPiece } from '../types';
import ArtCard from './ArtCard';

interface ArtistProfileProps {
  artist: Artist;
  artworks: ArtPiece[];
  onArtClick: (art: ArtPiece) => void;
  onAddToCart: (art: ArtPiece) => void;
  onBack: () => void;
}

const ArtistProfile: React.FC<ArtistProfileProps> = ({ artist, artworks, onArtClick, onAddToCart, onBack }) => {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
    >
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-stone-500 hover:text-stone-900 transition-colors mb-12 text-xs uppercase tracking-widest font-bold"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Gallery
      </button>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-24">
        <div className="md:col-span-1">
          <div className="sticky top-32">
            <div className="aspect-square overflow-hidden mb-8 art-card-shadow grayscale hover:grayscale-0 transition-all duration-700">
              <img src={artist.avatarUrl} alt={artist.name} className="w-full h-full object-cover" />
            </div>
            <h2 className="text-4xl font-serif text-stone-900 mb-2">{artist.name}</h2>
            <div className="h-1 w-12 bg-stone-900 mb-6"></div>
            <div className="flex gap-4">
              <a href="#" className="text-xs uppercase tracking-widest text-stone-400 hover:text-stone-900">Instagram</a>
              <a href="#" className="text-xs uppercase tracking-widest text-stone-400 hover:text-stone-900">Portfolio</a>
            </div>
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="mb-12">
            <h3 className="text-xs uppercase tracking-[0.3em] text-stone-400 font-bold mb-6">Biography</h3>
            <p className="text-xl text-stone-600 font-serif italic leading-relaxed mb-10">
              "{artist.philosophy}"
            </p>
            <p className="text-stone-700 leading-relaxed text-lg whitespace-pre-wrap">
              {artist.bio}
            </p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.3em] text-stone-400 font-bold mb-8">Works in Gallery</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {artworks.map(art => (
                <ArtCard 
                  key={art.id} 
                  art={art} 
                  onClick={onArtClick} 
                  onAddToCart={onAddToCart} 
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default ArtistProfile;
