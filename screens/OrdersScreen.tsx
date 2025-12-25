
import React, { useState } from 'react';
import { useApp } from '../state/AppContext';
import { Button } from '../components/Button';
import { Package, ChevronRight, ArrowLeft, Clock, MapPin, Phone, Info, X, ShoppingBag } from 'lucide-react';
import { Order } from '../types';

export const OrdersScreen = () => {
  const { orders, navigate, setTrackingOrderId, user } = useApp();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const myOrders = user?.isAdmin ? orders : orders.filter(o => o.userId === user?.id);

  const handleTrackOrder = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setTrackingOrderId(id);
    navigate('Tracking');
  };

  const OrderDetailModal = ({ order, onClose }: { order: Order; onClose: () => void }) => {
    const itemTotal = order.items.reduce((acc, it) => acc + (it.price * it.quantity), 0);
    
    return (
      <div className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm flex items-end animate-fade-in">
         <div className="bg-white w-full rounded-t-[32px] max-h-[90vh] overflow-y-auto no-scrollbar animate-slide-up p-6 flex flex-col">
            <div className="flex justify-between items-center mb-6">
               <h3 className="text-xl font-black text-dark tracking-tight">Order Details</h3>
               <button onClick={onClose} className="p-2 bg-gray-100 rounded-full"><X size={20} /></button>
            </div>

            <div className="space-y-6 flex-1">
                {/* ID & Status */}
                <div className="flex justify-between items-start bg-[#F4FDF6] p-4 rounded-2xl border border-[#0C831F]/10">
                    <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Order Identifier</p>
                        <p className="text-base font-black text-dark">#{order.id}</p>
                    </div>
                    <span className="bg-white px-3 py-1 rounded-full text-[10px] font-black text-[#0C831F] border border-[#0C831F]/20 uppercase">
                        {order.status}
                    </span>
                </div>

                {/* Items List */}
                <div className="space-y-4">
                    <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                        <ShoppingBag size={14} /> Items Ordered
                    </h4>
                    {order.items.map((item, idx) => (
                        <div key={idx} className="flex gap-4 items-center">
                            <div className="w-12 h-12 bg-gray-50 rounded-xl border border-gray-100 p-2 shrink-0">
                                <img src={item.image} className="w-full h-full object-contain" />
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-bold text-dark leading-tight">{item.name}</p>
                                <p className="text-[10px] text-graytext">{item.quantity} x {item.unit}</p>
                            </div>
                            <p className="text-sm font-black text-dark">₹{item.price * item.quantity}</p>
                        </div>
                    ))}
                </div>

                {/* Delivery Address Details */}
                <div className="space-y-3">
                    <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                        <MapPin size={14} /> Delivery To
                    </h4>
                    <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                        <p className="text-sm font-black text-dark">{order.address.name}</p>
                        <p className="text-xs text-graytext mt-1">{order.address.street}, {order.address.city} - {order.address.zip}</p>
                        <p className="text-xs font-bold text-primary mt-2 flex items-center gap-1">
                            <Phone size={12} /> +91 {order.address.phone}
                        </p>
                    </div>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 pt-2">
                    <div className="flex justify-between text-sm">
                        <span className="text-graytext font-medium">Item Total</span>
                        <span className="text-dark font-bold">₹{itemTotal}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-graytext font-medium">Platform Fee</span>
                        <span className="text-dark font-bold">₹10</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-[#0C831F] font-bold">Delivery Fee</span>
                        <span className="text-[#0C831F] font-black uppercase">Free</span>
                    </div>
                    <div className="h-px bg-gray-100 my-1"></div>
                    <div className="flex justify-between text-lg">
                        <span className="text-dark font-black">Paid via {order.total > 0 ? 'Online' : 'COD'}</span>
                        <span className="text-dark font-black">₹{order.total}</span>
                    </div>
                </div>
            </div>

            <div className="mt-8">
                <Button onClick={(e) => handleTrackOrder(e, order.id)} fullWidth>
                    Track Status
                </Button>
            </div>
         </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col pb-32 bg-gray-50 font-sans">
      <div className="px-4 py-4 sticky top-0 z-10 bg-white shadow-sm border-b border-gray-100">
         <div className="flex items-center gap-3">
             <button onClick={() => navigate('Home')} className="p-2 rounded-full hover:bg-gray-50 transition-colors">
                <ArrowLeft className="text-dark" size={24} />
             </button>
             <h2 className="font-black text-xl text-dark tracking-tight">Order History</h2>
         </div>
      </div>

      <div className="px-4 py-5 space-y-4 overflow-y-auto no-scrollbar">
        {myOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-in px-8">
             <div className="bg-white p-8 rounded-[40px] shadow-card mb-6 border border-gray-50">
               <Package size={50} className="text-gray-200" strokeWidth={1.5} />
             </div>
             <h3 className="text-xl font-black text-dark mb-2">No past orders found</h3>
             <p className="text-xs text-graytext mb-8 leading-relaxed font-medium">Looks like you haven't ordered anything yet. Start exploring our fresh collection!</p>
             <Button onClick={() => navigate('Home')} className="px-10">Shop Fresh Items</Button>
          </div>
        ) : (
          myOrders.map((order) => (
            <div 
              key={order.id} 
              onClick={() => setSelectedOrder(order)}
              className="bg-white rounded-[24px] p-5 shadow-sm border border-gray-100 active:scale-[0.98] transition-all relative overflow-hidden group cursor-pointer"
            >
              <div className="flex justify-between items-start mb-4 border-b border-gray-50 pb-4">
                <div className="flex items-center gap-3">
                   <div className="bg-[#F4FDF6] p-3 rounded-2xl text-[#0C831F]">
                     <Package size={22} strokeWidth={2.5} />
                   </div>
                   <div>
                     <h4 className="font-black text-dark text-sm leading-none mb-1.5 uppercase tracking-tight">#{order.id}</h4>
                     <div className="flex items-center gap-1.5 text-[10px] text-graytext font-black uppercase">
                        <Clock size={12} className="text-gray-300" />
                        <span>{new Date(order.date).toLocaleDateString()}</span>
                     </div>
                   </div>
                </div>
                <span className={`text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest border transition-colors
                  ${order.status === 'Delivered' ? 'bg-[#F4FDF6] text-[#0C831F] border-[#0C831F]/20' : 'bg-blue-50 text-blue-600 border-blue-100'}`}>
                  {order.status}
                </span>
              </div>
              
              <div className="space-y-1.5 mb-5 pl-1">
                {order.items.slice(0, 2).map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center">
                     <span className="text-xs font-bold text-dark/70 truncate w-3/4">• {item.quantity} x {item.name}</span>
                  </div>
                ))}
                {order.items.length > 2 && (
                  <p className="text-[10px] text-[#0C831F] font-black uppercase ml-3 mt-1 tracking-wider">+ {order.items.length - 2} More Items</p>
                )}
              </div>
              
              <div className="flex justify-between items-center pt-1">
                 <div className="flex flex-col">
                    <span className="text-[9px] text-graytext uppercase font-black tracking-widest mb-0.5">Bill Amount</span>
                    <span className="text-base font-black text-dark">₹{order.total}</span>
                 </div>
                 <div className="flex gap-2">
                    <button 
                        onClick={() => setSelectedOrder(order)}
                        className="bg-gray-100 text-dark p-2.5 rounded-xl hover:bg-gray-200 transition-colors"
                    >
                        <Info size={18} />
                    </button>
                    <button 
                    onClick={(e) => handleTrackOrder(e, order.id)}
                    className="flex items-center gap-1.5 text-white text-[11px] font-black bg-[#0C831F] px-5 py-2.5 rounded-xl shadow-lg shadow-green-100 active:scale-95 transition-transform uppercase tracking-wider"
                    >
                    Track <ChevronRight size={14} strokeWidth={3} />
                    </button>
                 </div>
              </div>
            </div>
          ))
        )}
      </div>

      {selectedOrder && (
        <OrderDetailModal order={selectedOrder} onClose={() => setSelectedOrder(null)} />
      )}
    </div>
  );
};
