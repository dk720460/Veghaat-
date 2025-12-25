
import React, { useState, useMemo, useEffect, memo } from 'react';
import { useApp } from '../state/AppContext';
import { FloatingCart } from '../components/FloatingCart';
import { ArrowLeft, Search, Plus, Minus, Clock, Heart, ChevronRight, Tag, Flame, Trophy, Zap, AlertCircle } from 'lucide-react';
import { Product } from '../types';

const ListProductCard = memo(({ product }: { product: Product }) => {
  const { cart, addToCart, removeFromCart, setSelectedProduct, navigate } = useApp();

  const isOutOfStock = product.stockStatus === 'Out of Stock';

  const qty = useMemo(() => {
    return cart.find(i => i.id === product.id)?.quantity || 0;
  }, [cart, product.id]);

  const discountPct = useMemo(() => {
    if (product.oldPrice && product.oldPrice > product.price) {
      return Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
    }
    return 0;
  }, [product.price, product.oldPrice]);

  const displayDiscount = discountPct > 0 ? `${discountPct}% OFF` : product.discount;

  const offerTag = useMemo(() => {
    if (isOutOfStock) return { label: 'OUT OF STOCK', color: 'text-gray-400', icon: <AlertCircle size={8} /> };
    
    // Priority to Admin Tags
    if (product.specialTag && product.specialTag !== 'None') {
        const tag = product.specialTag.toUpperCase();
        if (tag === 'BEST SELLER') return { label: tag, color: 'text-[#0C831F]', icon: <Trophy size={8} /> };
        if (tag === 'HOT DEAL') return { label: tag, color: 'text-[#DC2626]', icon: <Flame size={8} /> };
        if (tag === 'LIMITED OFFER' || tag === 'LIMITED STOCK') return { label: tag, color: 'text-[#EA580C]', icon: <Zap size={8} /> };
        if (tag === 'TRENDING') return { label: tag, color: 'text-[#2563EB]', icon: <Tag size={8} /> };
        return { label: tag, color: 'text-primary', icon: <Tag size={8} /> };
    }

    // Auto HOT DEAL logic
    if (discountPct >= 25) return { label: 'HOT DEAL', color: 'text-[#DC2626]', icon: <Flame size={8} /> };
    
    return null;
  }, [isOutOfStock, discountPct, product.specialTag]);

  const handleProductClick = () => {
    setSelectedProduct(product);
    navigate('ProductDetails');
  };

  return (
    <div className={`bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col p-3 relative h-full ${isOutOfStock ? 'opacity-70' : ''}`}>
      {displayDiscount && (
         <div className="absolute top-0 left-0 bg-[#2563EB] text-white text-[9px] font-black px-2 py-1 rounded-br-xl z-20 shadow-md flex items-center gap-1">
            <Tag size={8} strokeWidth={3} />
            {displayDiscount}
         </div>
      )}

      <button className="absolute top-2 right-2 z-10 p-1 text-gray-300 hover:text-red-500 transition-colors">
        <Heart size={18} />
      </button>

      <div 
        onClick={handleProductClick} 
        className="h-32 w-full flex items-center justify-center mb-2 cursor-pointer relative bg-gray-50/30 rounded-xl overflow-hidden aspect-square"
      >
        <img 
          src={product.image} 
          alt={product.name} 
          className={`h-28 w-28 object-contain ${isOutOfStock ? 'grayscale scale-90' : ''}`} 
          loading="lazy" 
        />
        {isOutOfStock && (
            <div className="absolute inset-0 bg-black/5 flex items-center justify-center z-10">
                <span className="bg-white/90 text-red-600 text-[10px] font-black px-2 py-1 rounded-lg shadow-sm border border-red-100 uppercase tracking-widest rotate-[-12deg]">Sold Out</span>
            </div>
        )}
      </div>
      
      <div className="flex-1 flex flex-col">
        <h4 
          onClick={handleProductClick} 
          className="font-bold text-dark text-[11px] leading-tight line-clamp-2 h-8 cursor-pointer mb-0.5"
        >
          {product.name}
        </h4>

        {/* PROFESSIONAL TAGLINE POSITIONED EXACTLY ABOVE UNIT */}
        <div className="h-4 flex items-center">
            {offerTag && (
                <div className={`${offerTag.color} text-[8px] font-black uppercase tracking-wider flex items-center gap-1`}>
                    {offerTag.icon}
                    {offerTag.label}
                </div>
            )}
        </div>

        <p className="text-[10px] font-bold text-gray-400 mb-0.5">{product.unit}</p>

        <div className="flex items-center gap-1 mt-1">
            <Clock size={10} className="text-[#0C831F]" />
            <span className="text-[9px] font-extrabold text-[#0C831F] uppercase">8 MINS</span>
        </div>

        <div className="flex justify-between items-end mt-auto pt-2">
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
               <span className="font-black text-dark text-xs">₹{product.price}</span>
               {product.oldPrice && (
                 <span className="text-[9px] text-graytext line-through">₹{product.oldPrice}</span>
               )}
            </div>
          </div>
          
          <div className="w-16">
            {qty === 0 ? (
               <button 
                onClick={isOutOfStock ? undefined : (e) => addToCart(product, e)}
                disabled={isOutOfStock}
                className={`w-full text-[10px] font-black py-1.5 rounded-lg transition-all uppercase ${isOutOfStock ? 'bg-gray-100 text-gray-400 border-gray-200' : 'bg-white text-[#0C831F] border border-[#0C831F]/30 active:bg-primary active:text-white'}`}
              >
                {isOutOfStock ? 'Empty' : 'ADD'}
              </button>
            ) : (
               <div className="bg-[#0C831F] text-white flex items-center justify-between rounded-lg h-7 px-1 shadow-sm">
                  <button onClick={() => removeFromCart(product.id)} className="w-5 text-center font-black text-sm">-</button>
                  <span className="text-[10px] font-black">{qty}</span>
                  <button onClick={(e) => addToCart(product, e)} className="w-5 text-center font-black text-sm">+</button>
               </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
});

const ListSkeleton = memo(() => (
  <div className="p-3 grid grid-cols-2 gap-3">
    {[1,2,3,4,5,6].map(i => (
      <div key={i} className="bg-white rounded-2xl p-3 border border-gray-100 space-y-3">
        <div className="h-32 w-full skeleton rounded-xl aspect-square"></div>
        <div className="h-3 w-12 skeleton"></div>
        <div className="h-4 w-full skeleton"></div>
        <div className="flex justify-between items-center">
          <div className="h-4 w-12 skeleton"></div>
          <div className="h-6 w-12 skeleton rounded-lg"></div>
        </div>
      </div>
    ))}
  </div>
));

export const ProductListScreen = () => {
  const { selectedCategory, products, navigate, deliveryAddress, isLoading } = useApp();
  const [activeSub, setActiveSub] = useState('All');

  const normalize = (str: string) => {
    if (!str) return '';
    return str.toLowerCase()
      .trim()
      .replace(/&/g, 'and')
      .replace(/fruits/g, 'fruit')
      .replace(/vegetables/g, 'vegetable')
      .replace(/[^a-z0-9]/g, ''); 
  };

  const mainCategoryProducts = useMemo(() => {
    if (!selectedCategory || selectedCategory === 'All') return products;
    const target = normalize(selectedCategory);
    return products.filter(p => normalize(p.category) === target);
  }, [products, selectedCategory]);

  const subCategories = useMemo(() => {
    const subs = new Set<string>();
    subs.add('All');
    mainCategoryProducts.forEach(p => {
      if (p.subCategory) subs.add(p.subCategory);
    });
    return Array.from(subs);
  }, [mainCategoryProducts]);

  const displayProducts = useMemo(() => {
    if (activeSub === 'All') return mainCategoryProducts;
    return mainCategoryProducts.filter(p => p.subCategory === activeSub);
  }, [mainCategoryProducts, activeSub]);

  useEffect(() => {
    setActiveSub('All');
  }, [selectedCategory]);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white pb-24 overflow-hidden">
      <div className="bg-white px-4 py-3 border-b border-gray-100 sticky top-0 z-30 flex items-center justify-between shadow-sm fixed-header">
        <div className="flex items-center gap-3 flex-1 overflow-hidden">
            <button onClick={() => navigate('Home')} className="p-1 rounded-full active:bg-gray-100 shrink-0">
                <ArrowLeft className="text-dark" size={22} />
            </button>
            <div className="overflow-hidden">
                <h1 className="font-black text-base text-dark leading-tight truncate">{selectedCategory || 'Products'}</h1>
                <p className="text-[10px] font-black text-[#0C831F] uppercase truncate">
                  Delivering to: <span className="text-graytext font-medium">{deliveryAddress ? deliveryAddress.street.slice(0, 20) + '...' : 'Select Location'}</span>
                </p>
            </div>
        </div>
        <button className="p-2 ml-2 rounded-full active:bg-gray-100">
           <Search className="text-dark" size={20} />
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        <div className="w-[85px] border-r border-gray-50 overflow-y-auto no-scrollbar bg-gray-50/30 contain-strict">
          <div className="flex flex-col pb-20">
            {subCategories.map((sub) => {
                const isActive = activeSub === sub;
                const firstProd = sub === 'All' 
                    ? mainCategoryProducts[0] 
                    : mainCategoryProducts.find(p => p.subCategory === sub);
                
                return (
                    <button
                        key={sub}
                        onClick={() => setActiveSub(sub)}
                        className={`flex flex-col items-center gap-1.5 py-4 px-1 transition-all relative ${isActive ? 'bg-white' : ''}`}
                    >
                        {isActive && <div className="absolute right-0 top-2 bottom-2 w-1 bg-[#0C831F] rounded-l-full"></div>}
                        <div className={`w-14 h-14 rounded-full flex items-center justify-center p-2 border ${isActive ? 'border-[#0C831F] bg-white shadow-sm' : 'border-gray-100 bg-white shadow-xs'} aspect-square`}>
                            <img 
                              src={firstProd?.image || 'https://i.ibb.co/kVNk5j9J/blob.png'} 
                              alt={sub} 
                              className="w-full h-full object-contain" 
                              loading="lazy"
                            />
                        </div>
                        <span className={`text-[9px] font-black text-center leading-tight max-w-[70px] ${isActive ? 'text-[#0C831F]' : 'text-gray-500'}`}>
                            {sub}
                        </span>
                    </button>
                );
            })}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar bg-gray-50/20 content-section">
            {isLoading && displayProducts.length === 0 ? (
               <ListSkeleton />
            ) : (
               <div className="p-3">
                  {displayProducts.length > 0 ? (
                     <div className="grid grid-cols-2 gap-3">
                        {displayProducts.map(product => (
                            <ListProductCard key={product.id} product={product} />
                        ))}
                     </div>
                  ) : (
                     <div className="flex flex-col items-center justify-center pt-20 text-center px-6">
                        <div className="bg-white p-6 rounded-full shadow-sm mb-4 border border-gray-100">
                          <Search size={40} className="text-gray-200" />
                        </div>
                        <p className="text-graytext text-xs font-bold uppercase tracking-wider">No items found</p>
                     </div>
                  )}
               </div>
            )}
        </div>
      </div>
      <FloatingCart />
    </div>
  );
};
