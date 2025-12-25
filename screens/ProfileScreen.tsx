
import React from 'react';
import { useApp } from '../state/AppContext';
import { MapPin, Package, ChevronRight, ShoppingBag, Share2, Info, ShieldCheck, FileText, Headphones, RotateCcw, HelpCircle, Truck } from 'lucide-react';

export const ProfileScreen = () => {
  const { user, navigate } = useApp();

  const handleShare = async () => {
    if (navigator.share) {
        try {
            await navigator.share({
                title: 'VegHaat',
                text: 'Fresh groceries delivered in minutes! Use VegHaat.',
                url: window.location.href,
            });
        } catch (error) {
            console.log('Error sharing:', error);
        }
    }
  };

  const MenuRow = ({ icon: Icon, label, onClick, subLabel, isDanger }: any) => (
    <button onClick={onClick} className="w-full p-4 flex items-center justify-between border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors text-left">
      <div className="flex items-center gap-4">
        <div className={`p-2 rounded-full ${isDanger ? 'bg-red-50 text-red-500' : 'bg-gray-50 text-dark'}`}>
          <Icon size={20} strokeWidth={2} />
        </div>
        <div className="text-left">
          <span className={`font-bold text-sm block ${isDanger ? 'text-red-500' : 'text-dark'}`}>{label}</span>
          {subLabel && <span className="text-[11px] text-graytext">{subLabel}</span>}
        </div>
      </div>
      <ChevronRight size={18} className="text-gray-300" />
    </button>
  );

  return (
    <div className="min-h-screen pb-24 font-sans px-4 pt-6 bg-gray-100">
      
      {/* Header Card */}
      <div className="bg-white rounded-xl shadow-card p-5 mb-4 flex items-center gap-4 relative overflow-hidden border border-gray-100">
         <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center text-primary font-black text-2xl z-10">
            {user?.name?.charAt(0) || 'G'}
         </div>
         <div className="flex-1 z-10">
             <h2 className="font-extrabold text-xl text-dark">{user?.name || 'Guest'}</h2>
             <p className="text-sm text-graytext">{user?.email || 'guest@veghaat.com'}</p>
         </div>
         <div className="absolute right-0 top-0 w-24 h-24 bg-gray-200/20 rounded-full blur-2xl -mr-8 -mt-8"></div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4 mb-4">
         <button onClick={() => navigate('Orders')} className="bg-white rounded-xl shadow-card p-4 flex flex-col items-center gap-2 active:scale-95 transition-transform border border-gray-100">
            <Package size={24} className="text-primary" />
            <span className="font-bold text-xs text-dark">Orders</span>
         </button>
         <button onClick={() => navigate('Address')} className="bg-white rounded-xl shadow-card p-4 flex flex-col items-center gap-2 active:scale-95 transition-transform border border-gray-100">
            <MapPin size={24} className="text-primary" />
            <span className="font-bold text-xs text-dark">Addresses</span>
         </button>
      </div>

      {/* Settings Card */}
      <div className="bg-white rounded-xl shadow-card overflow-hidden mb-6 border border-gray-100">
          <MenuRow icon={ShoppingBag} label="Your Orders" onClick={() => navigate('Orders')} />
          <MenuRow icon={Share2} label="Share App" onClick={handleShare} />
          <MenuRow icon={Headphones} label="Contact Us" onClick={() => navigate('ContactUs')} />
          <MenuRow icon={HelpCircle} label="FAQ" onClick={() => navigate('FAQ')} />
          <MenuRow icon={Truck} label="Delivery Policy" onClick={() => navigate('DeliveryPolicy')} />
          <MenuRow icon={Info} label="About Us" onClick={() => navigate('About')} />
          <MenuRow icon={ShieldCheck} label="Privacy Policy" onClick={() => navigate('PrivacyPolicy')} />
          <MenuRow icon={FileText} label="Terms & Conditions" onClick={() => navigate('TermsAndConditions')} />
          <MenuRow icon={RotateCcw} label="Refund & Cancellation" onClick={() => navigate('RefundPolicy')} />
          {user?.isAdmin && (
              <MenuRow icon={Package} label="Admin Dashboard" onClick={() => navigate('Admin')} />
          )}
      </div>

      <div className="text-center">
         <p className="text-[10px] text-graytext font-bold opacity-50">VegHaat v2.0</p>
      </div>
    </div>
  );
};
