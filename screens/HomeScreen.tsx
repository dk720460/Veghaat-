
import React, { useState, useEffect, useRef, memo, useMemo } from 'react';
import { useApp } from '../state/AppContext';
import { FloatingCart } from '../components/FloatingCart';
import { Search, Mic, ChevronDown, User as UserIcon, Grid, ChevronRight, Tag, Flame, Trophy, Zap, AlertCircle } from 'lucide-react';
import { Product } from '../types';

const SEARCH_SUGGESTIONS = ['"Milk"', '"Potato"', '"Chicken"', '"Atta"', '"Fresh Fruits"', '"Cold Drinks"', '"Ice Cream"'];

const HOME_SECTIONS = [
  {
    title: "Best Sellers",
    items: [
      { name: 'Vegetables & Fruit', image: 'https://i.ibb.co/kVNk5j9J/blob.png' },
      { name: 'Atta, Rice & Dal', image: 'https://i.ibb.co/bRyXBCds/blob.png' },
      { name: 'Dairy & Breakfast', image: 'https://i.ibb.co/b5Rb3S81/blob.jpg' },
      { name: 'Oil, Ghee & Masala', image: 'https://i.ibb.co/svdwSH8F/blob.png' },
      { name: 'Snacks & Munchies', image: 'https://i.ibb.co/MxfTBXvd/blob.png' },
      { name: 'Chicken & Fish', image: 'https://i.ibb.co/MkQqffqC/blob.png' },
    ]
  },
  {
    title: "Grocery & Kitchen",
    items: [
      { name: 'Vegetables & Fruit', image: 'https://i.ibb.co/kVNk5j9J/blob.png' },
      { name: 'Atta, Rice & Dal', image: 'https://i.ibb.co/bRyXBCds/blob.png' },
      { name: 'Oil, Ghee & Masala', image: 'https://i.ibb.co/svdwSH8F/blob.png' },
      { name: 'Dairy & Breakfast', image: 'https://i.ibb.co/b5Rb3S81/blob.jpg' },
      { name: 'Chicken & Fish', image: 'https://i.ibb.co/MkQqffqC/blob.png' },
      { name: 'Snacks & Munchies', image: 'https://i.ibb.co/MxfTBXvd/blob.png' },
    ]
  },
  {
    title: "Snacks & Drinks",
    items: [
      { name: 'Chips & Namkeen', image: 'https://i.ibb.co/MxfTBXvd/blob.png' },
      { name: 'Bakery & Biscuits', image: 'https://i.ibb.co/gLSyWL4m/blob.png' },
      { name: 'Drinks & Juices', image: 'https://i.ibb.co/7JsVmhXz/blob.jpg' },
      { name: 'Instant Food', image: 'https://i.ibb.co/nNjkZpxx/blob.png' },
      { name: 'Ice Creams', image: 'https://i.ibb.co/0pKKtShs/blob.png' },
      { name: 'Tea, Coffee & Milk', image: 'https://i.ibb.co/CpQKd5dC/blob.jpg' },
    ]
  },
  {
    title: "Beauty & Personal Care",
    items: [
      { name: 'Bath & Body', image: 'https://i.ibb.co/Q34JT556/blob.png' },
      { name: 'Skin & Face', image: 'https://i.ibb.co/My1YdCBQ/blob.png' },
      { name: 'Baby Care', image: 'https://i.ibb.co/qYRZCWBM/blob.png' },
      { name: 'Household & Cleaning', image: 'https://i.ibb.co/KxjQF1Vp/blob.png' },
      { name: 'Feminine & Hygiene', image: 'https://i.ibb.co/8gRbmF82/blob.png' },
      { name: 'Cleaners & Repellents', image: 'https://i.ibb.co/JwdJx7Wc/blob.jpg' },
    ]
  }
];

const CategoryGridItem = memo(({ name, image, onClick, priority = false }: { name: string; image: string; onClick: () => void, priority?: boolean }) => (
  <button onClick={onClick} className="flex flex-col items-center gap-1.5 p-0.5 w-full active:scale-95 transition-transform group">
    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center p-3 shadow-sm border border-gray-100 overflow-hidden relative group-hover:border-primary/20 transition-all aspect-square">
      <img 
        src={image} 
        alt={name} 
        className="w-full h-full object-contain relative z-10" 
        loading={priority ? "eager" : "lazy"} 
      />
    </div>
    <span className="text-[10px] font-black text-dark text-center leading-tight h-7 flex items-center justify-center font-sans line-clamp-2 px-1 uppercase tracking-tighter">
      {name}
    </span>
  </button>
));

const ProductScrollItem = memo(({ product, onClick, onAdd }: { product: Product, onClick: () => void, onAdd: (e: any) => void }) => {
  const isOutOfStock = product.stockStatus === 'Out of Stock';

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

  return (
    <div className={`min-w-[150px] bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col snap-start relative overflow-hidden h-full ${isOutOfStock ? 'opacity-70' : ''}`}>
      {displayDiscount && (
        <div className="absolute top-0 left-0 bg-[#2563EB] text-white text-[9px] font-black px-2 py-1 rounded-br-xl z-20 shadow-md flex items-center gap-1">
          <Tag size={8} strokeWidth={3} />
          {displayDiscount}
        </div>
      )}

      <div onClick={onClick} className="h-28 w-full flex items-center justify-center mb-2 cursor-pointer bg-gray-50/50 rounded-xl relative overflow-hidden aspect-square">
        <img 
          src={product.image} 
          alt={product.name} 
          className={`h-24 w-24 object-contain ${isOutOfStock ? 'grayscale scale-90' : ''}`} 
          loading="lazy" 
        />
        {isOutOfStock && (
            <div className="absolute inset-0 bg-black/5 flex items-center justify-center z-10">
                <span className="bg-white/90 text-red-600 text-[10px] font-black px-2 py-1 rounded-lg shadow-sm border border-red-100 uppercase tracking-widest rotate-[-12deg]">Sold Out</span>
            </div>
        )}
      </div>

      <h4 className="text-[12px] font-bold text-dark h-8 leading-tight mb-0.5 line-clamp-2">{product.name}</h4>
      
      {/* PROFESSIONAL TAGLINE POSITIONED EXACTLY ABOVE UNIT */}
      <div className="h-4 flex items-center">
        {offerTag && (
          <div className={`flex items-center gap-1 ${offerTag.color} text-[8px] font-black uppercase tracking-wider`}>
            {offerTag.icon}
            {offerTag.label}
          </div>
        )}
      </div>

      <p className="text-[10px] text-graytext mb-3 font-medium">{product.unit}</p>
      
      <div className="flex justify-between items-center mt-auto">
        <div className="flex flex-col">
          <span className="font-bold text-sm text-dark">₹{product.price}</span>
          {product.oldPrice && <span className="text-[10px] text-graytext line-through">₹{product.oldPrice}</span>}
        </div>
        <button 
          onClick={isOutOfStock ? undefined : onAdd} 
          disabled={isOutOfStock}
          className={`text-[10px] font-black px-4 py-1.5 rounded-lg transition-all uppercase tracking-tighter border ${isOutOfStock ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed' : 'bg-white border-[#0C831F]/30 text-[#0C831F] active:bg-primary active:text-white'}`}
        >
          {isOutOfStock ? 'Empty' : 'ADD'}
        </button>
      </div>
    </div>
  );
});

export const HomeScreen = () => {
  const { user, products, banners, isLoading, navigate, setSelectedCategory, deliveryAddress, addToCart, setSelectedProduct } = useApp();
  const bannerScrollRef = useRef<HTMLDivElement>(null);
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);
  const [searchIndex, setSearchIndex] = useState(0);

  const dynamicProductRows = useMemo(() => {
    if (products.length === 0) return [];
    const groups: { [key: string]: Product[] } = {};
    products.forEach(p => {
      let title = p.subCategory || p.category;
      if (!groups[title]) groups[title] = [];
      groups[title].push(p);
    });
    return Object.keys(groups).slice(0, 5).map(title => ({
      title,
      items: groups[title],
      mainCategory: groups[title][0].category 
    }));
  }, [products]);

  const topBarCategories = useMemo(() => [
      { id: 'all', name: 'All', icon: <Grid size={24} className="text-primary" /> },
      { id: '1', name: 'Vegetables & Fruit', image: 'https://i.ibb.co/kVNk5j9J/blob.png' },
      { id: '2', name: 'Atta, Rice & Dal', image: 'https://i.ibb.co/bRyXBCds/blob.png' },
      { id: '3', name: 'Dairy & Breakfast', image: 'https://i.ibb.co/b5Rb3S81/blob.jpg' },
      { id: '4', name: 'Snacks & Munchies', image: 'https://i.ibb.co/MxfTBXvd/blob.png' },
      { id: '5', name: 'Drinks & Juices', image: 'https://i.ibb.co/7JsVmhXz/blob.jpg' },
      { id: '7', name: 'Chicken & Fish', image: 'https://i.ibb.co/MkQqffqC/blob.png' },
  ], []);

  useEffect(() => {
    if (banners.length > 1) {
      const interval = setInterval(() => {
        setCurrentBannerIndex(prev => (prev + 1) % banners.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [banners.length]);

  useEffect(() => {
    if (bannerScrollRef.current && banners.length > 0) {
      const scrollWidth = bannerScrollRef.current.clientWidth;
      bannerScrollRef.current.scrollTo({ left: currentBannerIndex * scrollWidth, behavior: 'smooth' });
    }
  }, [currentBannerIndex, banners.length]);

  useEffect(() => {
    const interval = setInterval(() => {
      setSearchIndex((prev) => (prev + 1) % SEARCH_SUGGESTIONS.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const handleCategoryClick = (categoryName: string) => {
    if (categoryName === 'All') navigate('Categories');
    else { setSelectedCategory(categoryName); navigate('ProductList'); }
  };

  return (
    <div className="min-h-screen pb-24 font-sans relative bg-white overflow-x-hidden">
      <div className="fixed top-0 left-0 right-0 z-[100] w-full pointer-events-auto bg-gradient-to-b from-[#EAD6FF] via-[#F4E1FF] to-white fixed-header">
        <div className="w-full px-4">
            <div className="pt-4 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <h1 className="text-2xl font-black text-black tracking-tighter">VegHaat</h1>
                    <div className="bg-white px-3 py-1 rounded-xl shadow-sm border border-black/5 flex items-center justify-center">
                        <span className="text-[10px] font-black text-black uppercase tracking-tight">30 MINS</span>
                    </div>
                </div>
                <button onClick={() => navigate('Profile')} className="bg-white/90 p-2.5 rounded-full shadow-md active:scale-90 transition-transform">
                    <UserIcon size={20} className="text-black" strokeWidth={2.5} />
                </button>
            </div>
            <div className="mt-1 pb-1">
                <button onClick={() => navigate('Address')} className="flex items-center gap-1.5 active:opacity-60 transition-opacity">
                    <span className="font-black text-black text-xs leading-none">
                        {deliveryAddress ? `${deliveryAddress.type} - ${deliveryAddress.street.slice(0, 20)}...` : 'Select Location'}
                    </span>
                    <ChevronDown size={14} className="text-black" strokeWidth={3} />
                </button>
            </div>
            <div className="py-3">
                <div className="bg-white rounded-2xl px-5 py-3 flex items-center gap-4 shadow-lg border border-white/50 h-14">
                    <Search className="text-[#0C831F]" size={20} strokeWidth={3} />
                    <div className="flex-1 relative h-6 flex items-center overflow-hidden">
                        <div key={searchIndex} className="animate-slide-text-up text-[15px] font-extrabold text-gray-400 absolute w-full">
                            Search {SEARCH_SUGGESTIONS[searchIndex]}
                        </div>
                    </div>
                    <Mic className="text-[#0C831F]" size={20} strokeWidth={3} />
                </div>
            </div>
            <div className="pb-4 -mx-4 px-4 overflow-hidden">
                <div className="flex gap-4 overflow-x-auto no-scrollbar py-1">
                    {topBarCategories.map((cat) => (
                        <button key={cat.id} onClick={() => handleCategoryClick(cat.name)} className="flex flex-col items-center gap-2.5 flex-shrink-0 active:scale-95 transition-transform">
                            <div className={`w-[64px] h-[64px] rounded-2xl flex items-center justify-center shadow-md border transition-all bg-white ${cat.name === 'All' ? 'border-[#0C831F] border-2' : 'border-white'}`}>
                                {cat.icon ? cat.icon : <img src={cat.image} alt={cat.name} className="w-12 h-12 object-contain" loading="eager" />}
                            </div>
                            <span className={`text-[9px] font-black text-center leading-tight max-w-[68px] uppercase tracking-tighter ${cat.name === 'All' ? 'text-[#0C831F]' : 'text-black/80'}`}>
                                {cat.name}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
      </div>

      <div className="relative z-10 px-4 pt-[265px] space-y-8 bg-white min-h-screen">
        
        {/* WELCOME SECTION - CENTERED & PROFESSIONALLY BENT */}
        <div className="animate-fade-in py-5 flex flex-col items-center justify-center text-center">
           {/* Skewed background for 'Bent' look, while keeping content straight */}
           <div className="transform skew-x-[-10deg] bg-white px-8 py-2.5 rounded-2xl shadow-sm border border-gray-100 mb-2">
              <div className="transform skew-x-[10deg]">
                <h2 className="text-2xl font-black text-dark tracking-tighter leading-none">
                   Welcome, <span className="text-primary">{user?.name || 'Guest'}</span>
                </h2>
              </div>
           </div>
           <p className="text-[12px] font-black text-graytext uppercase tracking-[0.2em] mt-3">
              Order Now & Enjoy <span className="text-[#0C831F]">FREE DELIVERY</span>
           </p>
        </div>

        {/* Banners Section */}
        <div className="relative overflow-hidden rounded-[40px] shadow-2xl transform-gpu border border-gray-50 content-section aspect-[16/9]">
          <div ref={bannerScrollRef} className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory w-full h-80 bg-white">
            {banners.length > 0 ? (
              banners.map((banner, idx) => (
                <div key={banner.id} onClick={() => navigate('Categories')} className="min-w-full h-full snap-center cursor-pointer">
                  <img src={banner.imageUrl} alt={banner.title} className="w-full h-full object-cover" loading={idx === 0 ? "eager" : "lazy"} />
                </div>
              ))
            ) : (
              <div className="min-w-full h-full flex items-center justify-center bg-gray-50">
                  <h3 className="text-primary font-black text-6xl tracking-tighter animate-pulse uppercase">VegHaat</h3>
              </div>
            )}
          </div>
        </div>

        {HOME_SECTIONS.map((section, idx) => (
          <div key={idx} className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-100 animate-fade-in content-section">
             <div className="flex items-center gap-2.5 mb-6 px-1">
                <div className="w-1.5 h-6 bg-primary rounded-full"></div>
                <h3 className="font-black text-dark text-xl tracking-tight uppercase">{section.title}</h3>
             </div>
             <div className="grid grid-cols-3 gap-y-10 gap-x-2">
                {section.items.map((item, itemIdx) => (
                  <CategoryGridItem 
                    key={itemIdx} 
                    name={item.name} 
                    image={item.image} 
                    onClick={() => { setSelectedCategory(item.name); navigate('ProductList'); }} 
                  />
                ))}
             </div>
             <div className="mt-8 flex justify-center">
                <button onClick={() => navigate('Categories')} className="text-primary text-[10px] font-black uppercase flex items-center gap-1 border border-primary/20 px-4 py-2 rounded-full active:bg-primary/5">SEE ALL CATEGORIES <ChevronRight size={12} /></button>
             </div>
          </div>
        ))}

        {dynamicProductRows.map((section) => (
          <div key={section.title} className="space-y-4 pt-4 animate-fade-in content-section">
            <div className="flex justify-between items-end px-1">
              <div><h3 className="font-black text-dark text-lg leading-none uppercase tracking-tight">{section.title}</h3></div>
              <button onClick={() => { setSelectedCategory(section.mainCategory); navigate('ProductList'); }} className="text-[#0C831F] text-[10px] font-black flex items-center gap-0.5 uppercase">EXPLORE ALL <ChevronRight size={12} strokeWidth={3} /></button>
            </div>
            <div className="flex gap-4 overflow-x-auto no-scrollbar snap-x pb-4 -mx-4 px-4">
              {section.items.map((p) => (
                <ProductScrollItem key={p.id} product={p} onClick={() => { setSelectedProduct(p); navigate('ProductDetails'); }} onAdd={(e) => addToCart(p, e)} />
              ))}
            </div>
          </div>
        ))}
        <div className="h-24"></div>
      </div>
      <FloatingCart />
    </div>
  );
};
