import React from 'react';
import { useApp } from '../state/AppContext';
import { ArrowLeft, ShoppingBasket } from 'lucide-react';

export const AboutScreen = () => {
  const { navigate } = useApp();

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      {/* Header */}
      <div className="bg-white p-4 shadow-sm flex items-center gap-3 sticky top-0 z-20 border-b border-gray-50">
        <button onClick={() => navigate('Profile')} className="p-1 hover:bg-gray-100 rounded-full">
          <ArrowLeft className="text-dark" size={24} />
        </button>
        <h2 className="font-bold text-lg text-dark">About VegHaat</h2>
      </div>

      <div className="p-6 overflow-y-auto no-scrollbar pb-10">
        {/* App Info Header */}
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center shadow-lg mb-4 rotate-3">
            <ShoppingBasket size={40} className="text-white" />
          </div>
          <h1 className="text-3xl font-black text-dark tracking-tighter">VegHaat</h1>
          <p className="text-primary font-bold text-sm">Fresh groceries, delivered in 30 minutes.</p>
        </div>

        {/* English Content */}
        <div className="space-y-4 mb-10">
          <p className="text-dark text-sm leading-relaxed font-medium">
            VegHaat is a premium quick-commerce grocery delivery app designed to make your daily shopping fast, simple, and hassle-free. We believe that essentials should arrive exactly when you need them—that’s why VegHaat delivers fresh groceries within just 30 minutes.
          </p>
          <p className="text-dark text-sm leading-relaxed">
            Our platform offers a wide range of fresh vegetables, fruits, daily essentials, and household items. By partnering with trusted local sellers, we ensure superior quality, fair pricing, and reliable delivery.
          </p>
          <p className="text-dark text-sm leading-relaxed">
            Powered by smart technology and an efficient delivery network, VegHaat ensures a smooth experience from order placement to doorstep delivery. With an intuitive user interface, secure payment options, and real-time order tracking, we focus on building trust and convenience for our users.
          </p>
          <p className="text-dark text-sm leading-relaxed">
            Our mission goes beyond delivery—we aim to save your time, simplify everyday life, and create a dependable grocery shopping experience.
          </p>
          <p className="text-primary font-black text-base italic">Need it now? VegHaat it.</p>
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-100 w-full mb-10"></div>

        {/* Bengali Content */}
        <div className="space-y-4">
          <p className="text-dark text-sm leading-relaxed font-medium">
            VegHaat একটি প্রিমিয়াম কুইক-কমার্স গ্রোসারি ডেলিভারি অ্যাপ, যা আপনার দৈনন্দিন কেনাকাটাকে করে তোলে দ্রুত, সহজ এবং ঝামেলাহীন। আমরা বিশ্বাস করি—প্রয়োজনীয় জিনিস সময়মতো পাওয়াই আসল সুবিধা। সেই লক্ষ্যেই VegHaat প্রতিশ্রুতি দেয় মাত্র ৩০ মিনিটে গ্রোসারি ডেলিভারি।
          </p>
          <p className="text-dark text-sm leading-relaxed">
            আমাদের প্ল্যাটফর্মে রয়েছে তাজা সবজি, ফলমূল, নিত্যপ্রয়োজনীয় পণ্য এবং ঘরোয়া সামগ্রীর বিস্তৃত সংগ্রহ। স্থানীয় বিশ্বস্ত বিক্রেতাদের সঙ্গে অংশীদারিত্বের মাধ্যমে আমরা নিশ্চিত করি পণ্যের মান, ন্যায্য মূল্য এবং দ্রুত সরবরাহ।
          </p>
          <p className="text-dark text-sm leading-relaxed">
            VegHaat আধুনিক প্রযুক্তি ও স্মার্ট ডেলিভারি নেটওয়ার্ক ব্যবহার করে, যাতে অর্ডার করা থেকে শুরু করে দরজায় পৌঁছানো পর্যন্ত প্রতিটি ধাপ হয় সহজ, নিরাপদ ও নির্ভরযোগ্য। সহজ ইউজার ইন্টারফেস, সুরক্ষিত পেমেন্ট ব্যবস্থা এবং রিয়েল-টাইম অর্ডার ট্র্যাকিং আমাদের সেবাকে আরও বিশ্বাসযোগ্য করে তোলে।
          </p>
          <p className="text-dark text-sm leading-relaxed">
            আমাদের লক্ষ্য শুধু গ্রোসারি পৌঁছে দেওয়া নয়, বরং আপনার সময় বাঁচানো, দৈনন্দিন জীবনকে আরও সহজ করা এবং একটি বিশ্বস্ত শপিং অভিজ্ঞতা গড়ে তোলা।
          </p>
          <p className="text-primary font-black text-base italic">Need it now? VegHaat it.</p>
        </div>
      </div>
    </div>
  );
};