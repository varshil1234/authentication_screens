import React from 'react';
import logo from '../assets/ohc-logo.svg';
import illustration from '../assets/frame2.svg';
import successIcon from '../assets/success-icon.svg'; 

const SuccessPage = () => {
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
      <div className="flex h-full w-full items-center justify-center overflow-y-auto bg-[#F8FAFC] p-6 text-center md:w-1/2 sm:p-12">
        <div className="flex w-full max-w-[400px] flex-col items-center">
          
          <div className="mb-8 w-full max-w-[250px]">
            <img src={successIcon} alt="Password Reset Successful" className="h-auto w-full object-contain" />
          </div>

          <h1 className="mb-3 text-[24px] font-semibold text-[#21408E]">
            Password Updated Successfully
          </h1>
          <p className="mb-8 text-[14px] leading-relaxed text-slate-500">
            Your password has been reset securely. You can now sign in using your new credentials.
          </p>

          <button type="button" className="w-full rounded-md bg-[#21408E] p-3 text-[16px] font-medium text-white transition-colors hover:bg-[#1a3375] focus:outline-none focus:ring-2 focus:ring-[#21408E] focus:ring-offset-2">
            Go to Sign in
          </button>
        </div>
      </div>
    </div>
  );
};

export default SuccessPage;