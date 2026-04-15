import React, { useState } from 'react';
import { FiEyeOff, FiEye, FiChevronLeft } from 'react-icons/fi';
import logo from '../assets/ohc-logo.svg';
import illustration from '../assets/frame2.svg';

const CreatePasswordPage = () => {
  const [newPassword, setNewPassword] = useState('*****');
  const [confirmPassword, setConfirmPassword] = useState('****');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState(true); 

  const handleReset = (e) => {
    e.preventDefault();
    console.log("Resetting password...");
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
        <div className="w-full max-w-[400px]">
          <button className="mb-6 flex h-8 w-8 items-center justify-center rounded-full border border-[#21408E] text-[#21408E] transition-colors hover:bg-slate-100 focus:outline-none">
            <FiChevronLeft size={18} />
          </button>

          <h1 className="mb-2 text-[28px] font-semibold text-[#21408E]">Create New Password</h1>
          <p className="mb-8 text-[14px] text-slate-500">Create a strong new password to secure your account.</p>

          <form onSubmit={handleReset}>
            <div className="mb-5 flex flex-col">
              <label className="mb-2 text-[14px] font-medium text-slate-700">New Password</label>
              <div className="relative flex items-center">
                <input 
                  type={showNewPassword ? "text" : "password"} 
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter New Password"
                  className={`w-full rounded-md border p-3 pr-10 text-[14px] outline-none transition-colors focus:border-[#21408E] ${error ? 'border-red-500' : 'border-slate-200'}`}
                />
                <button type="button" className="absolute right-3 flex items-center justify-center text-slate-400 hover:text-slate-600 focus:outline-none" onClick={() => setShowNewPassword(!showNewPassword)}>
                  {showNewPassword ? <FiEye size={18} /> : <FiEyeOff size={18} />}
                </button>
              </div>
              {error && <span className="mt-1.5 flex items-center gap-1 text-[12px] text-red-500">ⓘ Password must be at least 8 characters long</span>}
            </div>

            <div className="mb-8 flex flex-col">
              <label className="mb-2 text-[14px] font-medium text-slate-700">Confirm Password</label>
              <div className="relative flex items-center">
                <input 
                  type={showConfirmPassword ? "text" : "password"} 
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm Password"
                  className="w-full rounded-md border border-[#21408E] p-3 pr-10 text-[14px] outline-none transition-colors"
                />
                <button type="button" className="absolute right-3 flex items-center justify-center text-slate-400 hover:text-slate-600 focus:outline-none" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                  {showConfirmPassword ? <FiEye size={18} /> : <FiEyeOff size={18} />}
                </button>
              </div>
            </div>

            <button type="submit" className="w-full rounded-md bg-[#21408E] p-3 text-[16px] font-medium text-white transition-colors hover:bg-[#1a3375] focus:outline-none focus:ring-2 focus:ring-[#21408E] focus:ring-offset-2">
              Reset Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreatePasswordPage;