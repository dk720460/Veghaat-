import React from 'react';
import { useApp } from '../state/AppContext';
import { ArrowLeft, Truck, MapPin, Clock, AlertTriangle } from 'lucide-react';

export const DeliveryPolicyScreen = () => {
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
        <h2 className="font-bold text-lg text-dark">Delivery Policy</h2>
      </div>

      <div className="p-6 overflow-y-auto no-scrollbar pb-10">
        {/* Intro */}
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
            <Truck size={32} className="text-primary" />
          </div>
          <h1 className="text-2xl font-black text-dark tracking-tight mb-2">VegHaat</h1>
          <p className="text-graytext text-sm italic">
            VegHaat is committed to providing fast and reliable delivery of fresh vegetables and grocery items.
          </p>
        </div>

        {/* Sections */}
        <Section title="1. Delivery Area">
          <p>VegHaat delivers orders within city limits, covering an approximate radius of up to 3 kilometers from our service location.</p>
          <div className="flex items-start gap-2 bg-yellow-50 p-3 rounded-lg border border-yellow-100 mt-2">
             <MapPin size={16} className="text-yellow-600 mt-0.5 flex-shrink-0" />
             <p className="text-xs text-yellow-700">Orders placed outside the service area may not be accepted or may require additional delivery time.</p>
          </div>
        </Section>

        <Section title="2. Delivery Time">
          <p>Orders placed within city limits are generally delivered within approximately <span className="text-primary font-bold">30 minutes</span>.</p>
          <p>Orders placed outside the city or beyond the primary service zone may take longer depending on distance, traffic, weather conditions, and operational factors.</p>
        </Section>

        <Section title="3. Estimated Delivery">
          <p>Delivery time shown in the app is an estimate only. Actual delivery time may vary due to unforeseen circumstances.</p>
        </Section>

        <Section title="4. Delay Conditions">
          <p>Delivery delays may occur due to:</p>
          <ul className="list-disc ml-5 space-y-1">
            <li>Traffic congestion</li>
            <li>Weather conditions</li>
            <li>High order volume</li>
            <li>Incorrect or incomplete delivery address</li>
          </ul>
          <p className="mt-2">VegHaat will make reasonable efforts to inform customers in case of significant delays.</p>
        </Section>

        <Section title="5. Failed Delivery">
          <p>If delivery fails due to incorrect address, unavailability of the customer, or refusal to accept the order, VegHaat reserves the right to cancel the order without refund (as applicable).</p>
        </Section>

        <Section title="6. Right to Modify">
          <p>VegHaat reserves the right to modify delivery areas, delivery time estimates, or policies at any time without prior notice.</p>
        </Section>

        <div className="mt-10 p-4 bg-primary/5 rounded-2xl border border-primary/10 text-center">
           <p className="text-xs text-graytext leading-relaxed">
             Thank you for choosing VegHaat. We work hard to ensure your order reaches you as fast as possible.
           </p>
        </div>
      </div>
    </div>
  );
};