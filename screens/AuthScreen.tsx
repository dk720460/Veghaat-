
import React, { useState, useEffect } from 'react';
import { useApp } from '../state/AppContext';
import { Button } from '../components/Button';
import { Phone, CheckCircle2, ArrowRight, ShieldCheck, AlertCircle, Loader2 } from 'lucide-react';
import { RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';
import { auth } from '../services/firebase';

export const AuthScreen = () => {
  const { navigate } = useApp();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [confirmationResult, setConfirmationResult] = useState<any>(null);

  // Initialize reCAPTCHA on mount
  useEffect(() => {
    if (!(window as any).recaptchaVerifier) {
      try {
        (window as any).recaptchaVerifier = new RecaptchaVerifier(
          auth,
          'recaptcha-container',
          { 
            size: 'invisible',
            callback: () => { console.log('reCAPTCHA solved'); }
          }
        );
      } catch (err) {
        console.error("Recaptcha Initialization Error:", err);
      }
    }
  }, []);

  const handleSendOtp = async () => {
    setError('');
    const phoneRegex = /^[6-9]\d{9}$/;
    
    if (!phoneNumber) {
      setError("Please enter your mobile number");
      return;
    }
    
    if (!phoneRegex.test(phoneNumber)) {
      setError("Please enter a valid 10-digit mobile number");
      return;
    }

    setLoading(true);
    try {
      const fullPhoneNumber = `+91${phoneNumber}`;
      const appVerifier = (window as any).recaptchaVerifier;
      if (!appVerifier) {
          throw new Error("Recaptcha not initialized. Please refresh.");
      }
      const result = await signInWithPhoneNumber(auth, fullPhoneNumber, appVerifier);
      setConfirmationResult(result);
      setIsOtpSent(true);
    } catch (err: any) {
      console.error("OTP Send Error:", err);
      setError(err.message || "Failed to send OTP. Try again later.");
      // Reset recaptcha if it fails
      if ((window as any).recaptchaVerifier) {
          (window as any).recaptchaVerifier.render().then((widgetId: any) => {
              (window as any).recaptchaVerifier.reset(widgetId);
          });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    setError('');
    if (otp.length !== 6) {
      setError("Please enter the 6-digit OTP sent to your phone");
      return;
    }

    setLoading(true);
    try {
      await confirmationResult.confirm(otp);
      navigate('Home');
    } catch (err: any) {
      console.error("OTP Verify Error:", err);
      setError("Incorrect OTP. Please check and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handlePhoneChange = (val: string) => {
    const clean = val.replace(/\D/g, '').slice(0, 10);
    setPhoneNumber(clean);
    if (error) setError('');
  };

  const handleOtpChange = (val: string) => {
    const clean = val.replace(/\D/g, '').slice(0, 6);
    setOtp(clean);
    if (error) setError('');
  };

  return (
    <div className="h-screen bg-white p-6 flex flex-col font-sans">
      
      {/* Branding Section */}
      <div className="flex-1 flex flex-col items-center justify-center text-center animate-fade-in">
        <div className="w-24 h-24 bg-[#F4FDF6] rounded-[32px] flex items-center justify-center mb-6 shadow-xl shadow-green-50 border border-primary/10">
           <ShieldCheck size={48} className="text-primary" strokeWidth={2.5} />
        </div>
        <h2 className="text-4xl font-black text-dark tracking-tighter mb-2">VegHaat</h2>
        <p className="text-graytext font-bold text-sm uppercase tracking-[0.2em]">Secure Authentication</p>
      </div>

      <div className="space-y-6 pb-10 animate-slide-up">
        {/* Step Indicator */}
        <div className="flex items-center gap-2 mb-2">
           <div className={`h-1 flex-1 rounded-full transition-all duration-500 ${!isOtpSent ? 'bg-primary' : 'bg-primary/20'}`}></div>
           <div className={`h-1 flex-1 rounded-full transition-all duration-500 ${isOtpSent ? 'bg-primary' : 'bg-gray-100'}`}></div>
        </div>

        {!isOtpSent ? (
          <div className="space-y-5">
            <div className="space-y-1">
                <h3 className="text-xl font-black text-dark tracking-tight">Login or Sign Up</h3>
                <p className="text-graytext text-xs font-bold">We will send you a 6-digit OTP for verification</p>
            </div>

            <div className="relative">
                <div className={`bg-gray-50 border-2 ${error ? 'border-red-500 bg-red-50/10' : 'border-gray-100'} rounded-2xl p-4 flex items-center gap-3 transition-all duration-300`}>
                    <div className="flex items-center gap-2 pr-3 border-r border-gray-200">
                        <span className="text-sm font-black text-dark">+91</span>
                    </div>
                    <Phone className={`text-gray-300 ${error ? 'text-red-400' : ''}`} size={20} />
                    <input 
                      type="tel" 
                      placeholder="Enter Mobile Number" 
                      className="bg-transparent w-full outline-none text-base font-black text-dark placeholder-gray-300"
                      value={phoneNumber}
                      onChange={(e) => handlePhoneChange(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendOtp()}
                    />
                </div>
                {error && <p className="text-red-500 text-[10px] font-black mt-2 ml-1 flex items-center gap-1 uppercase tracking-tight animate-fade-in"><AlertCircle size={10} /> {error}</p>}
            </div>

            <button 
              onClick={handleSendOtp} 
              disabled={loading}
              className="w-full bg-primary text-white h-16 rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl shadow-green-100 active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-70"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <>Get Verification OTP <ArrowRight size={18} strokeWidth={3} /></>}
            </button>
          </div>
        ) : (
          <div className="space-y-5 animate-fade-in">
             <div className="space-y-1">
                <div className="flex justify-between items-center">
                    <h3 className="text-xl font-black text-dark tracking-tight">Verify Mobile</h3>
                    <button onClick={() => setIsOtpSent(false)} className="text-primary text-[10px] font-black uppercase underline">Change Number</button>
                </div>
                <p className="text-graytext text-xs font-bold">OTP sent to <span className="text-dark font-black">+91 {phoneNumber}</span></p>
            </div>

            <div className="relative">
                <div className={`bg-gray-50 border-2 ${error ? 'border-red-500 bg-red-50/10' : 'border-gray-100'} rounded-2xl p-4 flex items-center gap-3 transition-all duration-300`}>
                    <CheckCircle2 className={`text-gray-300 ${error ? 'text-red-400' : ''}`} size={20} />
                    <input 
                      type="tel" 
                      placeholder="Enter 6-digit OTP" 
                      className="bg-transparent w-full outline-none text-base font-black text-dark tracking-[0.3em] placeholder-gray-300"
                      value={otp}
                      onChange={(e) => handleOtpChange(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleVerifyOtp()}
                    />
                </div>
                {error && <p className="text-red-500 text-[10px] font-black mt-2 ml-1 flex items-center gap-1 uppercase tracking-tight animate-fade-in"><AlertCircle size={10} /> {error}</p>}
            </div>

            <div className="flex flex-col gap-4">
                <button 
                  onClick={handleVerifyOtp} 
                  disabled={loading}
                  className="w-full bg-primary text-white h-16 rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl shadow-green-100 active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-70"
                >
                  {loading ? <Loader2 className="animate-spin" size={20} /> : "Verify & Continue"}
                </button>
                
                <button 
                  onClick={handleSendOtp}
                  className="text-center text-[11px] font-black text-graytext uppercase tracking-widest active:text-primary transition-colors"
                >
                  Didn't receive code? <span className="text-primary underline">Resend OTP</span>
                </button>
            </div>
          </div>
        )}

        <div className="pt-6">
            <p className="text-[9px] text-graytext text-center font-bold px-10 leading-relaxed uppercase tracking-tighter">
                By continuing, you agree to VegHaat's 
                <span className="text-dark"> Terms of Service </span> 
                and 
                <span className="text-dark"> Privacy Policy </span>
            </p>
        </div>
      </div>
    </div>
  );
};
