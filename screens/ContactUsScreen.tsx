import React from 'react';
import { useApp } from '../state/AppContext';
import { ArrowLeft, Phone, Mail, MessageSquare, Headphones, ChevronRight, Clock } from 'lucide-react';

export const ContactUsScreen = () => {
  const { navigate } = useApp();

  const ContactCard = ({ icon: Icon, label, value, href, color }: any) => (
    <a 
      href={href}
      className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-gray-50 active:scale-[0.98] transition-all mb-4"
    >
      <div className={`p-3 rounded-xl ${color}`}>
        <Icon size={24} className="text-white" />
      </div>
      <div className="flex-1">
        <p className="text-xs text-graytext font-bold uppercase tracking-wider">{label}</p>
        <p className="text-dark font-black text-base">{value}</p>
      </div>
      <ChevronRight size={20} className="text-gray-300" />
    </a>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Header */}
      <div className="bg-white p-4 shadow-sm flex items-center gap-3 sticky top-0 z-20 border-b border-gray-50">
        <button onClick={() => navigate('Profile')} className="p-1 hover:bg-gray-100 rounded-full">
          <ArrowLeft className="text-dark" size={24} />
        </button>
        <h2 className="font-bold text-lg text-dark">Contact Us</h2>
      </div>

      <div className="p-6 overflow-y-auto no-scrollbar pb-10">
        {/* Intro */}
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mb-4">
            <Headphones size={40} className="text-primary" />
          </div>
          <h1 className="text-2xl font-black text-dark mb-2 tracking-tight">VegHaat</h1>
          <p className="text-graytext text-sm leading-relaxed px-4">
            We’re here to help! If you have any questions, concerns, or feedback regarding VegHaat, feel free to reach out to us.
          </p>
        </div>

        {/* Contact Methods */}
        <div className="mb-8">
           <h3 className="text-dark font-black text-sm uppercase tracking-widest mb-4 ml-1">Customer Support</h3>
           <ContactCard 
             icon={Phone} 
             label="Mobile" 
             value="+91 7204604883" 
             href="tel:+917204604883"
             color="bg-blue-500"
           />
           <ContactCard 
             icon={Mail} 
             label="Email" 
             value="haatveg@gmail.com" 
             href="mailto:haatveg@gmail.com"
             color="bg-primary"
           />
        </div>

        {/* Support Topics */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-50 mb-8">
          <h3 className="text-dark font-black text-base mb-4">Our team is available to assist you regarding:</h3>
          <ul className="space-y-4">
            {[
              { icon: MessageSquare, text: "Orders & Delivery issues" },
              { icon: Clock, text: "Refunds & Cancellations" },
              { icon: Headphones, text: "Product inquiries" },
              { icon: MessageSquare, text: "App-related questions" }
            ].map((item, idx) => (
              <li key={idx} className="flex items-center gap-3 text-sm text-graytext font-medium">
                <div className="w-2 h-2 rounded-full bg-primary/30" />
                {item.text}
              </li>
            ))}
          </ul>
        </div>

        {/* Closing */}
        <div className="text-center px-4">
          <p className="text-xs text-graytext leading-relaxed italic">
            We strive to respond as quickly as possible and ensure your VegHaat experience is smooth and enjoyable.
          </p>
        </div>
      </div>
    </div>
  );
};