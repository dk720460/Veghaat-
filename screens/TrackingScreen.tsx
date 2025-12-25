
import React from 'react';
import { useApp } from '../state/AppContext';
import { Button } from '../components/Button';
import { Check, Package, Truck, Home, Phone, Loader, ArrowLeft, XCircle, RotateCcw, ShieldCheck } from 'lucide-react';

export const TrackingScreen = () => {
  const { navigate, orders, trackingOrderId } = useApp();

  const currentOrder = orders.find(o => o.id === trackingOrderId) || (orders.length > 0 ? orders[0] : null);

  if (!currentOrder) {
      return (
          <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4 mx-auto text-gray-300">
                <Package size={40} />
              </div>
              <p className="text-gray-500 font-bold mb-6">No active order to track.</p>
              <Button onClick={() => navigate('Home')}>Explore Fresh Items</Button>
          </div>
      );
  }

  // Standard Order Steps
  const STANDARD_STEPS = ['Processing', 'Confirmed', 'Packaging', 'Out for Delivery', 'Delivered'];
  const currentStepIndex = STANDARD_STEPS.indexOf(currentOrder.status);

  // Define the timeline steps with icons and labels
  const timelineSteps = [
    { id: 'Processing', icon: <Loader size={16} />, label: "Order Processing", sub: "We have received your order" },
    { id: 'Confirmed', icon: <ShieldCheck size={16} />, label: "Order Confirmed", sub: "Store has accepted your order" },
    { id: 'Packaging', icon: <Package size={16} />, label: "Order Packaging", sub: "Items are being packed safely" },
    { id: 'Out for Delivery', icon: <Truck size={16} />, label: "Out for Delivery", sub: "Partner is on the way" },
    { id: 'Delivered', icon: <Home size={16} />, label: "Delivered", sub: "Package delivered at doorstep" }
  ];

  // Logic for Special Statuses
  if (currentOrder.status === 'Cancelled') {
      timelineSteps.push({ id: 'Cancelled', icon: <XCircle size={16} />, label: "Order Cancelled", sub: "This order was cancelled" });
  } else if (currentOrder.status === 'Returned') {
      timelineSteps.push({ id: 'Returned', icon: <RotateCcw size={16} />, label: "Order Returned", sub: "This order has been returned" });
  }

  // Determine if Rider info should be shown
  const isRiderVisible = (currentOrder.status === 'Out for Delivery' || currentOrder.status === 'Delivered') && currentOrder.deliveryBoyName;

  // Function to hide 50% of phone number (e.g. +91 ******1234)
  const formatHiddenPhone = (phone: string) => {
    if (!phone) return "Not Available";
    const clean = phone.replace(/\s/g, '');
    if (clean.length < 10) return phone;
    // Shows only the last 4 digits and masks the rest for security
    return `+91 ******${clean.slice(-4)}`;
  };

  return (
    <div className="min-h-screen bg-white flex flex-col relative overflow-hidden pb-40 font-sans">
      
      {/* Dynamic Header */}
      <div className={`h-[30vh] relative w-full overflow-hidden transition-colors duration-500 ${currentOrder.status === 'Cancelled' ? 'bg-red-50' : 'bg-[#F4FDF6]'}`}>
         <button 
            onClick={() => navigate('Orders')}
            className="absolute top-5 left-5 z-[80] bg-white p-2.5 rounded-full shadow-lg active:scale-95 transition-transform border border-gray-100"
         >
            <ArrowLeft size={20} className="text-dark" strokeWidth={3}/>
         </button>

         <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white"></div>
         
         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center animate-pulse ${currentOrder.status === 'Cancelled' ? 'bg-red-100' : 'bg-primary/10'}`}>
               <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-2xl border-4 border-white transform rotate-6 transition-colors duration-500 ${currentOrder.status === 'Cancelled' ? 'bg-red-500' : 'bg-primary'}`}>
                   {currentOrder.status === 'Cancelled' ? <XCircle size={24} className="text-white" /> : <Truck size={24} className="text-white" />}
               </div>
            </div>
            <div className="mt-3 bg-white px-4 py-1.5 rounded-full shadow-sm border border-gray-100">
                <span className={`text-[10px] font-black uppercase tracking-widest ${currentOrder.status === 'Cancelled' ? 'text-red-500' : 'text-primary'}`}>
                    Order ID: {currentOrder.id}
                </span>
            </div>
         </div>
      </div>

      {/* Main Tracking Sheet */}
      <div className="flex-1 bg-white rounded-t-[40px] -mt-10 relative z-10 shadow-[0_-20px_60px_rgba(0,0,0,0.08)] p-8 flex flex-col">
        <div className="w-14 h-1.5 bg-gray-100 rounded-full mx-auto mb-8"></div>
        
        <div className="flex justify-between items-start mb-10">
            <div>
                <h2 className={`text-2xl font-black tracking-tight mb-1 ${currentOrder.status === 'Cancelled' ? 'text-red-500' : 'text-dark'}`}>
                    {currentOrder.status === 'Delivered' ? 'Order Delivered' : 
                     currentOrder.status === 'Cancelled' ? 'Cancelled' :
                     currentOrder.status === 'Returned' ? 'Returned' : 'Arriving Soon'}
                </h2>
                <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black text-gray-400 bg-gray-50 px-2 py-0.5 rounded uppercase">Live Tracking</span>
                    <span className="text-[10px] font-black text-primary uppercase tracking-tighter">{currentOrder.items.length} Items</span>
                </div>
            </div>
            <div className={`p-3 rounded-2xl shadow-lg transform -rotate-3 transition-colors duration-500 ${currentOrder.status === 'Cancelled' ? 'bg-red-500 shadow-red-100' : 'bg-primary shadow-green-100'}`}>
                <Package size={24} className="text-white" />
            </div>
        </div>

        {/* Timeline with Professional Green Lines */}
        <div className="relative pl-1 flex-1">
           {timelineSteps.map((step, index) => {
             const isStandard = index < 5;
             let isDone = false;
             let isCurrent = false;

             if (isStandard) {
                 isDone = index < currentStepIndex;
                 isCurrent = index === currentStepIndex;
             } else {
                 isCurrent = (currentOrder.status === step.id);
             }

             const isLineGreen = isStandard && index < currentStepIndex;
             const isLastVisible = index === timelineSteps.length - 1;

             return (
               <div key={step.id} className="flex gap-6 items-start relative pb-12 last:pb-0 z-10">
                  {!isLastVisible && (
                      <div className="absolute left-[17px] top-9 bottom-0 w-[4px] bg-gray-100 z-0 rounded-full overflow-hidden">
                          <div 
                            className={`w-full bg-primary transition-all duration-700 ease-in-out ${isLineGreen ? 'h-full opacity-100' : 'h-0 opacity-0'}`}
                          ></div>
                      </div>
                  )}

                  <div className={`
                    w-9 h-9 rounded-full flex items-center justify-center transition-all duration-500 border-4 z-10 relative
                    ${isDone || isCurrent ? (step.id === 'Cancelled' ? 'bg-red-500 border-red-500' : 'bg-primary border-primary shadow-lg shadow-green-50') : 'bg-white border-gray-100'}
                  `}>
                    <div className={`transition-all duration-300 ${isDone || isCurrent ? 'text-white' : 'text-gray-300'}`}>
                        {isDone ? <Check size={18} strokeWidth={4} /> : step.icon}
                    </div>
                    {isCurrent && !isDone && (
                        <div className={`absolute -inset-1 rounded-full animate-ping opacity-20 ${step.id === 'Cancelled' ? 'bg-red-500' : 'bg-primary'}`}></div>
                    )}
                  </div>

                  <div className={`flex-1 transition-all duration-500 ${isDone || isCurrent ? 'opacity-100' : 'opacity-30'}`}>
                    <h4 className={`font-black text-sm uppercase tracking-tight leading-none mb-1 ${isCurrent ? (step.id === 'Cancelled' ? 'text-red-500' : 'text-primary') : 'text-dark'}`}>
                        {step.label}
                    </h4>
                    <p className="text-[11px] text-graytext font-bold leading-tight">{step.sub}</p>
                  </div>
               </div>
             )
           })}
        </div>

        {/* Floating Rider Action Card - Fixed at bottom */}
        {isRiderVisible && (
            <div className="fixed bottom-0 left-0 right-0 bg-white p-6 z-[100] border-t border-gray-100 shadow-[0_-25px_60px_rgba(0,0,0,0.15)] animate-slide-up rounded-t-[40px]">
                <div className="flex items-center gap-5">
                    {/* Rider Avatar */}
                    <div className="relative">
                        <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-primary/20 shadow-sm bg-gray-50">
                            <img 
                                src={`https://ui-avatars.com/api/?name=${currentOrder.deliveryBoyName}&background=0C831F&color=fff&size=128&bold=true`} 
                                className="w-full h-full object-cover" 
                                alt="Driver" 
                            />
                        </div>
                        <div className="absolute -bottom-1 -right-1 bg-primary text-white p-1 rounded-lg border-2 border-white shadow-sm">
                            <ShieldCheck size={12} strokeWidth={3} />
                        </div>
                    </div>

                    {/* Rider Information */}
                    <div className="flex-1">
                        <div className="flex flex-col mb-1.5">
                            <h3 className="font-black text-dark text-lg leading-tight truncate">{currentOrder.deliveryBoyName}</h3>
                            <div className="flex items-center gap-1.5">
                                <span className="text-[11px] font-black text-primary bg-primary/5 px-2 py-0.5 rounded tracking-widest border border-primary/10">
                                    {formatHiddenPhone(currentOrder.deliveryBoyPhone || "")}
                                </span>
                            </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></div>
                            <p className="text-[9px] text-graytext font-black uppercase tracking-widest">Your Delivery Hero</p>
                        </div>
                    </div>

                    {/* Direct Call Button */}
                    {currentOrder.deliveryBoyPhone && (
                        <a 
                            href={`tel:${currentOrder.deliveryBoyPhone}`}
                            className="w-14 h-14 bg-primary text-white rounded-2xl flex items-center justify-center active:scale-90 transition-all shadow-xl shadow-green-100 border-2 border-white/20"
                        >
                            <Phone size={26} strokeWidth={3} />
                        </a>
                    )}
                </div>
            </div>
        )}
      </div>
    </div>
  );
};
