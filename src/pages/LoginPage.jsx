import React, { useState } from 'react';
import { FiEyeOff, FiEye } from 'react-icons/fi';
import logo from '../assets/ohc-logo.svg';
import illustration from '../assets/frame2.svg';

const LoginPage = () => {
  const [username, setUsername] = useState('Rohan@007');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(true);

  const handleLogin = (e) => {
    e.preventDefault();
    if (!password) {
      setError(true);
    } else {
      setError(false);
      console.log("Logging in with", username, password);
    }
  };

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden font-sans text-slate-800 md:flex-row">
      {/* Left Panel */}
      <div className="hidden h-full w-full flex-col bg-[#E6EEF6] p-8 md:flex md:w-1/2">
        <div className="w-full">
          <img src={logo} alt="OHC Logo" className="h-10 w-auto object-contain" />
        </div>
        <div className="flex flex-1 items-center justify-center p-8">
          <img 
            src={illustration} 
            alt="OHC Medical Illustration" 
            className="h-full w-full max-h-[80%] max-w-[500px] object-contain drop-shadow-sm" 
          />
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex h-full w-full items-center justify-center overflow-y-auto bg-[#F8FAFC] p-6 md:w-1/2 sm:p-12">
        <div className="w-full max-w-[400px]">
          <h1 className="mb-2 text-[28px] font-semibold text-[#21408E]">Sign in to OHC</h1>
          <p className="mb-8 text-[14px] text-slate-500">Sign in to continue to the OHC platform</p>

          <form onSubmit={handleLogin}>
            <div className="mb-5 flex flex-col">
              <label className="mb-2 text-[14px] font-medium text-slate-700">Username</label>
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter Username"
                className="w-full rounded-md border border-slate-200 p-3 text-[14px] outline-none transition-colors focus:border-[#21408E]"
              />
            </div>

            <div className="mb-5 flex flex-col">
              <label className="mb-2 text-[14px] font-medium text-slate-700">Password</label>
              <div className="relative flex items-center">
                <input 
                  type={showPassword ? "text" : "password"} 
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (e.target.value) setError(false);
                  }}
                  placeholder="Enter Your Password"
                  className={`w-full rounded-md border p-3 pr-10 text-[14px] outline-none transition-colors focus:border-[#21408E] ${
                    error ? 'border-red-500' : 'border-slate-200'
                  }`}
                />
                <button 
                  type="button" 
                  className="absolute right-3 flex items-center justify-center text-slate-400 hover:text-slate-600 focus:outline-none"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FiEye size={18} /> : <FiEyeOff size={18} />}
                </button>
              </div>
              {error && (
                <span className="mt-1.5 flex items-center gap-1 text-[12px] text-red-500">
                  ⓘ Password is required
                </span>
              )}
            </div>

            <div className="mb-6 flex items-center justify-between">
              <label className="flex cursor-pointer items-center gap-2 text-[14px] text-slate-500">
                <input type="checkbox" className="h-4 w-4 rounded border-slate-300 focus:ring-[#21408E]" />
                <span>Remember me</span>
              </label>
              <a href="#" className="text-[14px] font-medium text-[#21408E] hover:underline focus:outline-none">
                Forget password?
              </a>
            </div>

            <button type="submit" className="w-full rounded-md bg-[#21408E] p-3 text-[16px] font-medium text-white transition-colors hover:bg-[#1a3375] focus:outline-none focus:ring-2 focus:ring-[#21408E] focus:ring-offset-2">
              Sign in
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;