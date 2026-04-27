import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../layouts/AuthLayout';
import { PasswordInput } from '../../components/PasswordInput';

export default function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [touched, setTouched] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setTouched(true);
    if (!password || !username) { setError("Both fields are required"); return; }
    setError('');
    navigate('/dashboard'); 
  };

  return (
    <AuthLayout>
      <h1 className="mb-2 text-[28px] font-semibold text-[#21408E]">Sign in to OHC</h1>
      <p className="mb-8 text-sm text-slate-500">Sign in to continue to the OHC platform</p>
      <form onSubmit={handleLogin}>
        <div className="mb-5 flex flex-col">
          <label htmlFor="username" className="mb-2 text-sm font-medium text-slate-700">Username</label>
          <input id="username" type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter Username" className="w-full rounded-md border border-slate-200 p-3 text-sm outline-none focus:border-[#21408E]" />
        </div>
        <PasswordInput id="login-password" label="Password" placeholder="Enter Your Password" value={password} onChange={(e) => { setPassword(e.target.value); if (touched) setError(''); }} error={touched && !password ? error : null} />
        <div className="mb-6 flex items-center justify-between">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-500">
            <input type="checkbox" className="h-4 w-4 rounded border-slate-300" />
            <span>Remember me</span>
          </label>
          <button type="button" onClick={() => navigate('/verify-otp')} className="text-sm font-medium text-[#21408E] hover:underline">Forget password?</button>
        </div>
        <button type="submit" className="w-full rounded-md bg-[#21408E] p-3 text-base font-medium text-white hover:bg-[#1a3375]">Sign in</button>
      </form>
    </AuthLayout>
  );
}