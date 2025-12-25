
import React, { useState } from 'react';
import { useApp } from '../state/AppContext';
import { Button } from '../components/Button';
import { Truck, Carrot, BadgePercent } from 'lucide-react';

export const OnboardingScreen = () => {
  const { navigate } = useApp();
  const [step, setStep] = useState(0);

  const steps = [
    {
      icon: <Truck size={80} className="text-primary" />,
      title: "Super Fast Delivery",
      desc: "Get your groceries delivered in 10 minutes or less. We value your time."
    },
    {
      icon: <Carrot size={80} className="text-orange-500" />,
      title: "Farm Fresh Vegetables",
      desc: "Directly sourced from farmers to ensure maximum freshness and quality."
    },
    {
      icon: <BadgePercent size={80} className="text-purple-500" />,
      title: "Best Prices & Offers",
      desc: "Save big on your daily needs with our exclusive deals and discounts."
    }
  ];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      // Bypassing Auth screen and navigating directly to Home
      navigate('Home');
    }
  };

  return (
    <div className="h-screen bg-white flex flex-col p-6 pt-20">
      <div className="flex-1 flex flex-col items-center justify-center text-center animate-fade-in">
        <div className="w-48 h-48 bg-secondary rounded-full flex items-center justify-center mb-10 shadow-inner">
          {steps[step].icon}
        </div>
        <h2 className="text-3xl font-bold text-dark mb-4">{steps[step].title}</h2>
        <p className="text-graytext text-lg leading-relaxed">{steps[step].desc}</p>
      </div>

      <div className="flex justify-center gap-2 mb-8">
        {steps.map((_, i) => (
          <div 
            key={i} 
            className={`h-2 rounded-full transition-all duration-300 ${i === step ? 'w-8 bg-primary' : 'w-2 bg-gray-300'}`} 
          />
        ))}
      </div>

      <Button onClick={handleNext} fullWidth>
        {step === steps.length - 1 ? "Get Started" : "Next"}
      </Button>
    </div>
  );
};
