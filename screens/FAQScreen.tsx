import React from 'react';
import { useApp } from '../state/AppContext';
import { ArrowLeft, HelpCircle, Mail, Phone, ChevronRight } from 'lucide-react';

export const FAQScreen = () => {
  const { navigate } = useApp();

  const FAQItem = ({ question, answer }: { question: string; answer: React.ReactNode }) => (
    <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 mb-4 animate-slide-up">
      <h3 className="text-dark font-black text-sm mb-3 flex items-start gap-2">
        <span className="text-primary">Q.</span> {question}
      </h3>
      <div className="text-graytext text-xs leading-relaxed font-medium pl-6 border-l-2 border-primary/10">
        {answer}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Header */}
      <div className="bg-white p-4 shadow-sm flex items-center gap-3 sticky top-0 z-20 border-b border-gray-50">
        <button onClick={() => navigate('Profile')} className="p-1 hover:bg-gray-100 rounded-full">
          <ArrowLeft className="text-dark" size={24} />
        </button>
        <h2 className="font-bold text-lg text-dark">FAQ</h2>
      </div>

      <div className="p-6 overflow-y-auto no-scrollbar pb-10">
        {/* Intro */}
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
            <HelpCircle size={32} className="text-primary" />
          </div>
          <h1 className="text-xl font-black text-dark tracking-tight mb-1">VegHaat – 30 Minute Grocery Delivery App</h1>
          <p className="text-graytext text-xs italic">Frequently Asked Questions</p>
        </div>

        {/* FAQ List */}
        <FAQItem 
          question="What is VegHaat?" 
          answer="VegHaat is a fast and reliable grocery delivery app that delivers fresh vegetables and daily essentials to your doorstep within 30 minutes (estimated)." 
        />

        <FAQItem 
          question="How fast does VegHaat deliver?" 
          answer="VegHaat aims to deliver orders within 30 minutes. Delivery time may vary due to traffic, weather, or location constraints." 
        />

        <FAQItem 
          question="What products are available on VegHaat?" 
          answer={
            <div className="space-y-1">
              <p>You can order:</p>
              <ul className="list-disc ml-4">
                <li>Fresh vegetables</li>
                <li>Fruits</li>
                <li>Daily grocery essentials</li>
                <li>Household items</li>
              </ul>
              <p className="mt-2">Product availability may vary by location.</p>
            </div>
          } 
        />

        <FAQItem 
          question="Is Cash on Delivery (COD) available?" 
          answer="Yes, Cash on Delivery is available in selected areas. Other payment options include UPI, debit/credit cards, and wallets." 
        />

        <FAQItem 
          question="Why do vegetable size and weight vary?" 
          answer="Vegetables are natural products. Size, weight, color, and appearance may vary. Images shown in the app are for reference only." 
        />

        <FAQItem 
          question="Can I cancel my order?" 
          answer="Yes, orders can be cancelled before dispatch. Once the order is dispatched, cancellation may not be possible." 
        />

        <FAQItem 
          question="What if I receive damaged or spoiled vegetables?" 
          answer={
            <div className="space-y-1">
              <p>If you receive damaged or spoiled items:</p>
              <ul className="list-disc ml-4">
                <li>Report the issue within 24 hours</li>
                <li>Share photo/video proof</li>
              </ul>
              <p className="mt-2 text-primary font-bold">Refund or replacement will be processed after verification.</p>
            </div>
          } 
        />

        <FAQItem 
          question="How will I get my refund?" 
          answer="Refunds are processed to the original payment method within 5–7 business days. COD refunds may be processed via bank transfer or store credit." 
        />

        <FAQItem 
          question="Why does VegHaat ask for location permission?" 
          answer={
            <div className="space-y-1">
              <p>Location access helps us:</p>
              <ul className="list-disc ml-4">
                <li>Check service availability</li>
                <li>Ensure accurate and faster delivery</li>
              </ul>
              <p className="mt-2">Your data is handled securely as per our Privacy Policy.</p>
            </div>
          } 
        />

        <FAQItem 
          question="In which areas does VegHaat deliver?" 
          answer="VegHaat currently delivers in selected service areas only. Service locations may expand or change over time." 
        />

        <FAQItem 
          question="How can I contact VegHaat support?" 
          answer={
            <div className="space-y-3">
              <a href="tel:+917204604883" className="flex items-center gap-2 text-primary font-black">
                <Phone size={14} /> +91 7204604883
              </a>
              <a href="mailto:haatveg@gmail.com" className="flex items-center gap-2 text-primary font-black">
                <Mail size={14} /> haatveg@gmail.com
              </a>
            </div>
          } 
        />

        <FAQItem 
          question="Which areas does VegHaat deliver to?" 
          answer="VegHaat delivers within city limits up to 3 km radius. Delivery outside the city may take longer." 
        />

        <FAQItem 
          question="How long does delivery take?" 
          answer="Orders within the city are delivered in about 30 minutes (estimated). Delivery outside the city may require additional time." 
        />

        <div className="mt-8 text-center px-6">
           <p className="text-[10px] text-graytext uppercase font-bold tracking-widest">End of FAQ</p>
        </div>
      </div>
    </div>
  );
};