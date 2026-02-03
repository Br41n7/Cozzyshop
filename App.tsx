
import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ART_PIECES, ARTISTS } from './constants';
import { ArtPiece, Artist, ViewState } from './types';
import Navbar from './components/Navbar';
import ArtCard from './components/ArtCard';
import ArtAssistant from './components/ArtAssistant';
import FeaturedCarousel from './components/FeaturedCarousel';
import ArtistProfile from './components/ArtistProfile';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('gallery');
  const [selectedArt, setSelectedArt] = useState<ArtPiece | null>(null);
  const [selectedArtist, setSelectedArtist] = useState<Artist | null>(null);
  const [cart, setCart] = useState<ArtPiece[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  
  // Filtering States
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [priceRange, setPriceRange] = useState<number>(10000);
  const [selectedStyle, setSelectedStyle] = useState<string>('All');

  // Simulated Stripe Payment State
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Derived unique styles for filter
  const allStyles = useMemo(() => {
    const styles = new Set(ART_PIECES.map(a => a.style));
    return ['All', ...Array.from(styles)];
  }, []);

  const filteredArt = useMemo(() => {
    return ART_PIECES.filter(art => {
      const matchesCategory = activeCategory === 'All' || art.category === activeCategory;
      const matchesStyle = selectedStyle === 'All' || art.style === selectedStyle;
      const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            art.artistName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            art.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPrice = art.price <= priceRange;
      return matchesCategory && matchesStyle && matchesSearch && matchesPrice;
    });
  }, [activeCategory, selectedStyle, searchQuery, priceRange]);

  const featuredArt = useMemo(() => ART_PIECES.slice(0, 3), []);

  const handleArtClick = (art: ArtPiece) => {
    setSelectedArt(art);
    setView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleArtistClick = (artistId: string) => {
    const artist = ARTISTS.find(a => a.id === artistId);
    if (artist) {
      setSelectedArtist(artist);
      setView('artist');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const addToCart = (art: ArtPiece) => {
    setCart(prev => [...prev, art]);
    setToast(`Added "${art.title}" to your collection`);
  };

  const removeFromCart = (index: number) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const totalPrice = useMemo(() => cart.reduce((sum, item) => sum + item.price, 0), [cart]);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate API call to Stripe
    await new Promise(resolve => setTimeout(resolve, 2500));
    setIsProcessing(false);
    setView('success');
    setCart([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-50">
      <Navbar onNavigate={(v) => setView(v)} cartCount={cart.length} />

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[60] bg-stone-900 text-white px-6 py-3 rounded-full shadow-2xl text-sm font-medium flex items-center gap-3"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-emerald-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {view === 'gallery' && (
            <motion.div 
              key="gallery"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <FeaturedCarousel items={featuredArt} onItemClick={handleArtClick} />

              {/* Filtering Bar */}
              <section className="bg-white border-b border-stone-200 sticky top-20 z-40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                  <div className="flex flex-col lg:flex-row gap-8 items-center justify-between">
                    {/* Search */}
                    <div className="relative w-full lg:w-96">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                      <input 
                        type="text" 
                        placeholder="Search artworks, artists, styles..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-stone-100 border-none outline-none text-sm focus:ring-1 focus:ring-amber-900 transition-all rounded"
                      />
                    </div>

                    {/* Filters */}
                    <div className="flex flex-wrap gap-4 items-center justify-center lg:justify-end w-full">
                      <select 
                        value={activeCategory}
                        onChange={(e) => setActiveCategory(e.target.value)}
                        className="bg-transparent text-[10px] uppercase tracking-widest font-bold border-b-2 border-stone-200 pb-1 outline-none focus:border-amber-900 cursor-pointer"
                      >
                        {['All', 'Painting', 'Sculpture', 'Digital', 'Photography', 'Cloth Art', 'Wall Art'].map(c => <option key={c} value={c}>{c} Categories</option>)}
                      </select>

                      <select 
                        value={selectedStyle}
                        onChange={(e) => setSelectedStyle(e.target.value)}
                        className="bg-transparent text-[10px] uppercase tracking-widest font-bold border-b-2 border-stone-200 pb-1 outline-none focus:border-amber-900 cursor-pointer"
                      >
                        {allStyles.map(s => <option key={s} value={s}>{s} Styles</option>)}
                      </select>

                      <div className="flex items-center gap-4 ml-4">
                        <span className="text-[10px] uppercase tracking-widest text-stone-400 font-bold">Max: ${priceRange.toLocaleString()}</span>
                        <input 
                          type="range" 
                          min="0" 
                          max="10000" 
                          step="500"
                          value={priceRange}
                          onChange={(e) => setPriceRange(parseInt(e.target.value))}
                          className="w-32 accent-amber-900"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section id="collection" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="mb-12">
                  <h3 className="text-4xl font-serif">The Cozzy Collection</h3>
                  <p className="text-stone-400 text-sm mt-2">{filteredArt.length} pieces available for your space</p>
                </div>

                {filteredArt.length > 0 ? (
                  <motion.div 
                    layout
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12"
                  >
                    <AnimatePresence mode="popLayout">
                      {filteredArt.map(art => (
                        <motion.div 
                          key={art.id}
                          layout
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          transition={{ duration: 0.4 }}
                        >
                          <ArtCard 
                            art={art} 
                            onClick={handleArtClick}
                            onAddToCart={addToCart}
                          />
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </motion.div>
                ) : (
                  <div className="text-center py-20 bg-white border border-stone-100 rounded-lg">
                    <p className="font-serif italic text-stone-400 text-lg">Nothing quite matches your request. Try something broader.</p>
                    <button 
                      onClick={() => {
                        setSearchQuery('');
                        setActiveCategory('All');
                        setSelectedStyle('All');
                        setPriceRange(10000);
                      }}
                      className="mt-6 text-xs uppercase tracking-widest font-bold text-amber-900 border-b border-amber-900"
                    >
                      Reset filters
                    </button>
                  </div>
                )}
              </section>
            </motion.div>
          )}

          {view === 'detail' && selectedArt && (
            <motion.section 
              key="detail"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
            >
              <button 
                onClick={() => setView('gallery')}
                className="flex items-center gap-2 text-stone-500 hover:text-stone-900 transition-colors mb-12 text-xs uppercase tracking-widest font-bold"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Collection
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                <div className="bg-white p-4 art-card-shadow h-fit rounded-lg">
                  <img src={selectedArt.imageUrl} alt={selectedArt.title} className="w-full h-auto object-contain rounded" />
                </div>
                
                <div className="flex flex-col">
                  <p className="text-xs uppercase tracking-[0.3em] text-stone-400 font-bold mb-4">{selectedArt.category} &bull; {selectedArt.style}</p>
                  <h2 className="text-5xl font-serif text-stone-900 mb-2">{selectedArt.title}</h2>
                  <button 
                    onClick={() => handleArtistClick(selectedArt.artistId)}
                    className="text-2xl italic text-stone-600 font-serif mb-8 text-left hover:text-amber-800 transition-colors"
                  >
                    by {selectedArt.artistName}
                  </button>
                  
                  <div className="h-px w-full bg-stone-200 mb-8"></div>
                  <p className="text-stone-600 text-lg leading-relaxed mb-10">{selectedArt.description}</p>

                  <div className="grid grid-cols-2 gap-8 mb-12">
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-stone-400 font-bold mb-1">Dimensions</p>
                      <p className="text-stone-800 font-medium">{selectedArt.dimensions}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-stone-400 font-bold mb-1">Year Created</p>
                      <p className="text-stone-800 font-medium">{selectedArt.year}</p>
                    </div>
                  </div>

                  <div className="mt-auto pt-8 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-stone-400 font-bold mb-1">Acquisition Price</p>
                      <p className="text-4xl font-serif text-stone-900">${selectedArt.price.toLocaleString()}</p>
                    </div>
                    <button 
                      onClick={() => addToCart(selectedArt)}
                      className="w-full sm:w-auto bg-amber-900 text-white px-12 py-5 text-xs font-bold uppercase tracking-[0.2em] hover:bg-amber-800 transition-all active:scale-95 rounded"
                    >
                      Add to Collection
                    </button>
                  </div>
                </div>
              </div>
            </motion.section>
          )}

          {view === 'artist' && selectedArtist && (
            <ArtistProfile 
              artist={selectedArtist} 
              artworks={ART_PIECES.filter(a => a.artistId === selectedArtist.id)}
              onArtClick={handleArtClick}
              onAddToCart={addToCart}
              onBack={() => setView('gallery')}
            />
          )}

          {view === 'cart' && (
            <motion.section 
              key="cart"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24"
            >
              <h2 className="text-4xl font-serif text-stone-900 mb-12 text-center">Your Collection Bag</h2>
              {cart.length === 0 ? (
                <div className="text-center py-20 bg-stone-100 border border-dashed border-stone-300 rounded-lg">
                  <p className="text-stone-500 font-serif italic mb-8">Your collection is empty. Let's find some inspiration.</p>
                  <button onClick={() => setView('gallery')} className="bg-amber-900 text-white px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-amber-800 transition-colors rounded">Explore Gallery</button>
                </div>
              ) : (
                <div className="space-y-8">
                  {cart.map((item, idx) => (
                    <motion.div 
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      key={`${item.id}-${idx}`} 
                      className="flex gap-6 items-center bg-white p-4 border border-stone-100 art-card-shadow rounded-lg"
                    >
                      <img src={item.imageUrl} className="w-24 h-24 object-cover rounded" alt={item.title} />
                      <div className="flex-1">
                        <h4 className="font-serif text-lg">{item.title}</h4>
                        <p className="text-stone-500 text-sm italic">{item.artistName}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-stone-900">${item.price.toLocaleString()}</p>
                        <button onClick={() => removeFromCart(idx)} className="text-xs text-red-500 hover:text-red-700 uppercase tracking-widest font-bold mt-2">Remove</button>
                      </div>
                    </motion.div>
                  ))}
                  <div className="mt-12 pt-12 border-t border-stone-200 flex flex-col items-end">
                    <div className="mb-8 text-right">
                      <p className="text-xs uppercase tracking-widest text-stone-400 font-bold mb-2">Total Value</p>
                      <p className="text-5xl font-serif text-stone-900">${totalPrice.toLocaleString()}</p>
                    </div>
                    <button 
                      onClick={() => setView('checkout')}
                      className="w-full bg-stone-900 text-white py-5 text-xs font-bold uppercase tracking-[0.3em] hover:bg-amber-900 transition-colors rounded shadow-lg"
                    >
                      Secure Checkout with Stripe
                    </button>
                  </div>
                </div>
              )}
            </motion.section>
          )}

          {view === 'checkout' && (
            <motion.section 
              key="checkout"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-xl mx-auto px-4 py-24"
            >
              <div className="bg-white p-8 rounded-xl art-card-shadow border border-stone-100">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 bg-indigo-600 rounded flex items-center justify-center text-white font-bold">S</div>
                  <h2 className="text-xl font-bold text-stone-900">Checkout</h2>
                </div>

                <div className="mb-8 p-4 bg-stone-50 rounded-lg flex justify-between items-center">
                  <div>
                    <p className="text-xs text-stone-400 uppercase font-bold tracking-widest">Paying to</p>
                    <p className="font-medium">CozzyShop Arts</p>
                  </div>
                  <p className="text-2xl font-bold">${totalPrice.toLocaleString()}</p>
                </div>

                <form onSubmit={handleCheckout} className="space-y-6">
                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-500 mb-2">Email</label>
                    <input type="email" required placeholder="collector@email.com" className="stripe-input" />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-500 mb-2">Card Information</label>
                    <div className="space-y-4">
                      <input type="text" required placeholder="1234 5678 1234 5678" className="stripe-input" />
                      <div className="grid grid-cols-2 gap-4">
                        <input type="text" required placeholder="MM / YY" className="stripe-input" />
                        <input type="text" required placeholder="CVC" className="stripe-input" />
                      </div>
                    </div>
                  </div>

                  <button 
                    disabled={isProcessing}
                    className="w-full bg-indigo-600 text-white py-4 rounded-lg font-bold hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
                  >
                    {isProcessing ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Processing...
                      </>
                    ) : (
                      `Pay $${totalPrice.toLocaleString()}`
                    )}
                  </button>
                </form>

                <p className="text-center mt-6 text-xs text-stone-400">
                  Powered by <span className="font-bold text-stone-600">Stripe</span>
                </p>
              </div>
            </motion.section>
          )}

          {view === 'success' && (
            <motion.section 
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-lg mx-auto px-4 py-32 text-center"
            >
              <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-4xl font-serif text-stone-900 mb-4">Payment Successful</h2>
              <p className="text-stone-500 mb-12">Congratulations on your new acquisition. A specialist from CozzyShop Arts will contact you shortly regarding delivery arrangements.</p>
              <button 
                onClick={() => setView('gallery')}
                className="bg-stone-900 text-white px-10 py-4 text-xs font-bold uppercase tracking-widest hover:bg-amber-900 transition-colors rounded"
              >
                Back to Gallery
              </button>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      <footer className="bg-stone-900 text-stone-400 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <h2 className="text-2xl font-serif text-white tracking-widest uppercase mb-6">Cozzy<span className="text-amber-600">Shop</span> Arts</h2>
              <p className="max-w-sm text-sm leading-relaxed mb-8">CozzyShop is a boutique sanctuary for art lovers. We believe every wall deserves a story, and every collector deserves a cozy experience.</p>
              <div className="flex space-x-6">
                <a href="#" className="hover:text-white transition-colors">Instagram</a>
                <a href="#" className="hover:text-white transition-colors">Artsy</a>
                <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
              </div>
            </div>
            <div>
              <h4 className="text-white text-xs uppercase tracking-widest font-bold mb-6">Artists</h4>
              <ul className="space-y-4 text-sm">
                {ARTISTS.map(a => (
                  <li key={a.id}>
                    <button onClick={() => handleArtistClick(a.id)} className="hover:text-white transition-colors">{a.name}</button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white text-xs uppercase tracking-widest font-bold mb-6">Contact</h4>
              <ul className="space-y-4 text-sm">
                <li>42 Boutique Lane, Art District</li>
                <li>concierge@cozzyshop.art</li>
                <li>+1 (555) 987-6543</li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-stone-800 text-[10px] uppercase tracking-widest flex flex-col md:flex-row justify-between items-center gap-4">
            <p>&copy; 2024 CozzyShop Arts. Crafted with care for collectors.</p>
            <div className="flex space-x-8">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Sale</a>
            </div>
          </div>
        </div>
      </footer>

      <ArtAssistant />
    </div>
  );
};

export default App;
