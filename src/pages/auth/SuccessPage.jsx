import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../layouts/AuthLayout';
import successIcon from '../../assets/success-icon.svg';

export default function SuccessPage() {
  const navigate = useNavigate();
  return (
    <AuthLayout>
      <div className="flex w-full flex-col items-center text-center">
        <div className="mb-8 w-full max-w-[250px]">
          <img src={successIcon} alt="Success" className="h-auto w-full object-contain" />
        </div>
        <h1 className="mb-3 text-[24px] font-semibold text-[#21408E]">Password Updated Successfully</h1>
        <p className="mb-8 text-sm text-slate-500">Your password has been reset securely. You can now sign in using your new credentials.</p>
        <button onClick={() => navigate('/')} className="w-full rounded-md bg-[#21408E] p-3 text-base font-medium text-white hover:bg-[#1a3375]">Go to Sign in</button>
      </div>
    </AuthLayout>
  );
}