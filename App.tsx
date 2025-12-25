
import React from 'react';
import { AppProvider, useApp } from './state/AppContext';
import { Layout } from './components/Layout';
import { BottomNav } from './components/BottomNav';
import { CartAnimation } from './components/CartAnimation';
import { FloatingCart } from './components/FloatingCart';

// Screen Imports
import { SplashScreen } from './screens/SplashScreen';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { HomeScreen } from './screens/HomeScreen';
import { ProductDetailsScreen } from './screens/ProductDetailsScreen';
import { CartScreen } from './screens/CartScreen';
import { AddressScreen } from './screens/AddressScreen';
import { OrderSummaryScreen } from './screens/OrderSummaryScreen';
import { TrackingScreen } from './screens/TrackingScreen';
import { AdminPanel } from './screens/AdminPanel';
import { CategoriesScreen } from './screens/CategoriesScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { ProductListScreen } from './screens/ProductListScreen';
import { OrdersScreen } from './screens/OrdersScreen';
import { AboutScreen } from './screens/AboutScreen';
import { PrivacyPolicyScreen } from './screens/PrivacyPolicyScreen';
import { TermsAndConditionsScreen } from './screens/TermsAndConditionsScreen';
import { ContactUsScreen } from './screens/ContactUsScreen';
import { RefundPolicyScreen } from './screens/RefundPolicyScreen';
import { FAQScreen } from './screens/FAQScreen';
import { DeliveryPolicyScreen } from './screens/DeliveryPolicyScreen';

const ScreenRouter = () => {
  const { currentScreen, navigate } = useApp();
  const [isSplash, setIsSplash] = React.useState(true);

  React.useEffect(() => {
    // লোডিং পেজ ৩ সেকেন্ডের জন্য দেখাবে (৩০০০ মিলি-সেকেন্ড)
    const timer = setTimeout(() => {
       setIsSplash(false);
       // যদি বর্তমান স্ক্রিন 'Splash' থাকে, তবে অটোমেটিক 'Home' বা 'Onboarding'-এ পাঠিয়ে দিবে
       if (currentScreen === 'Splash') {
         navigate('Home'); // সরাসরি হোম পেজে যাওয়ার জন্য
       }
    }, 3000); 
    return () => clearTimeout(timer);
  }, [currentScreen, navigate]);

  if (isSplash) return <SplashScreen />;

  const renderScreen = () => {
    switch (currentScreen) {
      case 'Splash': return <SplashScreen />;
      case 'Onboarding': return <OnboardingScreen />;
      case 'Home': return <HomeScreen />;
      case 'Categories': return <CategoriesScreen />;
      case 'ProductList': return <ProductListScreen />;
      case 'ProductDetails': return <ProductDetailsScreen />;
      case 'Cart': return <CartScreen />;
      case 'Address': return <AddressScreen />;
      case 'OrderSummary': return <OrderSummaryScreen />;
      case 'Tracking': return <TrackingScreen />;
      case 'Admin': return <AdminPanel />;
      case 'Profile': return <ProfileScreen />;
      case 'Orders': return <OrdersScreen />;
      case 'About': return <AboutScreen />;
      case 'PrivacyPolicy': return <PrivacyPolicyScreen />;
      case 'TermsAndConditions': return <TermsAndConditionsScreen />;
      case 'ContactUs': return <ContactUsScreen />;
      case 'RefundPolicy': return <RefundPolicyScreen />;
      case 'FAQ': return <FAQScreen />;
      case 'DeliveryPolicy': return <DeliveryPolicyScreen />;
      default: return <HomeScreen />;
    }
  };

  return (
    <>
      {renderScreen()}
      <BottomNav />
      <FloatingCart />
      <CartAnimation />
    </>
  );
};

const App = () => {
  return (
    <AppProvider>
      <Layout>
        <ScreenRouter />
      </Layout>
    </AppProvider>
  );
};

export default App;
