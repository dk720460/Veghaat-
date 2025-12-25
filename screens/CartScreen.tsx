
import React from 'react';
import { useApp } from '../state/AppContext';
import { ArrowLeft, Minus, Plus, Trash2, ChevronRight, MapPin, ShoppingBag } from 'lucide-react';

export const CartScreen = () => {
  const { cart, addToCart, removeFromCart, navigate, deliveryAddress } = useApp();

  const itemTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const platformFee = 10;
  const grandTotal = itemTotal + platformFee;

  const handleProceed = () => {
    if (!deliveryAddress) {
      navigate('Address');
    } else {
      navigate('OrderSummary');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="h-screen bg-white flex flex-col items-center justify-center p-6 text-center font-sans">
        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-4">
          <ShoppingBag size={40} className="text-gray-300" />
        </div>
        <h2 className="text-xl font-black text-dark mb-2 uppercase tracking-tight">Your Cart is Empty</h2>
        <p className="text-graytext text-xs mb-8 font-medium">Add some fresh items to start shopping!</p>
        <button 
          onClick={() => navigate('Home')} 
          className="bg-primary text-white font-black py-4 px-10 rounded-2xl shadow-xl shadow-green-100 active:scale-95 transition-transform uppercase tracking-widest text-xs"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-48 font-sans relative bg-gray-50">
      {/* Header */}
      <div className="bg-white p-4 shadow-sm sticky top-0 z-20 flex items-center justify-between border-b border-gray-100 rounded-b-3xl">
        <div className="flex items-center gap-3">
           <button onClick={() => navigate('Home')} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <ArrowLeft className="text-dark" size={24} strokeWidth={3} />
           </button>
           <div>
             <h2 className="font-black text-lg text-dark leading-none uppercase tracking-tight">Review Cart</h2>
             <p className="text-[10px] text-primary font-black uppercase tracking-widest mt-1">{cart.length} items selected</p>
           </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        
        {/* Delivery Address Status Card */}
        <div className={`p-5 rounded-[28px] shadow-sm border flex items-center gap-4 transition-all duration-300 ${deliveryAddress ? 'bg-white border-gray-100' : 'bg-primary/5 border-primary/20 animate-pulse'}`}>
             <div className={`p-3 rounded-2xl ${deliveryAddress ? 'bg-primary/10 text-primary' : 'bg-primary text-white'}`}>
                <MapPin size={22} strokeWidth={2.5} />
             </div>
             <div className="flex-1">
                {deliveryAddress ? (
                   <div className="flex flex-col">
                      <div className="flex justify-between items-center">
                         <h4 className="font-black text-dark text-xs uppercase tracking-widest">Delivering to {deliveryAddress.type}</h4>
                         <button onClick={() => navigate('Address')} className="text-primary text-[10px] font-black uppercase bg-primary/5 px-2 py-1 rounded-md">Change</button>
                      </div>
                      <p className="text-xs text-graytext font-medium mt-0.5 truncate w-48">{deliveryAddress.street}, {deliveryAddress.city}</p>
                   </div>
                ) : (
                   <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-black text-primary text-xs uppercase tracking-widest">Address Missing</h4>
                        <p className="text-[10px] text-primary/60 font-bold">Please select where to deliver</p>
                      </div>
                      <button onClick={() => navigate('Address')} className="bg-primary text-white text-[10px] font-black px-4 py-2 rounded-xl shadow-md">Add Now</button>
                   </div>
                )}
             </div>
        </div>

        {/* Cart Items List */}
        <div className="space-y-4">
          <h3 className="text-graytext text-[10px] font-black uppercase tracking-[0.2em] ml-2">Items in your cart</h3>
          {cart.map(item => (
            <div key={item.id} className="bg-white p-4 rounded-3xl shadow-sm border border-gray-50 flex gap-4 items-center animate-fade-in">
              <div className="w-20 h-20 flex-shrink-0 bg-gray-50 rounded-2xl flex items-center justify-center border border-gray-100 p-2">
                <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
              </div>
              
              <div className="flex-1">
                <h4 className="font-black text-dark text-sm leading-tight mb-1">{item.name}</h4>
                <p className="text-[10px] text-graytext font-bold uppercase tracking-tighter mb-2">{item.unit}</p>
                <span className="font-black text-dark text-sm">₹{item.price * item.quantity}</span>
              </div>

              <div className="flex flex-col items-end">
                 <div className="flex items-center bg-[#F4FDF6] border border-primary/20 rounded-xl h-10 px-1 shadow-sm">
                    <button onClick={() => removeFromCart(item.id)} className="w-8 h-8 flex items-center justify-center text-primary active:scale-75 transition-transform">
                       <Minus size={16} strokeWidth={4} />
                    </button>
                    <span className="text-sm font-black text-dark w-6 text-center">{item.quantity}</span>
                    <button onClick={() => addToCart(item)} className="w-8 h-8 flex items-center justify-center text-primary active:scale-75 transition-transform">
                       <Plus size={16} strokeWidth={4} />
                    </button>
                 </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bill Summary */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
           <h3 className="font-black text-graytext text-[10px] uppercase tracking-widest mb-4">Payment Summary</h3>
           <div className="space-y-3">
             <div className="flex justify-between text-xs font-bold text-graytext">
                <span className="font-medium">Total Items Value</span>
                <span>₹{itemTotal}</span>
             </div>
             <div className="flex justify-between text-xs font-bold text-graytext">
                <span className="font-medium">Platform Handling Fee</span>
                <span>₹{platformFee}</span>
             </div>
             <div className="flex justify-between text-xs font-black text-primary">
                <span className="uppercase tracking-widest">Delivery Charges</span>
                <span className="uppercase tracking-tighter">FREE</span>
             </div>
             <div className="h-px bg-gray-50 my-2"></div>
             <div className="flex justify-between font-black text-dark text-lg tracking-tighter">
                <span className="uppercase text-sm tracking-widest">Grand Total</span>
                <span className="text-primary">₹{grandTotal}</span>
             </div>
           </div>
         </div>
      </div>

      {/* Floating Bottom Action Bar */}
      <div className="fixed bottom-[60px] left-0 right-0 bg-white shadow-[0_-15px_40px_rgba(0,0,0,0.08)] z-40 rounded-t-[40px] p-5 border-t border-gray-100">
         <button 
           onClick={handleProceed}
           className="w-full bg-primary text-white h-16 rounded-2xl flex items-center justify-between px-6 shadow-xl shadow-green-100 active:scale-95 transition-transform group"
         >
            <div className="flex flex-col items-start">
               <span className="text-lg font-black tracking-tighter">₹{grandTotal}</span>
               <span className="text-[9px] font-bold opacity-80 uppercase tracking-widest">Amount to Pay</span>
            </div>
            <div className="flex items-center gap-2 font-black text-sm uppercase tracking-widest">
               {deliveryAddress ? 'Select Payment' : 'Add Address'} <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" strokeWidth={3} />
            </div>
         </button>
      </div>
    </div>
  );
};
