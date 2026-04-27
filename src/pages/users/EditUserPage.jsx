import React from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '../../layouts/DashboardLayout';

export default function EditUserPage() {
  const navigate = useNavigate();

  return (
    <DashboardLayout>
      <form onSubmit={(e) => { e.preventDefault(); navigate('/dashboard'); }} className="flex h-full flex-col relative">
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 pb-24">
          <h1 className="mb-6 text-2xl font-bold text-slate-800">Edit User</h1>
          <div className="mx-auto w-full max-w-4xl space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="mb-5 text-lg font-bold text-[#21408E]">Basic Information</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <input type="text" defaultValue="RjSharma001" className="rounded-md border p-3 text-sm outline-none focus:border-[#21408E]" />
                <input type="email" defaultValue="Rajat007@gmail.com" className="rounded-md border p-3 text-sm outline-none focus:border-[#21408E]" />
              </div>
            </div>
            {/* No Password Field in Edit */}
          </div>
        </div>
        <div className="sticky bottom-0 left-0 right-0 flex justify-end gap-4 border-t border-slate-200 bg-white px-8 py-4 z-10">
          <button type="button" onClick={() => navigate('/dashboard')} className="rounded-md border px-6 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">Cancel</button>
          <button type="submit" className="rounded-md bg-[#21408E] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#1a3375]">Save Changes</button>
        </div>
      </form>
    </DashboardLayout>
  );
}