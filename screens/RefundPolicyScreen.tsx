import React from 'react';
import { useApp } from '../state/AppContext';
import { ArrowLeft, RotateCcw, Mail, Phone, AlertCircle } from 'lucide-react';

export const RefundPolicyScreen = () => {
  const { navigate } = useApp();

  const Section = ({ title, children }: { title: string; children?: React.ReactNode }) => (
    <div className="mb-6">
      <h3 className="text-dark font-bold text-base mb-2">{title}</h3>
      <div className="text-graytext text-sm leading-relaxed space-y-2">
        {children}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      {/* Header */}
      <div className="bg-white p-4 shadow-sm flex items-center gap-3 sticky top-0 z-20 border-b border-gray-50">
        <button onClick={() => navigate('Profile')} className="p-1 hover:bg-gray-100 rounded-full">
          <ArrowLeft className="text-dark" size={24} />
        </button>
        <h2 className="font-bold text-lg text-dark">Refund & Cancellation</h2>
      </div>

      <div className="p-6 overflow-y-auto no-scrollbar pb-10">
        {/* Intro */}
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
            <RotateCcw size={32} className="text-primary" />
          </div>
          <h1 className="text-2xl font-black text-dark tracking-tight mb-2">VegHaat</h1>
          <p className="text-graytext text-sm italic">
            At VegHaat, we strive to ensure your orders are delivered fresh, on-time, and accurately.
          </p>
        </div>

        <p className="text-graytext text-sm mb-8 leading-relaxed">
          However, we understand that situations may arise where cancellations or refunds are necessary.
        </p>

        {/* Sections */}
        <Section title="1. Order Cancellation">
          <p>Orders can be cancelled before dispatch from the VegHaat delivery partner.</p>
          <p className="font-medium text-dark mt-2">To cancel, contact our support team at:</p>
          <div className="flex flex-col gap-2 mt-2">
            <div className="flex items-center gap-2 text-primary font-bold">
              <Phone size={14} /> +91 7204604883
            </div>
            <div className="flex items-center gap-2 text-primary font-bold">
              <Mail size={14} /> haatveg@gmail.com
            </div>
          </div>
          <p className="mt-2 text-red-500 text-xs italic">Once the order is dispatched, cancellation may not be possible.</p>
        </Section>

        <Section title="2. Refunds">
          <p>Refunds are applicable for:</p>
          <ul className="list-disc ml-5 space-y-1">
            <li>Cancelled orders before dispatch</li>
            <li>Damaged, spoiled, or incorrect products delivered</li>
          </ul>
          <p className="mt-3">Refunds will be processed through the original mode of payment within 5–7 business days.</p>
          <p className="mt-2">Cash on Delivery (COD) orders may be refunded through bank transfer or store credit, as decided by VegHaat.</p>
        </Section>

        <Section title="3. Reporting Damaged or Spoiled Products">
          <ul className="list-disc ml-5 space-y-1">
            <li>Users must report any damaged or spoiled product within 24 hours of delivery.</li>
            <li>Provide photo or video proof for verification.</li>
            <li>VegHaat reserves the right to verify and approve the refund.</li>
          </ul>
        </Section>

        <Section title="4. Limitations">
          <ul className="list-disc ml-5 space-y-1">
            <li>Refunds will not be issued for minor changes in size, weight, or appearance of fresh vegetables or fruits, as they are natural products.</li>
            <li>Delivery delays due to traffic, weather, or unforeseen circumstances are not eligible for refunds.</li>
          </ul>
        </Section>

        <Section title="5. Contact Support">
          <p>For all refund or cancellation queries, contact:</p>
          <div className="flex items-center gap-4 mt-3">
             <a href="tel:+917204604883" className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl border border-gray-100 text-primary font-bold text-sm">
                <Phone size={18} /> Call
             </a>
             <a href="mailto:haatveg@gmail.com" className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl border border-gray-100 text-primary font-bold text-sm">
                <Mail size={18} /> Email
             </a>
          </div>
        </Section>

        <div className="mt-10 p-4 bg-primary/5 rounded-2xl border border-primary/10">
           <div className="flex items-center gap-2 mb-2">
              <AlertCircle size={18} className="text-primary" />
              <span className="font-bold text-dark text-sm">Our Commitment</span>
           </div>
           <p className="text-xs text-graytext leading-relaxed">
             We are committed to quick and fair resolution to ensure customer satisfaction. Your trust is our priority.
           </p>
        </div>
      </div>
    </div>
  );
};
