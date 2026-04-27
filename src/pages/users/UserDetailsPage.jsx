import React from 'react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '../../layouts/DashboardLayout';

export default function UserDetailsPage() {
  return (
    <DashboardLayout>
      <div className="flex-1 overflow-y-auto p-4 sm:p-8">
        <div className="mb-4 text-sm">
          <Link to="/dashboard" className="font-semibold text-[#21408E] hover:underline">User Management</Link>
          <span className="mx-2 text-slate-400">&gt;</span><span className="text-slate-600">Dr. Rajat Sharma</span>
        </div>
        <h1 className="mb-8 text-2xl font-bold text-slate-800">User Details</h1>
        <div className="mx-auto w-full max-w-5xl">
          <div className="h-24 w-full rounded-t-xl bg-[#E6F3F0]"></div>
          <div className="-mt-12 mx-4 sm:mx-8 rounded-xl border border-slate-100 bg-white p-6 sm:p-8 shadow-sm relative z-10">
            <h2 className="mb-6 text-lg font-bold text-[#21408E]">User Info</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="flex flex-col"><label className="mb-2 text-sm text-slate-600">Username</label><div className="rounded-md bg-slate-50 p-3 text-sm font-medium text-slate-800">RjSharma001</div></div>
              <div className="flex flex-col"><label className="mb-2 text-sm text-slate-600">Full Name</label><div className="rounded-md bg-slate-50 p-3 text-sm font-medium text-slate-800">Dr. Rajat Sharma</div></div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}