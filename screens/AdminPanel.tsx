
import React, { useState, useMemo } from 'react';
import { useApp } from '../state/AppContext';
import { Button } from '../components/Button';
import { ArrowLeft, Trash2, Plus, Database, CloudUpload, Image as ImageIcon, Box, Package, ChevronRight, Phone, Tag, AlertCircle, CreditCard } from 'lucide-react';
import { Product, Banner, Order } from '../types';

const CATEGORY_SUGGESTIONS: Record<string, string[]> = {
  'Vegetables & Fruit': ['Fresh Vegetables', 'Fresh Fruits', 'Exotic Vegetables', 'Organic'],
  'Atta, Rice & Dal': ['Atta & Flours', 'Rice', 'Dal & Pulses', 'Grains'],
  'Oil, Ghee & Masala': ['Cooking Oil', 'Ghee', 'Spices & Masala', 'Dry Fruits'],
  'Dairy & Breakfast': ['Milk', 'Curd & Paneer', 'Eggs', 'Butter & Cheese'],
  'Snacks & Munchies': ['Chips & Namkeen', 'Biscuits & Cookies', 'Sweets & Chocolates'],
  'Drinks & Juices': ['Cold Drinks', 'Fruit Juices', 'Energy Drinks', 'Water'],
  'Instant Food': ['Noodles', 'Ready to Eat', 'Frozen Veg', 'Frozen Non-Veg'],
  'Beauty & Personal Care': ['Bath & Body', 'Skin Care', 'Hair Care', 'Baby Care']
};

const SPECIAL_TAGS = ['None', 'Best Seller', 'Hot Deal', 'Limited Offer', 'Trending'];

export const AdminPanel = () => {
  const { products, addProduct, deleteProduct, banners, addBanner, deleteBanner, navigate, seedDatabase, orders, updateOrderStatus } = useApp();
  
  const [activeTab, setActiveTab] = useState<'products' | 'banners' | 'orders'>('products');
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '', 
    price: 0, 
    category: 'Vegetables & Fruit', 
    subCategory: 'Fresh Vegetables', 
    unit: '1 kg', 
    image: 'https://cdn-icons-png.flaticon.com/512/2329/2329865.png',
    discount: '',
    specialTag: 'None',
    stockStatus: 'In Stock'
  });

  const [newBanner, setNewBanner] = useState<Partial<Banner>>({
    imageUrl: '',
    title: ''
  });

  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [deliveryDetails, setDeliveryDetails] = useState({ name: '', phone: '' });

  const subCategoryOptions = useMemo(() => {
    return CATEGORY_SUGGESTIONS[newProduct.category || ''] || ['General'];
  }, [newProduct.category]);

  const handleAddProduct = async () => {
    if(!newProduct.name || !newProduct.price) {
        alert("Name and Price are required");
        return;
    }
    setLoading(true);
    try {
      await addProduct({
        id: '', 
        name: newProduct.name!,
        price: Number(newProduct.price),
        category: newProduct.category || 'Vegetables & Fruit',
        subCategory: newProduct.subCategory || (CATEGORY_SUGGESTIONS[newProduct.category!] ? CATEGORY_SUGGESTIONS[newProduct.category!][0] : 'General'), 
        unit: newProduct.unit || '1 unit',
        image: newProduct.image!,
        description: 'Freshly added item from VegHaat Admin.',
        oldPrice: Math.floor(Number(newProduct.price) * 1.25),
        discount: newProduct.discount || '',
        specialTag: newProduct.specialTag || 'None',
        stockStatus: newProduct.stockStatus || 'In Stock'
      } as Product);
      setIsAdding(false);
      setNewProduct({
        name: '', 
        price: 0, 
        category: 'Vegetables & Fruit', 
        subCategory: 'Fresh Vegetables', 
        unit: '1 kg', 
        image: 'https://cdn-icons-png.flaticon.com/512/2329/2329865.png',
        discount: '',
        specialTag: 'None',
        stockStatus: 'In Stock'
      });
    } catch (e) {
      alert("Error adding product");
    } finally {
      setLoading(false);
    }
  };

  const handleAddBanner = async () => {
    if(!newBanner.imageUrl) {
        alert("Please enter an image URL");
        return;
    }
    setLoading(true);
    try {
      await addBanner({
        id: '',
        imageUrl: newBanner.imageUrl!,
        title: newBanner.title || 'Special Offer',
        active: true
      } as Banner);
      setIsAdding(false);
      setNewBanner({ imageUrl: '', title: '' });
    } catch (e) {
      alert("Error adding banner");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if(window.confirm("Delete this product?")) await deleteProduct(id);
  };

  const handleDeleteBanner = async (id: string) => {
    if(window.confirm("Delete this banner?")) await deleteBanner(id);
  };

  const handleStatusUpdate = (orderId: string, newStatus: Order['status']) => {
    if (newStatus === 'Out for Delivery') {
        setSelectedOrderId(orderId);
    } else {
        updateOrderStatus(orderId, newStatus);
    }
  };

  const confirmDeliveryBoy = () => {
      if (selectedOrderId && deliveryDetails.name && deliveryDetails.phone) {
          updateOrderStatus(selectedOrderId, 'Out for Delivery', deliveryDetails);
          setSelectedOrderId(null);
          setDeliveryDetails({ name: '', phone: '' });
      } else {
          alert("Please enter Delivery Boy Name and Phone");
      }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 font-sans relative">
      <div className="bg-white p-4 shadow-sm flex items-center justify-between sticky top-0 z-10 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('Profile')}><ArrowLeft className="text-dark" /></button>
          <h2 className="font-bold text-lg text-dark">Admin Panel</h2>
        </div>
        <div className="flex gap-2">
           <button onClick={seedDatabase} className="bg-gray-100 text-dark p-2 rounded-lg" title="Seed Initial Data">
             <Database size={20} />
           </button>
           <button onClick={() => setIsAdding(!isAdding)} className="bg-primary text-white p-2 rounded-lg">
             <Plus size={20} />
           </button>
        </div>
      </div>

      <div className="flex p-4 gap-2">
        <button onClick={() => setActiveTab('products')} className={`flex-1 py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1 ${activeTab === 'products' ? 'bg-primary text-white' : 'bg-white text-graytext border border-gray-200'}`}>
          <Box size={14}/> Inventory
        </button>
        <button onClick={() => setActiveTab('banners')} className={`flex-1 py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1 ${activeTab === 'banners' ? 'bg-primary text-white' : 'bg-white text-graytext border border-gray-200'}`}>
          <ImageIcon size={14}/> Banners
        </button>
        <button onClick={() => setActiveTab('orders')} className={`flex-1 py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1 ${activeTab === 'orders' ? 'bg-primary text-white' : 'bg-white text-graytext border border-gray-200'}`}>
          <Package size={14}/> Orders
        </button>
      </div>

      <div className="px-4">
        {isAdding && activeTab !== 'orders' && (
          <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 mb-6 animate-slide-up">
            <h3 className="font-bold mb-3 text-dark flex items-center gap-2">
              <CloudUpload size={18}/> New {activeTab === 'products' ? 'Product' : 'Banner'}
            </h3>
            
            {activeTab === 'products' ? (
              <div className="space-y-3">
                <div className="space-y-1">
                   <label className="text-[10px] font-bold text-gray-400 uppercase">Product Name</label>
                   <input className="w-full bg-gray-50 p-2.5 rounded-lg border border-gray-200 outline-none focus:border-primary text-sm font-medium" placeholder="e.g. Fresh Red Onion" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} />
                </div>
                <div className="flex gap-2">
                   <div className="w-1/2 space-y-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase">Price (₹)</label>
                      <input type="number" className="w-full bg-gray-50 p-2.5 rounded-lg border border-gray-200 outline-none focus:border-primary text-sm font-medium" placeholder="45" value={newProduct.price || ''} onChange={e => setNewProduct({...newProduct, price: Number(e.target.value)})} />
                   </div>
                   <div className="w-1/2 space-y-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase">Unit</label>
                      <input className="w-full bg-gray-50 p-2.5 rounded-lg border border-gray-200 outline-none focus:border-primary text-sm font-medium" placeholder="e.g. 1 kg" value={newProduct.unit} onChange={e => setNewProduct({...newProduct, unit: e.target.value})} />
                   </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                   <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase">Main Category</label>
                      <select className="w-full bg-gray-50 p-2.5 rounded-lg border border-gray-200 outline-none focus:border-primary text-sm font-medium" value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value, subCategory: CATEGORY_SUGGESTIONS[e.target.value] ? CATEGORY_SUGGESTIONS[e.target.value][0] : 'General'})}>
                         {Object.keys(CATEGORY_SUGGESTIONS).map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                         ))}
                      </select>
                   </div>
                   <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase">Sub-Category</label>
                      <select className="w-full bg-gray-50 p-2.5 rounded-lg border border-gray-200 outline-none focus:border-primary text-sm font-medium" value={newProduct.subCategory} onChange={e => setNewProduct({...newProduct, subCategory: e.target.value})}>
                         {subCategoryOptions.map(sub => (
                            <option key={sub} value={sub}>{sub}</option>
                         ))}
                      </select>
                   </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                       <label className="text-[10px] font-bold text-gray-400 uppercase">Discount Tag (e.g. 10% OFF)</label>
                       <input className="w-full bg-gray-50 p-2.5 rounded-lg border border-gray-200 outline-none focus:border-primary text-sm font-medium" placeholder="10% OFF" value={newProduct.discount} onChange={e => setNewProduct({...newProduct, discount: e.target.value})} />
                    </div>
                    <div className="space-y-1">
                       <label className="text-[10px] font-bold text-gray-400 uppercase">Special Label</label>
                       <select className="w-full bg-gray-50 p-2.5 rounded-lg border border-gray-200 outline-none focus:border-primary text-sm font-medium" value={newProduct.specialTag} onChange={e => setNewProduct({...newProduct, specialTag: e.target.value as any})}>
                          {SPECIAL_TAGS.map(tag => (
                             <option key={tag} value={tag}>{tag}</option>
                          ))}
                       </select>
                    </div>
                </div>
                <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase">Stock Availability</label>
                    <div className="flex gap-2">
                        <button 
                            onClick={() => setNewProduct({...newProduct, stockStatus: 'In Stock'})} 
                            className={`flex-1 py-2 rounded-lg text-xs font-black border transition-all ${newProduct.stockStatus === 'In Stock' ? 'bg-green-50 border-primary text-primary' : 'bg-gray-50 border-gray-200 text-graytext'}`}
                        >
                            IN STOCK
                        </button>
                        <button 
                            onClick={() => setNewProduct({...newProduct, stockStatus: 'Out of Stock'})} 
                            className={`flex-1 py-2 rounded-lg text-xs font-black border transition-all ${newProduct.stockStatus === 'Out of Stock' ? 'bg-red-50 border-red-500 text-red-500' : 'bg-gray-50 border-gray-200 text-graytext'}`}
                        >
                            OUT OF STOCK
                        </button>
                    </div>
                </div>
                <div className="space-y-1">
                   <label className="text-[10px] font-bold text-gray-400 uppercase">Image URL</label>
                   <input className="w-full bg-gray-50 p-2.5 rounded-lg border border-gray-200 outline-none focus:border-primary text-sm font-medium" placeholder="Paste Image Link" value={newProduct.image} onChange={e => setNewProduct({...newProduct, image: e.target.value})} />
                </div>
                <Button onClick={handleAddProduct} fullWidth disabled={loading}>{loading ? "Adding..." : "Add to Shop"}</Button>
              </div>
            ) : (
              <div className="space-y-3">
                 <div className="space-y-1">
                   <label className="text-[10px] font-bold text-gray-400 uppercase">Banner Title</label>
                   <input className="w-full bg-gray-50 p-2.5 rounded-lg border border-gray-200 outline-none focus:border-primary text-sm font-medium" placeholder="e.g. Grand Festive Sale" value={newBanner.title} onChange={e => setNewBanner({...newBanner, title: e.target.value})} />
                </div>
                <div className="space-y-1">
                   <label className="text-[10px] font-bold text-gray-400 uppercase">Image Link</label>
                   <input className="w-full bg-gray-50 p-2.5 rounded-lg border border-gray-200 outline-none focus:border-primary text-sm font-medium" placeholder="Paste Banner Link" value={newBanner.imageUrl} onChange={e => setNewBanner({...newBanner, imageUrl: e.target.value})} />
                </div>
                <Button onClick={handleAddBanner} fullWidth disabled={loading}>{loading ? "Adding..." : "Publish Banner"}</Button>
              </div>
            )}
          </div>
        )}

        <div className="flex justify-between items-center mb-4">
           <h3 className="font-bold text-graytext text-sm uppercase tracking-wider">
             {activeTab === 'products' && `Items (${products.length})`}
             {activeTab === 'banners' && `Active Banners (${banners.length})`}
             {activeTab === 'orders' && `Live Orders (${orders.length})`}
           </h3>
        </div>
        
        <div className="space-y-3 pb-24">
          {activeTab === 'products' && (
            products.map(p => (
              <div key={p.id} className={`bg-white p-4 rounded-xl flex justify-between items-center shadow-sm border border-gray-50 ${p.stockStatus === 'Out of Stock' ? 'border-red-200 bg-red-50/10' : ''}`}>
                <div className="flex gap-4 items-center">
                   <div className="w-14 h-14 rounded-lg bg-gray-50 flex items-center justify-center p-2 border border-gray-100">
                      <img src={p.image} className={`w-full h-full object-contain ${p.stockStatus === 'Out of Stock' ? 'grayscale opacity-50' : ''}`} alt={p.name}/>
                   </div>
                   <div>
                     <p className="font-bold text-dark text-sm leading-none mb-1">{p.name}</p>
                     <p className="text-xs text-primary font-bold">₹{p.price} <span className="text-graytext font-medium">/ {p.unit}</span></p>
                     <div className="flex gap-1 items-center mt-1">
                        <span className="text-[8px] bg-gray-100 text-graytext px-1.5 py-0.5 rounded font-black uppercase tracking-tight">{p.category}</span>
                        {p.specialTag && p.specialTag !== 'None' && (
                            <span className="text-[8px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded font-black uppercase tracking-tight">{p.specialTag}</span>
                        )}
                        {p.stockStatus === 'Out of Stock' && (
                            <span className="text-[8px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded font-black uppercase tracking-tight">SOLD OUT</span>
                        )}
                     </div>
                   </div>
                </div>
                <button onClick={() => handleDeleteProduct(p.id)} className="text-red-500 p-2 bg-red-50 rounded-full"><Trash2 size={16} /></button>
              </div>
            ))
          )}
          {activeTab === 'banners' && (
            banners.map(b => (
              <div key={b.id} className="bg-white p-4 rounded-xl flex justify-between items-center shadow-sm border border-gray-100">
                <div className="flex gap-4 items-center overflow-hidden">
                   <div className="w-20 h-12 rounded-lg bg-gray-50 overflow-hidden border border-gray-100"><img src={b.imageUrl} className="w-full h-full object-cover" alt={b.title}/></div>
                   <p className="font-bold text-dark text-sm truncate">{b.title || 'Special Banner'}</p>
                </div>
                <button onClick={() => handleDeleteBanner(b.id)} className="text-red-500 p-2 bg-red-50 rounded-full"><Trash2 size={16} /></button>
              </div>
            ))
          )}
          {activeTab === 'orders' && (
            orders.map(order => (
              <div key={order.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-3">
                 <div className="flex justify-between items-start mb-2">
                    <div>
                       <p className="font-black text-xs text-dark">#{order.id}</p>
                       <p className="text-[10px] text-graytext">{new Date(order.date).toLocaleString()}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                       <span className={`text-[9px] px-2 py-1 rounded-full font-black uppercase ${
                           order.status === 'Cancelled' ? 'bg-red-50 text-red-600' :
                           order.status === 'Returned' ? 'bg-orange-50 text-orange-600' :
                           'bg-blue-50 text-blue-600'
                       }`}>{order.status}</span>
                       <div className="flex items-center gap-1 text-[8px] font-black uppercase text-primary">
                          <CreditCard size={8} />
                          {order.paymentMethod}
                       </div>
                    </div>
                 </div>
                 <div className="py-2 border-y border-gray-50 my-2">
                    {order.items.map((it, idx) => (
                      <p key={idx} className="text-[10px] text-dark">{it.quantity}x {it.name}</p>
                    ))}
                 </div>
                 <div className="flex justify-between items-center mt-3">
                    <p className="font-black text-sm text-dark">₹{order.total}</p>
                    <select className="text-[10px] bg-gray-50 p-1.5 rounded-lg border border-gray-200 outline-none" value={order.status} onChange={(e) => handleStatusUpdate(order.id, e.target.value as any)}>
                       <option value="Processing">Processing</option>
                       <option value="Confirmed">Confirmed</option>
                       <option value="Packaging">Packaging</option>
                       <option value="Out for Delivery">Out for Delivery</option>
                       <option value="Delivered">Delivered</option>
                       <option value="Cancelled">Cancelled</option>
                       <option value="Returned">Returned</option>
                    </select>
                 </div>
              </div>
            ))
          )}
        </div>
      </div>

      {selectedOrderId && (
        <div className="fixed inset-0 bg-black/50 z-[200] flex items-center justify-center p-6 animate-fade-in">
           <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl">
              <h3 className="text-xl font-black text-dark mb-4">Assign Delivery Partner</h3>
              <div className="space-y-4">
                 <div className="space-y-1">
                    <label className="text-[10px] font-black text-gray-400 uppercase">Rider Name</label>
                    <input className="w-full bg-gray-50 p-3 rounded-xl border border-gray-100 outline-none" placeholder="e.g. Rahul Kumar" value={deliveryDetails.name} onChange={e => setDeliveryDetails({...deliveryDetails, name: e.target.value})} />
                 </div>
                 <div className="space-y-1">
                    <label className="text-[10px] font-black text-gray-400 uppercase">Rider Phone</label>
                    <input className="w-full bg-gray-50 p-3 rounded-xl border border-gray-100 outline-none" placeholder="e.g. 9876543210" value={deliveryDetails.phone} onChange={e => setDeliveryDetails({...deliveryDetails, phone: e.target.value})} />
                 </div>
                 <div className="flex gap-3 mt-6">
                    <button onClick={() => setSelectedOrderId(null)} className="flex-1 bg-gray-100 text-dark font-bold py-3 rounded-xl">Cancel</button>
                    <button onClick={confirmDeliveryBoy} className="flex-1 bg-primary text-white font-bold py-3 rounded-xl shadow-lg shadow-green-100">Confirm Rider</button>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};
