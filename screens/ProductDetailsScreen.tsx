
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useApp } from '../state/AppContext';
import { ArrowLeft, Clock, Share2, Plus, Minus, Heart, Search, ChevronDown, Tag, Sparkles } from 'lucide-react';

export const ProductDetailsScreen = () => {
  const { selectedProduct, navigate, addToCart, removeFromCart, cart, products, setSelectedProduct } = useApp();
  const [selectedUnitIndex, setSelectedUnitIndex] = useState(0);
  const [showDetails, setShowDetails] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [selectedProduct]);

  if (!selectedProduct) {
    navigate('Home');
    return null;
  }

  // Exact discount percentage calculation logic
  const getDiscountData = (p: any) => {
    let pct = 0;
    if (p.oldPrice && p.oldPrice > p.price) {
      pct = Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);
    } else if (p.discount && p.discount.includes('%')) {
      pct = parseInt(p.discount);
    }
    return {
      percentage: pct,
      label: pct > 0 ? `${pct}% OFF` : p.discount
    };
  };

  const discountInfo = useMemo(() => getDiscountData(selectedProduct), [selectedProduct]);

  // PROFESSIONAL 2X CALCULATION: (2 * MRP) - (Discount% of 2*MRP)
  const unitOptions = useMemo(() => {
    const p = selectedProduct;
    const singleMrp = p.oldPrice || Math.round(p.price * 1.25);
    const discRate = discountInfo.percentage / 100;

    // Option 1: Standard Unit
    const option1 = {
      unit: p.unit,
      price: p.price,
      oldPrice: singleMrp,
      savings: singleMrp - p.price
    };

    // Option 2: 2x Unit (Bulk) - Double the MRP and then subtract the fixed discount percentage
    const bulkMrp = singleMrp * 2;
    const bulkPrice = Math.round(bulkMrp * (1 - discRate));

    const option2 = {
      unit: `2 x (${p.unit})`,
      price: bulkPrice,
      oldPrice: bulkMrp,
      savings: bulkMrp - bulkPrice
    };

    return [option1, option2];
  }, [selectedProduct, discountInfo]);

  const currentOption = unitOptions[selectedUnitIndex];
  const cartItem = cart.find(i => i.id === selectedProduct.id);
  const qty = cartItem ? cartItem.quantity : 0;
  
  const handleScroll = () => {
    if (scrollRef.current) {
      const scrollPosition = scrollRef.current.scrollLeft;
      const width = scrollRef.current.offsetWidth;
      const index = Math.round(scrollPosition / width);
      setActiveImageIndex(index);
    }
  };

  const similarProducts = products.filter(p => p.category === selectedProduct.category && p.id !== selectedProduct.id).slice(0, 10);

  return (
    <div className="min-h-screen pb-48 relative animate-fade-in font-sans bg-white overflow-x-hidden">
      
      {/* Top Header Navigation */}
      <div className="bg-transparent p-4 flex items-center justify-between absolute top-0 left-0 right-0 z-20">
         <button onClick={() => navigate('Home')} className="bg-white/90 p-2.5 rounded-full shadow-md active:scale-90 transition-transform">
            <ArrowLeft className="text-dark" size={20} strokeWidth={3} />
         </button>
         <div className="flex gap-3">
            <button className="bg-white/90 p-2.5 rounded-full shadow-md active:scale-90 transition-transform">
                <Heart className="text-dark" size={20} strokeWidth={2.5} />
            </button>
            <button className="bg-white/90 p-2.5 rounded-full shadow-md active:scale-90 transition-transform">
                <Search className="text-dark" size={20} strokeWidth={2.5} />
            </button>
            <button className="bg-white/90 p-2.5 rounded-full shadow-md active:scale-90 transition-transform">
                <Share2 className="text-dark" size={20} strokeWidth={2.5} />
            </button>
         </div>
      </div>

      {/* Hero Product Image Section */}
      <div className="relative h-[48vh] w-full bg-white flex flex-col items-center justify-center pt-10 border-b border-gray-50">
        <div 
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar w-full h-full"
        >
          <div className="min-w-full flex justify-center items-center snap-center p-10">
             <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-contain max-h-[32vh]" />
          </div>
          <div className="min-w-full flex justify-center items-center snap-center p-10">
             <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-contain max-h-[32vh] opacity-30" />
          </div>
        </div>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
          {[0, 1].map((idx) => (
            <div key={idx} className={`h-1.5 rounded-full transition-all duration-300 ${activeImageIndex === idx ? 'w-6 bg-[#0C831F]' : 'w-1.5 bg-gray-200'}`} />
          ))}
        </div>
      </div>

      {/* Product Information */}
      <div className="px-5 py-4 space-y-4">
         <div className="flex items-center gap-1.5 bg-[#F4FDF6] w-fit px-3 py-1 rounded-lg border border-[#0C831F]/10">
            <Clock size={12} className="text-[#0C831F]" strokeWidth={3} />
            <span className="text-[10px] font-black text-[#0C831F] uppercase tracking-wider">Instant Delivery</span>
         </div>

         <h1 className="text-2xl font-black text-dark tracking-tight leading-tight">{selectedProduct.name}</h1>

         {/* SELECT UNIT HEADER WITH BLUE DISCOUNT BADGE */}
         <div className="pt-2 space-y-4">
            <div className="flex items-center gap-3">
                <h3 className="font-black text-gray-400 text-[11px] uppercase tracking-[0.2em]">Select Unit</h3>
                {discountInfo.label && (
                    <div className="bg-[#2563EB] text-white text-[10px] font-black px-3 py-1.5 rounded-full uppercase shadow-md flex items-center gap-1.5 animate-slide-up transform translate-y-[-1px]">
                        <Tag size={12} strokeWidth={3} />
                        {discountInfo.label}
                    </div>
                )}
            </div>
            
            <div className="flex gap-3">
                {unitOptions.map((option, idx) => (
                    <button 
                        key={idx}
                        onClick={() => setSelectedUnitIndex(idx)}
                        className={`flex-1 rounded-2xl border-2 transition-all p-3 text-center h-16 flex flex-col items-center justify-center font-black uppercase tracking-wider ${selectedUnitIndex === idx ? 'bg-[#F4FDF6] border-[#0C831F] text-[#0C831F] shadow-sm' : 'bg-white border-gray-100 text-gray-400'}`}
                    >
                        <span className="text-xs">{option.unit}</span>
                        {idx === 1 && (
                            <span className="text-[8px] bg-primary/10 text-primary px-1.5 rounded-full mt-0.5 animate-pulse">Save ₹{option.savings} Bulk Offer</span>
                        )}
                    </button>
                ))}
            </div>

            <div className="pt-1 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="text-2xl font-black text-dark leading-none">₹{currentOption.price}</span>
                    {currentOption.oldPrice && (
                        <span className="text-sm text-graytext line-through font-bold">MRP ₹{currentOption.oldPrice}</span>
                    )}
                </div>
                {currentOption.savings > 0 && (
                    <div className="flex items-center gap-1 text-[#0C831F] font-black text-[10px] uppercase">
                        <Sparkles size={12} />
                        You Saved ₹{currentOption.savings}
                    </div>
                )}
            </div>
         </div>

         {/* Collapsible Product Info */}
         <div className="pt-4 border-t border-gray-50">
            <button 
                onClick={() => setShowDetails(!showDetails)}
                className="w-full flex items-center justify-between py-2"
            >
                <span className="font-black text-[#0C831F] text-sm">Full Product Information</span>
                <ChevronDown size={18} className={`text-[#0C831F] transition-transform duration-300 ${showDetails ? 'rotate-180' : ''}`} />
            </button>
            {showDetails && (
                <div className="py-3 animate-fade-in text-xs text-graytext leading-relaxed font-medium">
                    {selectedProduct.description || 'Quality sourced fresh product from VegHaat. We ensure zero compromise on quality and nutrition for our customers.'}
                </div>
            )}
         </div>

         {/* SIMILAR ITEMS SECTION WITH SPACE AND TAGS */}
         <div className="pt-6 pb-10">
            <div className="flex items-center gap-2 mb-5">
               <div className="w-1.5 h-6 bg-primary rounded-full"></div>
               <h3 className="font-black text-dark text-lg uppercase tracking-tight">Similar Items</h3>
            </div>
            
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-6 -mx-5 px-5">
                {similarProducts.map((p) => {
                  const pDiscountData = getDiscountData(p);
                  return (
                    <div key={p.id} className="min-w-[155px] bg-white rounded-2xl p-3 border border-gray-100 shadow-sm flex flex-col relative group h-full overflow-hidden">
                        {/* BLUE DISCOUNT TAG (MATCHES PRODUCT LIST STYLE) */}
                        {pDiscountData.label && (
                            <div className="absolute top-0 left-0 bg-[#2563EB] text-white text-[9px] font-black px-2 py-1 rounded-br-xl z-20 shadow-md flex items-center gap-1">
                                <Tag size={8} strokeWidth={3} />
                                {pDiscountData.label}
                            </div>
                        )}

                        <div onClick={() => { setSelectedProduct(p); navigate('ProductDetails'); }} className="h-32 w-full flex items-center justify-center mb-2 bg-gray-50/20 rounded-xl cursor-pointer">
                            <img src={p.image} className="h-24 w-24 object-contain" alt={p.name} />
                        </div>
                        
                        <div className="absolute bottom-24 right-3">
                             <button onClick={(e) => addToCart(p, e)} className="bg-white border border-[#0C831F]/30 text-[#0C831F] text-[9px] font-black px-4 py-1.5 rounded-lg shadow-sm active:scale-95 transition-transform uppercase">
                                ADD
                             </button>
                        </div>

                        <div className="mt-3 flex-1 flex flex-col">
                            <p className="text-[11px] font-bold text-dark h-8 line-clamp-2 leading-tight">{p.name}</p>
                            <div className="mt-auto pt-2">
                                <p className="text-[9px] text-graytext font-black uppercase mb-1">{p.unit}</p>
                                <div className="flex items-center gap-1.5">
                                    <span className="text-xs font-black text-dark">₹{p.price}</span>
                                    {p.oldPrice && <span className="text-[9px] text-graytext line-through font-bold">₹{p.oldPrice}</span>}
                                </div>
                            </div>
                        </div>
                    </div>
                  );
                })}
            </div>
         </div>
      </div>

      {/* Sticky Bottom Action Bar */}
      <div className="fixed bottom-[60px] left-0 right-0 bg-white shadow-[0_-10px_30px_rgba(0,0,0,0.08)] p-4 pt-3 flex items-center justify-between z-[55] rounded-t-[24px] border-t border-gray-100">
         <div className="flex flex-col">
            <p className="text-[10px] font-black text-dark mb-0.5 uppercase tracking-tighter">{currentOption.unit}</p>
            <div className="flex items-center gap-2">
                <span className="text-xl font-black text-dark leading-none">₹{currentOption.price}</span>
                {currentOption.oldPrice && (
                    <span className="text-[11px] text-graytext font-bold uppercase tracking-tighter line-through">
                        MRP ₹{currentOption.oldPrice}
                    </span>
                )}
            </div>
         </div>

         <div className="min-w-[160px]">
            {qty === 0 ? (
                <button 
                   onClick={(e) => addToCart(selectedProduct, e)}
                   className="w-full bg-[#0C831F] text-white font-black py-4 rounded-xl shadow-lg active:scale-95 transition-all text-sm uppercase tracking-widest"
                >
                   Add to cart
                </button>
            ) : (
                <div className="flex items-center justify-between bg-[#0C831F] text-white rounded-xl h-12 px-6 shadow-md">
                    <button onClick={() => removeFromCart(selectedProduct.id)} className="p-1"><Minus size={18} strokeWidth={3} /></button>
                    <span className="text-lg font-black">{qty}</span>
                    <button onClick={(e) => addToCart(selectedProduct, e)} className="p-1"><Plus size={18} strokeWidth={3} /></button>
                </div>
            )}
         </div>
      </div>

      <div className="h-20"></div>
    </div>
  );
};
