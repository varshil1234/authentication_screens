import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiChevronLeft } from 'react-icons/fi';
import { AuthLayout } from '../../layouts/AuthLayout';

export default function VerifyIdentityPage() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const inputRefs = useRef([]);

  const handleChange = (value, index) => {
    if (value && !/^\d$/.test(value)) return;
    const next = [...otp];
    next[index] = value;
    setOtp(next);
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) inputRefs.current[index - 1].focus();
  };

  const handleVerify = (e) => {
    e.preventDefault();
    navigate('/create-password');
  };

  return (
    <AuthLayout>
      <button onClick={() => navigate('/')} className="mb-6 flex h-8 w-8 items-center justify-center rounded-full border border-[#21408E] text-[#21408E] hover:bg-slate-100">
        <FiChevronLeft size={18} />
      </button>
      <h1 className="mb-2 text-[28px] font-semibold text-[#21408E]">Verify Your Identity</h1>
      <p className="mb-8 text-sm text-slate-500">We've sent a 6-digit code to <span className="font-medium text-[#21408E]">user@gmail.com</span></p>
      <form onSubmit={handleVerify} className="flex flex-col items-center">
        <div className="mb-6 flex w-full justify-between gap-2">
          {otp.map((data, index) => (
            <input key={index} type="text" inputMode="numeric" maxLength="1" ref={(el) => (inputRefs.current[index] = el)} value={data} onChange={(e) => handleChange(e.target.value, index)} onKeyDown={(e) => handleKeyDown(e, index)} onFocus={(e) => e.target.select()} className="h-12 w-full max-w-[3rem] rounded-md border border-slate-200 bg-white text-center text-lg font-medium text-slate-700 outline-none focus:border-[#21408E]" />
          ))}
        </div>
        <button type="submit" className="w-full rounded-md bg-[#21408E] p-3 text-base font-medium text-white hover:bg-[#1a3375]">Verify OTP</button>
      </form>
    </AuthLayout>
  );
}