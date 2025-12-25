
import React from 'react';
import { useApp } from '../state/AppContext';
import { ArrowLeft, FileText, Mail } from 'lucide-react';

export const TermsAndConditionsScreen = () => {
  const { navigate } = useApp();

  // Changed children to optional to resolve TypeScript errors in JSX usage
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
        <h2 className="font-bold text-lg text-dark">Terms & Conditions</h2>
      </div>

      <div className="p-6 overflow-y-auto no-scrollbar pb-10">
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
            <FileText size={32} className="text-primary" />
          </div>
          <h1 className="text-2xl font-black text-dark mb-2 tracking-tight">VegHaat</h1>
          <p className="text-graytext text-xs italic">
            Welcome to VegHaat. By accessing or using the VegHaat mobile application or website, you agree to be bound by these Terms & Conditions.
          </p>
        </div>

        {/* --- English Version --- */}
        <div className="mb-10">
          <h2 className="text-primary font-black text-lg mb-6 border-b-2 border-primary/10 pb-2">English Version</h2>
          
          <Section title="1. Eligibility">
            <p>Users must be at least 18 years of age to place orders on VegHaat. By using this service, you confirm that you are legally competent under the Indian Contract Act, 1872.</p>
          </Section>

          <Section title="2. Nature of Products">
            <ul className="list-disc ml-5 space-y-1">
              <li>Vegetables and groceries are natural and perishable products.</li>
              <li>Size, weight, color, and appearance may vary.</li>
              <li>Product images are for reference purposes only.</li>
            </ul>
          </Section>

          <Section title="3. Account & Information">
            <p>Users must provide accurate and complete information. VegHaat shall not be responsible for issues arising from incorrect delivery details.</p>
          </Section>

          <Section title="4. Pricing & Availability">
            <ul className="list-disc ml-5 space-y-1">
              <li>Prices may vary based on market conditions.</li>
              <li>Product availability is subject to stock.</li>
              <li>VegHaat reserves the right to cancel orders due to unavailability.</li>
            </ul>
          </Section>

          <Section title="5. Orders & Delivery">
            <ul className="list-disc ml-5 space-y-1">
              <li>Delivery timelines (e.g., 30 minutes) are estimated, not guaranteed.</li>
              <li>Delays may occur due to traffic, weather, festivals, or operational issues.</li>
              <li>VegHaat is not responsible for delays caused by incorrect addresses.</li>
            </ul>
          </Section>

          <Section title="6. Payments">
            <p>Payments may be made via UPI, debit/credit cards, wallets, or Cash on Delivery (if available). All online payments are processed securely through RBI-compliant third-party payment gateways.</p>
          </Section>

          <Section title="7. Cancellation & Refund">
            <ul className="list-disc ml-5 space-y-1">
              <li>Orders can be cancelled before dispatch.</li>
              <li>Once dispatched, cancellation may not be permitted.</li>
              <li>Refunds, if applicable, will be processed as per VegHaat’s Refund Policy.</li>
            </ul>
          </Section>

          <Section title="8. Quality Issues">
            <p>In case of damaged or spoiled products, users must report the issue within a reasonable time with proof (image/video), subject to verification.</p>
          </Section>

          <Section title="9. User Conduct">
            <p>Users agree not to misuse the platform, place fraudulent orders, or engage in abusive behavior with delivery personnel.</p>
          </Section>

          <Section title="10. Intellectual Property">
            <p>All content, trademarks, logos, and materials on VegHaat are protected under the Copyright Act, 1957 and are the exclusive property of VegHaat.</p>
          </Section>

          <Section title="11. Limitation of Liability">
            <p>VegHaat shall not be liable for indirect, incidental, or consequential damages. Liability, if any, shall be limited to the value of the order.</p>
          </Section>

          <Section title="12. Suspension or Termination">
            <p>VegHaat reserves the right to suspend or terminate user accounts for violation of these Terms.</p>
          </Section>

          <Section title="13. Amendments">
            <p>VegHaat may modify these Terms & Conditions at any time. Continued use of the service implies acceptance of the updated terms.</p>
          </Section>

          <Section title="14. Governing Law & Jurisdiction">
            <p>These Terms shall be governed by and construed in accordance with the laws of India, and disputes shall be subject to the jurisdiction of Indian courts.</p>
          </Section>

          <Section title="15. Contact Information">
             <div className="flex items-center gap-2 mt-2 p-3 bg-gray-50 rounded-xl border border-gray-100 w-fit">
              <Mail size={16} className="text-primary" />
              <a href="mailto:haatveg@gmail.com" className="text-primary font-bold">haatveg@gmail.com</a>
            </div>
          </Section>
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-100 w-full mb-10"></div>

        {/* --- Bengali Version --- */}
        <div>
          <h2 className="text-primary font-black text-lg mb-6 border-b-2 border-primary/10 pb-2 font-sans">Bengali Version (বাংলা সংস্করণ)</h2>
          
          <Section title="১. যোগ্যতা">
            <p>VegHaat ব্যবহার করে অর্ডার করার জন্য ব্যবহারকারীর বয়স কমপক্ষে ১৮ বছর হতে হবে, যা Indian Contract Act, 1872 অনুযায়ী প্রযোজ্য।</p>
          </Section>

          <Section title="২. পণ্যের প্রকৃতি">
            <ul className="list-disc ml-5 space-y-1">
              <li>সবজি ও গ্রোসারি প্রাকৃতিক ও নষ্ট হওয়ার সম্ভাবনাযুক্ত পণ্য।</li>
              <li>আকার, ওজন ও রঙে পার্থক্য হতে পারে</li>
              <li>ছবিগুলো শুধুমাত্র রেফারেন্সের জন্য</li>
            </ul>
          </Section>

          <Section title="৩. অ্যাকাউন্ট তথ্য">
            <p>সঠিক তথ্য প্রদান করা ব্যবহারকারীর দায়িত্ব। ভুল ঠিকানার কারণে সমস্যা হলে VegHaat দায়ী থাকবে না।</p>
          </Section>

          <Section title="৪. মূল্য ও প্রাপ্যতা">
            <ul className="list-disc ml-5 space-y-1">
              <li>বাজার পরিস্থিতি অনুযায়ী দাম পরিবর্তিত হতে পারে</li>
              <li>স্টক না থাকলে অর্ডার বাতিল করা হতে পারে</li>
            </ul>
          </Section>

          <Section title="৫. অর্ডার ও ডেলিভারি">
            <ul className="list-disc ml-5 space-y-1">
              <li>৩০ মিনিট ডেলিভারি একটি আনুমানিক সময়</li>
              <li>ট্রাফিক, আবহাওয়া বা উৎসবের কারণে দেরি হতে পারে</li>
              <li>ভুল ঠিকানার জন্য VegHaat দায়ী নয়</li>
            </ul>
          </Section>

          <Section title="৬. পেমেন্ট">
            <p>UPI, কার্ড, ওয়ালেট বা ক্যাশ অন ডেলিভারি (যদি প্রযোজ্য হয়) গ্রহণযোগ্য। সব অনলাইন পেমেন্ট RBI অনুমোদিত থার্ড-পার্টি গেটওয়ে মাধ্যমে সম্পন্ন হয়।</p>
          </Section>

          <Section title="৭. বাতিল ও রিফান্ড">
            <ul className="list-disc ml-5 space-y-1">
              <li>ডিসপ্যাচের আগে অর্ডার বাতিল করা যাবে।</li>
              <li>ডিসপ্যাচের পরে রিফান্ড VegHaat–এর নীতিমালা অনুযায়ী হবে।</li>
            </ul>
          </Section>

          <Section title="৮. মান সংক্রান্ত অভিযোগ">
            <p>পণ্য নষ্ট বা ক্ষতিগ্রস্ত হলে প্রমাণসহ নির্দিষ্ট সময়ের মধ্যে জানাতে হবে।</p>
          </Section>

          <Section title="৯. ব্যবহারকারীর আচরণ">
            <p>কোনো ধরনের প্রতারণা, অপব্যবহার বা ডেলিভারি কর্মীর প্রতি অসদাচরণ গ্রহণযোগ্য নয়।</p>
          </Section>

          <Section title="১০. কপিরাইট">
            <p>VegHaat–এর সকল কনটেন্ট ও লোগো Copyright Act, 1957 অনুযায়ী সুরক্ষিত।</p>
          </Section>

          <Section title="১১. দায়বদ্ধতার সীমা">
            <p>পরোক্ষ ক্ষতির জন্য VegHaat দায়ী নয়। দায়বদ্ধতা সর্বোচ্চ অর্ডার মূল্যের মধ্যে সীমাবদ্ধ।</p>
          </Section>

          <Section title="১২. অ্যাকাউন্ট বাতিল">
            <p>শর্ত লঙ্ঘন করলে অ্যাকাউন্ট স্থগিত বা বাতিল করা হতে পারে।</p>
          </Section>

          <Section title="১৩. শর্তাবলীর পরিবর্তন">
            <p>VegHaat যেকোনো সময় এই শর্তাবলী পরিবর্তন করতে পারে।</p>
          </Section>

          <Section title="১৪. আইন ও বিচারব্যবস্থা">
            <p>এই শর্তাবলী ভারতীয় আইন অনুযায়ী পরিচালিত হবে এবং ভারতীয় আদালতের অধিক্ষেত্রে পড়বে।</p>
          </Section>

          <Section title="১৫. যোগাযোগ">
             <div className="flex items-center gap-2 mt-2 p-3 bg-gray-50 rounded-xl border border-gray-100 w-fit">
              <Mail size={16} className="text-primary" />
              <a href="mailto:haatveg@gmail.com" className="text-primary font-bold">haatveg@gmail.com</a>
            </div>
          </Section>
        </div>
      </div>
    </div>
  );
};
