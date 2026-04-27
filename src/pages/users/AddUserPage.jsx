import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form'; // Form Validation
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { PasswordInput } from '../../components/PasswordInput';

// Zod Schema for validation
const userSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters")
});

export default function AddUserPage() {
  const navigate = useNavigate();
  const [isActive, setIsActive] = useState(true);
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(userSchema)
  });

  const onSubmit = (data) => {
    const payload = { ...data, isActive };
    console.log("Submitting securely:", payload); // Replace with API
    navigate('/dashboard');
  };

  return (
    <DashboardLayout>
      <form onSubmit={handleSubmit(onSubmit)} className="flex h-full flex-col relative">
        
        {/* Scrollable Form Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8">
          <h1 className="mb-6 text-2xl font-bold text-slate-800">Add New User</h1>
          
          <div className="mx-auto w-full max-w-4xl space-y-6 pb-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="mb-5 text-lg font-bold text-[#21408E]">Basic Information</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="flex flex-col">
                  <label htmlFor="username" className="mb-2 text-sm font-medium text-slate-700">Username *</label>
                  <input id="username" {...register('username')} className="rounded-md border p-3 text-sm outline-none focus:border-[#21408E]" />
                  {errors.username && <span role="alert" className="text-xs text-red-500 mt-1">{errors.username.message}</span>}
                </div>
                
                <div className="flex flex-col">
                  <label htmlFor="email" className="mb-2 text-sm font-medium text-slate-700">Email Address *</label>
                  <input id="email" type="email" {...register('email')} className="rounded-md border p-3 text-sm outline-none focus:border-[#21408E]" />
                  {errors.email && <span role="alert" className="text-xs text-red-500 mt-1">{errors.email.message}</span>}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="mb-4 text-lg font-bold text-[#21408E]">Account Status</h2>
              <div className="flex items-center gap-3">
                {/* Accessible ARIA Toggle Switch */}
                <button
                  type="button"
                  role="switch"
                  aria-checked={isActive}
                  onClick={() => setIsActive(!isActive)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#21408E] focus:ring-offset-2 ${isActive ? 'bg-[#21408E]' : 'bg-slate-200'}`}
                >
                  <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${isActive ? 'translate-x-5' : 'translate-x-1'}`} />
                </button>
                <span className="text-sm font-medium">{isActive ? 'Active' : 'Inactive'}</span>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="mb-5 text-lg font-bold text-[#21408E]">Login Credentials</h2>
              <div className="md:w-1/2">
                <PasswordInput 
                  id="new-password"
                  label="Temporary Password *"
                  {...register('password')}
                  error={errors.password?.message}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Bottom Footer - Solves the overlap issue! */}
        <div className="sticky bottom-0 left-0 right-0 flex items-center justify-end gap-4 border-t border-slate-200 bg-white px-8 py-4 shadow-[0_-4px_12px_rgba(0,0,0,0.04)] z-10">
          <button type="button" onClick={() => navigate('/dashboard')} className="rounded-md border px-6 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
            Cancel
          </button>
          <button type="submit" className="rounded-md bg-[#21408E] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#1a3375]">
            Create User
          </button>
        </div>

      </form>
    </DashboardLayout>
  );
}