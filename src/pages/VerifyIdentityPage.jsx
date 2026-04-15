import React, { useState, useRef } from 'react';
import { FiChevronLeft } from 'react-icons/fi';
import logo from '../assets/ohc-logo.svg';
import illustration from '../assets/frame2.svg';

const VerifyIdentityPage = () => {
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const inputRefs = useRef([]);

  const handleChange = (element, index) => {
    const value = element.value;
    if (isNaN(value)) return false;

    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    if (value !== "" && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleVerify = (e) => {
    e.preventDefault();
    console.log("Verifying OTP:", otp.join(''));
  };

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden font-sans text-slate-800 md:flex-row">
      {/* Left Panel */}
      <div className="hidden h-full w-full flex-col bg-[#E6EEF6] p-8 md:flex md:w-1/2">
        <div className="w-full">
          <img src={logo} alt="OHC Logo" className="h-10 w-auto object-contain" />
        </div>
        <div className="flex flex-1 items-center justify-center p-8">
          <img src={illustration} alt="OHC Medical Illustration" className="h-full w-full max-h-[80%] max-w-[500px] object-contain drop-shadow-sm" />
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex h-full w-full items-center justify-center overflow-y-auto bg-[#F8FAFC] p-6 md:w-1/2 sm:p-12">
        <div className="w-full max-w-[420px]">
          <button className="mb-6 flex h-8 w-8 items-center justify-center rounded-full border border-[#21408E] text-[#21408E] transition-colors hover:bg-slate-100 focus:outline-none">
            <FiChevronLeft size={18} />
          </button>

          <h1 className="mb-2 text-[28px] font-semibold text-[#21408E]">Verify Your Identity</h1>
          <p className="mb-8 text-[14px] text-slate-500">
            We've sent a 6-digit verification code to <span className="font-medium text-[#21408E]">rohanpatel999@gmail.com</span>
          </p>

          <form onSubmit={handleVerify} className="flex flex-col items-center">
            <div className="mb-6 flex w-full justify-between gap-2 sm:gap-3">
              {otp.map((data, index) => (
                <input
                  key={index}
                  type="text"
                  maxLength="1"
                  ref={(ref) => (inputRefs.current[index] = ref)}
                  value={data}
                  onChange={(e) => handleChange(e.target, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  onFocus={(e) => e.target.select()}
                  className="h-12 w-10 rounded-md border border-slate-200 bg-white text-center text-lg font-medium text-slate-700 outline-none transition-colors focus:border-[#21408E] sm:h-14 sm:w-12"
                />
              ))}
            </div>

            <div className="mb-8 text-[13px] text-slate-500">
              Didn't receive the code?{' '}
              <button type="button" className="font-medium text-[#21408E] hover:underline focus:outline-none">
                Resend OTP
              </button>
            </div>

            <button type="submit" className="w-full rounded-md bg-[#21408E] p-3 text-[16px] font-medium text-white transition-colors hover:bg-[#1a3375] focus:outline-none focus:ring-2 focus:ring-[#21408E] focus:ring-offset-2">
              Verify OTP
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default VerifyIdentityPage;