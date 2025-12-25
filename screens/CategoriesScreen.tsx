
import React from 'react';
import { useApp } from '../state/AppContext';
import { Search, Mic, ChevronRight } from 'lucide-react';
import { FloatingCart } from '../components/FloatingCart';

const CATEGORY_STRUCTURE = [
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

export const CategoriesScreen = () => {
  const { navigate, setSelectedCategory } = useApp();

  const handleCategoryClick = (name: string) => {
    setSelectedCategory(name);
    navigate('ProductList');
  };

  return (
    <div className="min-h-screen flex flex-col pb-24 relative font-sans bg-[#F8F9FB]">
      {/* Search Header */}
      <div className="px-4 py-4 sticky top-0 z-30 bg-white shadow-sm border-b border-gray-100">
        <div className="bg-gray-100 rounded-2xl px-4 py-3 flex items-center gap-3 border border-transparent focus-within:border-primary/30 transition-all">
          <Search className="text-gray-400" size={18} strokeWidth={2.5} />
          <input 
            type="text" 
            placeholder="Search for groceries..." 
            className="bg-transparent outline-none w-full text-[14px] font-semibold text-dark placeholder-gray-400"
          />
          <Mic className="text-primary" size={18} strokeWidth={2.5} />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pt-2">
         {CATEGORY_STRUCTURE.map((section, idx) => (
           <div key={idx} className="bg-white mb-3 shadow-sm last:mb-0">
             {/* Section Title Bar */}
             <div className="px-5 py-5 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                    <div className="w-1.5 h-6 bg-primary rounded-full"></div>
                    <h3 className="font-black text-dark text-lg tracking-tight">
                        {section.title}
                    </h3>
                </div>
                <button onClick={() => navigate('Home')} className="text-gray-400">
                    <ChevronRight size={20} />
                </button>
             </div>

             {/* Categories Responsive Grid */}
             <div className="px-3 grid grid-cols-3 sm:grid-cols-4 gap-y-8 pb-8">
                {section.items.map((item, itemIdx) => (
                  <button 
                    key={itemIdx} 
                    onClick={() => handleCategoryClick(item.name)}
                    className="flex flex-col items-center gap-2 active:scale-90 transition-transform group"
                  >
                    <div className="w-[72px] h-[72px] bg-[#F3F4F6] rounded-2xl flex items-center justify-center p-3 border border-transparent group-active:border-primary/50 transition-all overflow-hidden relative">
                       <img 
                         src={item.image} 
                         alt={item.name} 
                         className="w-full h-full object-contain relative z-10 transition-transform group-hover:scale-110" 
                         loading="lazy" 
                       />
                    </div>
                    <span className="text-[10px] font-black text-dark text-center leading-tight max-w-[80px] px-1 line-clamp-2 h-7 flex items-center justify-center">
                       {item.name}
                    </span>
                  </button>
                ))}
             </div>
           </div>
         ))}

         {/* Trust Badges */}
         <div className="p-8 text-center flex flex-col items-center gap-2 opacity-40">
            <div className="flex gap-4">
                <div className="flex flex-col items-center gap-1">
                    <div className="w-8 h-8 rounded-full border border-dark flex items-center justify-center">✓</div>
                    <span className="text-[8px] font-bold uppercase tracking-widest">100% Fresh</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                    <div className="w-8 h-8 rounded-full border border-dark flex items-center justify-center">⌛</div>
                    <span className="text-[8px] font-bold uppercase tracking-widest">30 Mins Delivery</span>
                </div>
            </div>
            <p className="text-[9px] font-black tracking-[0.3em] text-dark uppercase mt-4">VegHaat Quality Guarantee</p>
         </div>
      </div>
      
      <FloatingCart />
    </div>
  );
};
