
import React from 'react';

export const SplashScreen = () => {
  return (
    <div className="h-screen w-full bg-gradient-to-br from-[#EAD6FF] via-[#F4E1FF] to-white flex flex-col items-center justify-center relative overflow-hidden font-sans">
      
      {/* ব্যাকগ্রাউন্ড ডেকোরেশন */}
      <div className="absolute top-[-15%] left-[-15%] w-[120%] h-[60%] bg-primary/5 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-80 h-80 bg-[#EAD6FF]/40 rounded-full blur-3xl"></div>

      {/* ব্র্যান্ডিং সেকশন - কোনো ব্যাগ আইকন নেই */}
      <div className="z-10 flex flex-col items-center animate-pop-in-up">
        <div className="text-center">
           <h1 className="text-7xl font-[900] text-dark tracking-tighter mb-2 drop-shadow-sm filter contrast-125">
              VegHaat
           </h1>
           <div className="flex items-center justify-center gap-3 mt-4">
              <div className="h-[1px] w-8 bg-primary/20 rounded-full"></div>
              <p className="text-primary text-[11px] font-black tracking-[0.5em] uppercase px-2">
                 Instant Delivery
              </p>
              <div className="h-[1px] w-8 bg-primary/20 rounded-full"></div>
           </div>
        </div>
      </div>

      {/* নিচে লোডিং ইন্ডিকেটর */}
      <div className="absolute bottom-20 flex flex-col items-center space-y-5">
        <div className="flex gap-2">
           <div className="w-2.5 h-2.5 bg-primary rounded-full animate-bounce [animation-delay:-0.3s] shadow-sm"></div>
           <div className="w-2.5 h-2.5 bg-primary/60 rounded-full animate-bounce [animation-delay:-0.15s] shadow-sm"></div>
           <div className="w-2.5 h-2.5 bg-primary/30 rounded-full animate-bounce shadow-sm"></div>
        </div>
        <div className="bg-white/40 backdrop-blur-md px-6 py-2 rounded-full border border-white/50 shadow-sm">
           <p className="text-dark/60 text-[10px] font-black tracking-[0.2em] uppercase">Freshness Guaranteed</p>
        </div>
      </div>

      {/* ফুটার টেক্সট */}
      <div className="absolute bottom-8">
         <p className="text-[9px] text-graytext/50 font-black tracking-widest uppercase">© 2025 VegHaat Technologies</p>
      </div>
    </div>
  );
};
