import React from 'react';
import { 
  FiBell, FiGrid, FiUsers, FiUserCheck, FiFileText, FiActivity,
  FiAlertTriangle, FiShield, FiBox, FiFolder, FiPieChart
} from 'react-icons/fi';
import { Link } from 'react-router-dom';
import logo from '../assets/ohc-logo.svg';

const UserDetails = () => {
  return (
    <div className="flex h-screen w-full bg-[#F4F7FE] font-sans text-slate-800">
      
      {/* ================= SIDEBAR ================= */}
      <aside className="hidden w-64 flex-col border-r border-slate-200 bg-white lg:flex">
        <div className="flex h-20 items-center justify-center border-b border-slate-100 px-6">
          <img src={logo} alt="OHC Logo" className="h-8 w-auto" />
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-6 text-sm">
          <div className="mb-2 px-2 text-xs font-semibold tracking-wider text-slate-400">CORE</div>
          <a href="#" className="mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-600 transition-colors hover:bg-slate-50 hover:text-[#21408E]"><FiGrid size={18} /> Dashboard</a>
          <a href="#" className="mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-600 transition-colors hover:bg-slate-50 hover:text-[#21408E]"><FiUsers size={18} /> Employees</a>
          <Link to="/dashboard" className="mb-6 flex items-center gap-3 rounded-lg bg-[#F0F4FF] px-3 py-2.5 font-medium text-[#21408E]"><FiUserCheck size={18} /> User Management</Link>

          <div className="mb-2 px-2 text-xs font-semibold tracking-wider text-slate-400">HEALTH</div>
          <a href="#" className="mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-600 hover:bg-slate-50"><FiFileText size={18} /> Medical Exams</a>
          <a href="#" className="mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-600 hover:bg-slate-50"><FiActivity size={18} /> OPD</a>
          <a href="#" className="mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-600 hover:bg-slate-50"><FiAlertTriangle size={18} /> Occupational Disease</a>
          <a href="#" className="mb-6 flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-600 hover:bg-slate-50"><FiFileText size={18} /> Appointments</a>

          <div className="mb-2 px-2 text-xs font-semibold tracking-wider text-slate-400">SAFETY</div>
          <a href="#" className="mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-600 hover:bg-slate-50"><FiShield size={18} /> Hazards & Exposure</a>
          <a href="#" className="mb-6 flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-600 hover:bg-slate-50"><FiAlertTriangle size={18} /> Incidents</a>

          <div className="mb-2 px-2 text-xs font-semibold tracking-wider text-slate-400">OPERATIONS</div>
          <a href="#" className="mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-600 hover:bg-slate-50"><FiUsers size={18} /> Staff & Workforce</a>
          <a href="#" className="mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-600 hover:bg-slate-50"><FiBox size={18} /> Inventory & Assets</a>
          <a href="#" className="mb-6 flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-600 hover:bg-slate-50"><FiFolder size={18} /> Documents</a>

          <div className="mb-2 px-2 text-xs font-semibold tracking-wider text-slate-400">INTELLIGENCE</div>
          <a href="#" className="mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-600 hover:bg-slate-50"><FiPieChart size={18} /> Compliance & Reports</a>
        </div>
      </aside>

      {/* ================= MAIN CONTENT ================= */}
      <main className="flex flex-1 flex-col overflow-hidden">
        
        {/* Top Header */}
        <header className="flex h-20 items-center justify-end border-b border-slate-200 bg-white px-8">
          <div className="flex items-center gap-6">
            <button className="relative flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-50">
              <FiBell size={20} />
              <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-red-500"></span>
            </button>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-600">RS</div>
              <div className="flex flex-col text-sm">
                <span className="font-semibold text-slate-800">Rohan Sharma</span>
                <span className="text-xs text-slate-500">Administrator</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-8">
          
          {/* Breadcrumbs */}
          <div className="mb-4 text-sm">
            <Link to="/dashboard" className="font-semibold text-[#21408E] hover:underline">User Management</Link>
            <span className="mx-2 text-slate-400">&gt;</span>
            <span className="text-slate-600">Dr. Rajat Sharma</span>
          </div>

          <h1 className="mb-8 text-2xl font-bold text-slate-800">User Details</h1>

          {/* Details Card Container */}
          <div className="mx-auto w-full max-w-5xl">
            {/* Top Greenish Banner */}
            <div className="h-24 w-full rounded-t-xl bg-[#E6F3F0]"></div>
            
            {/* White Info Card (Pulled up slightly over the banner) */}
            <div className="-mt-12 mx-8 rounded-xl border border-slate-100 bg-white p-8 shadow-sm">
              <h2 className="mb-6 text-lg font-bold text-[#21408E]">User Info</h2>
              
              {/* Form Grid */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                
                <div className="flex flex-col">
                  <label className="mb-2 text-sm text-slate-600">Username</label>
                  <div className="rounded-md bg-slate-50 p-3 text-sm text-slate-800">RjSharma001</div>
                </div>

                <div className="flex flex-col">
                  <label className="mb-2 text-sm text-slate-600">Full Name</label>
                  <div className="rounded-md bg-slate-50 p-3 text-sm text-slate-800">Dr. Rajat Sharma</div>
                </div>

                <div className="flex flex-col">
                  <label className="mb-2 text-sm text-slate-600">Email</label>
                  <div className="rounded-md bg-slate-50 p-3 text-sm text-slate-800">RajatSharama007@gmail.com</div>
                </div>

                <div className="flex flex-col">
                  <label className="mb-2 text-sm text-slate-600">Phone Number</label>
                  <div className="rounded-md bg-slate-50 p-3 text-sm text-slate-800">9654142589</div>
                </div>

                <div className="flex flex-col">
                  <label className="mb-2 text-sm text-slate-600">Role</label>
                  <div className="rounded-md bg-slate-50 p-3 text-sm text-slate-800">Doctor</div>
                </div>

                <div className="flex flex-col">
                  <label className="mb-2 text-sm text-slate-600">Designation</label>
                  <div className="rounded-md bg-slate-50 p-3 text-sm text-slate-800">Senior Doctor</div>
                </div>

              </div>
            </div>
          </div>
          
        </div>
      </main>
    </div>
  );
};

export default UserDetails;