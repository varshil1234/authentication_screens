import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiChevronLeft } from 'react-icons/fi';
import { AuthLayout } from '../../layouts/AuthLayout';
import { PasswordInput } from '../../components/PasswordInput';

export default function CreatePasswordPage() {
  const navigate = useNavigate();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  return (
    <AuthLayout>
      <button onClick={() => navigate('/verify-otp')} className="mb-6 flex h-8 w-8 items-center justify-center rounded-full border border-[#21408E] text-[#21408E] hover:bg-slate-100">
        <FiChevronLeft size={18} />
      </button>
      <h1 className="mb-2 text-[28px] font-semibold text-[#21408E]">Create New Password</h1>
      <p className="mb-8 text-sm text-slate-500">Create a strong new password to secure your account.</p>
      <form onSubmit={(e) => { e.preventDefault(); navigate('/success'); }}>
        <PasswordInput id="new-pwd" label="New Password" placeholder="Enter New Password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
        <PasswordInput id="conf-pwd" label="Confirm Password" placeholder="Confirm Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
        <button type="submit" className="w-full rounded-md bg-[#21408E] p-3 text-base font-medium text-white hover:bg-[#1a3375]">Reset Password</button>
      </form>
    </AuthLayout>
  );
}