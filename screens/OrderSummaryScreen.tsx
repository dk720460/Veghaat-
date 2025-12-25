
import React, { useState } from 'react';
import { useApp } from '../state/AppContext';
import { Button } from '../components/Button';
import { ArrowLeft, MapPin, Clock, CreditCard, Banknote, Wallet, Phone, CheckCircle2, ChevronRight, ShieldCheck, Loader2 } from 'lucide-react';

export const OrderSummaryScreen = () => {
  const { cart, deliveryAddress, navigate, addOrder, clearCart, setTrackingOrderId, user } = useApp();
  const [paymentMode, setPaymentMode] = useState<'upi' | 'cod' | 'card'>('cod');
  const [isProcessing, setIsProcessing] = useState(false);

  const itemTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const total = itemTotal + 10; // platform fee

  const finalizeOrder = (paymentId?: string) => {
    const orderId = `ORD-${Math.floor(10000 + Math.random() * 90000)}`;
    addOrder({
      id: orderId,
      userId: user?.id || 'guest',
      items: [...cart],
      total,
      status: 'Processing',
      date: new Date().toISOString(),
      address: deliveryAddress!,
      paymentMethod: paymentMode,
      paymentId: paymentId || 'COD'
    });
    clearCart();
    setTrackingOrderId(orderId);
    navigate('Tracking');
  };

  const handlePlaceOrder = () => {
    if (paymentMode === 'cod') {
      finalizeOrder();
      return;
    }

    // Trigger Razorpay for Online Payments
    setIsProcessing(true);
    const options = {
      key: "rzp_test_Rvoj1ylxA9ZSV4", // Your provided API key
      amount: total * 100, // Amount in paise
      currency: "INR",
      name: "VegHaat",
      description: "Grocery Delivery Order",
      image: "https://cdn-icons-png.flaticon.com/512/2329/2329865.png",
      handler: function (response: any) {
        setIsProcessing(false);
        finalizeOrder(response.razorpay_payment_id);
      },
      prefill: {
        name: deliveryAddress?.name || user?.name || "Guest User",
        contact: deliveryAddress?.phone || user?.phone || "",
        email: user?.email || "guest@veghaat.com"
      },
      notes: {
        address: deliveryAddress?.street || ""
      },
      theme: {
        color: "#0C831F"
      },
      modal: {
        ondismiss: function() {
          setIsProcessing(false);
        }
      }
    };

    const rzp = new (window as any).Razorpay(options);
    rzp.open();
  };

  const PaymentOption = ({ id, icon: Icon, title, sub, color }: any) => (
    <button 
      onClick={() => setPaymentMode(id)}
      className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all duration-300 ${paymentMode === id ? 'border-primary bg-primary/5 shadow-md scale-[1.02]' : 'border-gray-100 bg-white opacity-70'}`}
    >
      <div className={`p-2.5 rounded-xl ${color} text-white shadow-sm`}>
        <Icon size={20} strokeWidth={2.5} />
      </div>
      <div className="flex-1 text-left">
        <h4 className="font-black text-dark text-sm uppercase tracking-tight">{title}</h4>
        <p className="text-[10px] text-graytext font-bold">{sub}</p>
      </div>
      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${paymentMode === id ? 'border-primary bg-primary' : 'border-gray-200'}`}>
        {paymentMode === id && <CheckCircle2 size={14} className="text-white" strokeWidth={3} />}
      </div>
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col pb-32 font-sans overflow-x-hidden">
      
      {/* Processing Overlay */}
      {isProcessing && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] flex flex-col items-center justify-center text-white p-6 text-center animate-fade-in">
           <div className="bg-white p-8 rounded-[40px] flex flex-col items-center shadow-2xl">
              <Loader2 className="text-primary animate-spin mb-4" size={48} strokeWidth={3} />
              <h3 className="text-dark text-xl font-black mb-1 uppercase tracking-tight">Initiating Payment</h3>
              <p className="text-graytext text-xs font-bold uppercase tracking-widest">Please do not refresh or go back</p>
           </div>
        </div>
      )}

      {/* Header */}
      <div className="bg-white p-4 shadow-sm flex items-center gap-3 sticky top-0 z-30 border-b border-gray-100">
        <button onClick={() => navigate('Cart')} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft className="text-dark" size={24} strokeWidth={3} />
        </button>
        <div>
          <h2 className="font-black text-lg text-dark tracking-tight leading-none uppercase">Order Summary</h2>
          <p className="text-[10px] text-primary font-black uppercase tracking-widest mt-1">Review & Payment</p>
        </div>
      </div>

      <div className="p-4 space-y-5 flex-1">
        {/* Delivery Slot Info */}
        <div className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4 animate-fade-in">
           <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
              <Clock size={24} strokeWidth={3} />
           </div>
           <div>
              <h3 className="font-black text-dark text-sm uppercase tracking-tight">Delivery in 15-20 mins</h3>
              <p className="text-[10px] text-graytext font-bold">Fastest delivery for your {cart.length} items</p>
           </div>
        </div>

        {/* Address Preview Card */}
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 space-y-4 animate-fade-in">
           <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <MapPin size={18} className="text-primary" strokeWidth={3} />
                <h3 className="font-black text-dark text-xs uppercase tracking-widest">Delivering to {deliveryAddress?.type}</h3>
              </div>
              <button onClick={() => navigate('Address')} className="text-primary text-[10px] font-black uppercase bg-primary/5 px-3 py-1.5 rounded-full border border-primary/10 active:scale-95 transition-all">Change</button>
           </div>
           <div className="pl-6 border-l-2 border-gray-50">
              <p className="text-sm font-black text-dark mb-1">{deliveryAddress?.name}</p>
              <p className="text-xs text-graytext leading-tight mb-2 font-medium">{deliveryAddress?.street}, {deliveryAddress?.city}</p>
              <div className="flex items-center gap-1 text-primary font-black text-[11px]">
                 <Phone size={12} strokeWidth={3} />
                 +91 {deliveryAddress?.phone}
              </div>
           </div>
        </div>

        {/* Bill Breakdown */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 animate-fade-in">
           <h3 className="font-black text-gray-400 text-[10px] uppercase tracking-widest mb-4 ml-1">Bill Details</h3>
           <div className="space-y-3">
              <div className="flex justify-between text-sm font-bold text-graytext">
                <span className="font-medium">Item Total</span>
                <span>₹{itemTotal}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-graytext">
                <span className="font-medium">Platform Fee</span>
                <span>₹10</span>
              </div>
              <div className="flex justify-between text-sm font-black text-primary">
                <span className="uppercase tracking-widest">Delivery Fee</span>
                <span className="uppercase">Free</span>
              </div>
              <div className="h-px bg-gray-50 my-1"></div>
              <div className="flex justify-between text-xl font-black text-dark tracking-tighter">
                <span>Total Amount</span>
                <span className="text-primary">₹{total}</span>
              </div>
           </div>
        </div>

        {/* --- PROFESSIONAL PAYMENT SELECTION --- */}
        <div className="bg-white p-6 rounded-[32px] shadow-lg border border-primary/5 space-y-5 animate-slide-up">
           <div className="flex items-center gap-2 mb-2">
              <div className="w-1 h-4 bg-primary rounded-full"></div>
              <h3 className="font-black text-dark text-sm uppercase tracking-widest">Select Payment Method</h3>
           </div>
           
           <div className="space-y-3">
              <PaymentOption 
                id="upi" 
                title="Online Payment (UPI / Cards)" 
                sub="Powered by Razorpay Secure Checkout" 
                icon={Wallet} 
                color="bg-purple-500"
              />
              <PaymentOption 
                id="cod" 
                title="Cash on Delivery" 
                sub="Pay when you receive items" 
                icon={Banknote} 
                color="bg-green-600"
              />
           </div>

           <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-xl border border-gray-100">
              <ShieldCheck size={16} className="text-primary" />
              <p className="text-[9px] text-graytext font-black uppercase tracking-tighter">100% Secure Transaction with SSL Encryption</p>
           </div>
        </div>

        <div className="h-20"></div>
      </div>

      {/* Final Call to Action */}
      <div className="fixed bottom-0 left-0 right-0 bg-white p-5 border-t border-gray-100 z-50 rounded-t-[40px] shadow-[0_-20px_50px_rgba(0,0,0,0.1)]">
        <button 
          onClick={handlePlaceOrder}
          disabled={isProcessing}
          className="w-full bg-primary text-white h-16 rounded-2xl flex items-center justify-between px-6 shadow-xl shadow-green-100 active:scale-95 transition-transform group disabled:opacity-50"
        >
           <div className="flex flex-col items-start">
              <span className="text-lg font-black tracking-tighter">₹{total}</span>
              <span className="text-[10px] font-bold opacity-80 uppercase tracking-widest">Grand Total</span>
           </div>
           <div className="flex items-center gap-2 font-black text-sm uppercase tracking-widest">
              {paymentMode === 'cod' ? 'Place Order' : 'Pay & Order'} <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" strokeWidth={3} />
           </div>
        </button>
      </div>
    </div>
  );
};
