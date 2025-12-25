
import React, { useState } from 'react';
import { useApp } from '../state/AppContext';
import { Button } from '../components/Button';
import { ArrowLeft, MapPin, Briefcase, Home, User, Phone, AlertCircle } from 'lucide-react';
import { Address } from '../types';

export const AddressScreen = () => {
  const { navigate, setDeliveryAddress } = useApp();
  const [formData, setFormData] = useState({ 
    name: '',
    phone: '',
    street: '', 
    city: '', 
    zip: '' 
  });
  
  const [errors, setErrors] = useState({
    name: '',
    phone: '',
    street: '',
    city: '',
    zip: ''
  });

  const [type, setType] = useState<'Home' | 'Work' | 'Other'>('Home');

  const validate = () => {
    let newErrors = { name: '', phone: '', street: '', city: '', zip: '' };
    let isValid = true;

    if (!formData.name.trim()) {
        newErrors.name = "Please enter your full name";
        isValid = false;
    }

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!formData.phone) {
        newErrors.phone = "Mobile number is required";
        isValid = false;
    } else if (!phoneRegex.test(formData.phone)) {
        newErrors.phone = "Invalid number. Must be 10 digits starting with 6-9";
        isValid = false;
    }

    if (!formData.street.trim()) {
        newErrors.street = "Street/House info is required";
        isValid = false;
    }

    if (!formData.city.trim()) {
        newErrors.city = "City name is required";
        isValid = false;
    }

    const pinCodeRegex = /^\d{6}$/;
    if (!formData.zip) {
        newErrors.zip = "Pin code is required";
        isValid = false;
    } else if (!pinCodeRegex.test(formData.zip)) {
        newErrors.zip = "Invalid pin code. Must be 6 digits";
        isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = () => {
    if (validate()) {
        const newAddress: Address = { ...formData, type };
        setDeliveryAddress(newAddress);
        // Navigate back to Cart, so user can then proceed to Payment step
        navigate('Cart');
    }
  };

  const handleNumericChange = (field: 'phone' | 'zip', val: string, max: number) => {
      const cleanVal = val.replace(/\D/g, '');
      if (cleanVal.length <= max) {
          setFormData({...formData, [field]: cleanVal});
          if (errors[field]) {
              setErrors({...errors, [field]: ''});
          }
      }
  };

  const handleChange = (field: string, val: string) => {
      setFormData({...formData, [field]: val});
      if (errors[field as keyof typeof errors]) {
          setErrors({...errors, [field]: ''});
      }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col pb-20 font-sans">
      <div className="bg-white p-4 shadow-sm flex items-center gap-3 sticky top-0 z-30 border-b border-gray-100">
        <button onClick={() => navigate('Cart')} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ArrowLeft className="text-dark" size={24} strokeWidth={3} />
        </button>
        <div>
            <h2 className="font-black text-lg text-dark tracking-tight uppercase">Delivery Address</h2>
            <p className="text-[10px] text-primary font-black uppercase tracking-widest mt-0.5">Where should we deliver?</p>
        </div>
      </div>

      <div className="p-5 flex-1 overflow-y-auto no-scrollbar">
        <div className="bg-white rounded-[32px] p-8 shadow-sm space-y-6 border border-gray-100">
          
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Contact Details</label>
            <div className="space-y-5">
                <div>
                    <div className={`bg-gray-50 border ${errors.name ? 'border-red-500 bg-red-50/20 shadow-[0_0_15px_rgba(239,68,68,0.1)]' : 'border-gray-100'} rounded-2xl p-4 flex items-center gap-3 transition-all duration-300`}>
                        <User size={18} className={errors.name ? 'text-red-500' : 'text-gray-400'} strokeWidth={3} />
                        <input 
                          type="text" 
                          placeholder="Receiver's Full Name" 
                          className="bg-transparent w-full outline-none text-sm font-black text-dark placeholder-gray-400"
                          value={formData.name}
                          onChange={e => handleChange('name', e.target.value)}
                        />
                    </div>
                    {errors.name && <p className="text-red-500 text-[10px] font-black mt-2 ml-1 flex items-center gap-1 uppercase tracking-tight animate-fade-in"><AlertCircle size={10} /> {errors.name}</p>}
                </div>

                <div>
                    <div className={`bg-gray-50 border ${errors.phone ? 'border-red-500 bg-red-50/20 shadow-[0_0_15px_rgba(239,68,68,0.1)]' : 'border-gray-100'} rounded-2xl p-4 flex items-center gap-3 transition-all duration-300`}>
                        <Phone size={18} className={errors.phone ? 'text-red-500' : 'text-gray-400'} strokeWidth={3} />
                        <div className="flex items-center gap-2">
                            <span className={`text-sm font-black border-r border-gray-200 pr-2 ${errors.phone ? 'text-red-500' : 'text-dark'}`}>+91</span>
                            <input 
                              type="tel" 
                              placeholder="Mobile Number" 
                              className="bg-transparent w-full outline-none text-sm font-black text-dark placeholder-gray-400"
                              value={formData.phone}
                              onChange={e => handleNumericChange('phone', e.target.value, 10)}
                            />
                        </div>
                    </div>
                    {errors.phone && <p className="text-red-500 text-[10px] font-black mt-2 ml-1 flex items-center gap-1 uppercase tracking-tight animate-fade-in"><AlertCircle size={10} /> {errors.phone}</p>}
                </div>
            </div>
          </div>

          <div className="h-px bg-gray-50 w-full"></div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Location Details</label>
            <div className="space-y-5">
                <div>
                    <div className={`bg-gray-50 border ${errors.street ? 'border-red-500 bg-red-50/20 shadow-[0_0_15px_rgba(239,68,68,0.1)]' : 'border-gray-100'} rounded-2xl p-4 flex items-center gap-3 transition-all duration-300`}>
                        <MapPin size={18} className={errors.street ? 'text-red-500' : 'text-gray-400'} strokeWidth={3} />
                        <input 
                          type="text" 
                          className="bg-transparent w-full outline-none text-sm font-black text-dark placeholder-gray-400"
                          placeholder="House No, Street, Landmark"
                          value={formData.street}
                          onChange={e => handleChange('street', e.target.value)}
                        />
                    </div>
                    {errors.street && <p className="text-red-500 text-[10px] font-black mt-2 ml-1 flex items-center gap-1 uppercase tracking-tight animate-fade-in"><AlertCircle size={10} /> {errors.street}</p>}
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                   <div>
                        <input 
                          type="text" 
                          className={`w-full bg-gray-50 p-4 rounded-2xl border ${errors.city ? 'border-red-500 bg-red-50/20' : 'border-gray-100'} outline-none text-sm font-black text-dark placeholder-gray-400 transition-all duration-300`}
                          placeholder="City"
                          value={formData.city}
                          onChange={e => handleChange('city', e.target.value)}
                        />
                        {errors.city && <p className="text-red-500 text-[10px] font-black mt-2 ml-1 uppercase tracking-tighter animate-fade-in">{errors.city}</p>}
                   </div>
                   <div>
                        <input 
                          type="tel" 
                          className={`w-full bg-gray-50 p-4 rounded-2xl border ${errors.zip ? 'border-red-500 bg-red-50/20' : 'border-gray-100'} outline-none text-sm font-black text-dark placeholder-gray-400 transition-all duration-300`}
                          placeholder="Pin Code"
                          value={formData.zip}
                          onChange={e => handleNumericChange('zip', e.target.value, 6)}
                        />
                        {errors.zip && <p className="text-red-500 text-[10px] font-black mt-2 ml-1 uppercase tracking-tighter animate-fade-in">{errors.zip}</p>}
                   </div>
                </div>
            </div>
          </div>

          <div className="pt-2">
             <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 mb-4 block">Save Address As</label>
             <div className="flex gap-3">
               {[
                 { id: 'Home', icon: Home },
                 { id: 'Work', icon: Briefcase },
                 { id: 'Other', icon: MapPin }
               ].map((item) => (
                 <button 
                  key={item.id}
                  onClick={() => setType(item.id as any)}
                  className={`flex-1 py-4 rounded-2xl text-[10px] font-black border flex flex-col items-center justify-center gap-1.5 transition-all duration-300 uppercase tracking-widest ${type === item.id ? 'bg-[#F4FDF6] border-primary text-primary shadow-lg shadow-green-50' : 'bg-white border-gray-100 text-gray-400'}`}
                 >
                   <item.icon size={18} strokeWidth={3} />
                   {item.id}
                 </button>
               ))}
             </div>
          </div>
        </div>
      </div>

      <div className="p-5 bg-white border-t border-gray-100">
        <button 
            onClick={handleSubmit} 
            className="w-full bg-primary text-white h-16 rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl shadow-green-100 active:scale-95 transition-transform"
        >
            Save & Continue
        </button>
      </div>
    </div>
  );
};
