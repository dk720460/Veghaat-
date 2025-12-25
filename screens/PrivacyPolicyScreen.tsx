
import React from 'react';
import { useApp } from '../state/AppContext';
import { ArrowLeft, ShieldCheck, Mail } from 'lucide-react';

export const PrivacyPolicyScreen = () => {
  const { navigate } = useApp();

  // Updated prop type to make children optional, resolving TypeScript errors in JSX usage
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
        <h2 className="font-bold text-lg text-dark">Privacy Policy</h2>
      </div>

      <div className="p-6 overflow-y-auto no-scrollbar pb-10">
        {/* Intro */}
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
            <ShieldCheck size={32} className="text-primary" />
          </div>
          <h1 className="text-2xl font-black text-dark tracking-tight mb-2">VegHaat</h1>
          <p className="text-graytext text-sm italic">
            At VegHaat, we respect your privacy and are committed to protecting your personal information.
          </p>
        </div>

        <p className="text-graytext text-sm mb-8 leading-relaxed">
          This Privacy Policy explains how we collect, use, and safeguard your data when you use the VegHaat mobile application and services.
        </p>

        {/* Sections */}
        {/* Fix: Passed children via JSX content now correctly handled by optional prop type */}
        <Section title="1. Information We Collect">
          <p>We may collect the following information:</p>
          <ul className="list-disc ml-5 space-y-1">
            <li>Personal details such as name, phone number, and email address</li>
            <li>Delivery address and location data</li>
            <li>Order details and transaction history</li>
            <li>Payment-related information (processed securely via third-party payment gateways)</li>
            <li>Device information for app performance and security</li>
          </ul>
        </Section>

        {/* Fix: Passed children via JSX content now correctly handled by optional prop type */}
        <Section title="2. How We Use Your Information">
          <p>Your information is used to:</p>
          <ul className="list-disc ml-5 space-y-1">
            <li>Process and deliver grocery orders</li>
            <li>Improve app performance and user experience</li>
            <li>Communicate order updates and support messages</li>
            <li>Prevent fraud and ensure secure transactions</li>
          </ul>
        </Section>

        {/* Fix: Passed children via JSX content now correctly handled by optional prop type */}
        <Section title="3. Location Access">
          <p>VegHaat may request location access to:</p>
          <ul className="list-disc ml-5 space-y-1">
            <li>Identify delivery availability</li>
            <li>Ensure accurate and timely delivery</li>
          </ul>
          <p className="mt-2 font-medium text-dark">Location data is used only while the app is active and is not misused.</p>
        </Section>

        {/* Fix: Passed children via JSX content now correctly handled by optional prop type */}
        <Section title="4. Data Security">
          <p>We take appropriate security measures to protect your personal data. Sensitive information is encrypted and handled securely using trusted technologies.</p>
        </Section>

        {/* Fix: Passed children via JSX content now correctly handled by optional prop type */}
        <Section title="5. Third-Party Services">
          <p>We may use third-party services such as payment gateways, analytics tools, and cloud services (e.g., Firebase). These services follow their own privacy policies and comply with data protection standards.</p>
        </Section>

        {/* Fix: Passed children via JSX content now correctly handled by optional prop type */}
        <Section title="6. Data Sharing">
          <p>VegHaat does not sell or rent your personal information. Data is shared only with delivery partners and service providers strictly for order fulfillment.</p>
        </Section>

        {/* Fix: Passed children via JSX content now correctly handled by optional prop type */}
        <Section title="7. Your Rights">
          <ul className="list-disc ml-5 space-y-1">
            <li>Access and update your personal information</li>
            <li>Request deletion of your data (subject to legal requirements)</li>
          </ul>
        </Section>

        {/* Fix: Passed children via JSX content now correctly handled by optional prop type */}
        <Section title="8. Changes to This Policy">
          <p>VegHaat may update this Privacy Policy from time to time. Any changes will be reflected within the app.</p>
        </Section>

        {/* Fix: Passed children via JSX content now correctly handled by optional prop type */}
        <Section title="9. Contact Us">
          <p>If you have any questions regarding this Privacy Policy, please contact us at:</p>
          <div className="flex items-center gap-2 mt-3 p-3 bg-gray-50 rounded-xl border border-gray-100 w-fit">
            <Mail size={18} className="text-primary" />
            <a href="mailto:haatveg@gmail.com" className="text-primary font-bold">haatveg@gmail.com</a>
          </div>
        </Section>
      </div>
    </div>
  );
};
