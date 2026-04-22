import React, { useState } from 'react';
import { 
  FiBell, FiGrid, FiUsers, FiUserCheck, FiFileText, FiActivity,
  FiAlertTriangle, FiShield, FiBox, FiFolder, FiPieChart,
  FiX, FiChevronDown
} from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/ohc-logo.svg';

const roles = [
  { id: 'admin', title: 'Admin', desc: 'Full system access and configuration' },
  { id: 'doctor', title: 'Doctor', desc: 'Access medical records and examinations' },
  { id: 'nurse', title: 'Nurse', desc: 'Assist in medical operations and records' },
  { id: 'ehs', title: 'EHS', desc: 'Manage safety, hazards, and compliance' },
  { id: 'hr', title: 'HR', desc: 'Manage employee data and records' },
  { id: 'management', title: 'Management', desc: 'View reports and dashboards' }
];

const EditUser = () => {
  const navigate = useNavigate();
  
  // Pre-filled state based on your mockup
  const [username, setUsername] = useState('RjSharma001');
  const [email, setEmail] = useState('Rajat007@gmail.com');
  const [phone, setPhone] = useState('9654142589');
  const [designation, setDesignation] = useState('');
  const [selectedRole, setSelectedRole] = useState('doctor');
  const [isActive, setIsActive] = useState(true);

  const handleCancel = () => {
    navigate('/dashboard');
  };

  const handleSave = (e) => {
    e.preventDefault();
    console.log("Saving user changes...");
    navigate('/dashboard'); // Redirect back to dashboard on success
  };

  return (
    <div className="flex h-screen w-full bg-[#F4F7FE] font-sans text-slate-800">
      
      {/* ================= SIDEBAR (Reused) ================= */}
      <aside className="hidden w-64 flex-col border-r border-slate-200 bg-white lg:flex flex-shrink-0">
        <div className="flex h-20 items-center justify-center border-b border-slate-100 px-6">
          <img src={logo} alt="OHC Logo" className="h-14 w-auto object-contain max-w-full" />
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
          <a href="/documents" className="mb-6 flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-600 transition-colors hover:bg-slate-50 hover:text-[#21408E]"><FiFolder size={18} /> Documents</a>

          <div className="mb-2 px-2 text-xs font-semibold tracking-wider text-slate-400">INTELLIGENCE</div>
          <a href="#" className="mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-600 hover:bg-slate-50"><FiPieChart size={18} /> Compliance & Reports</a>
        </div>
      </aside>

      {/* ================= MAIN CONTENT ================= */}
      <main className="flex flex-1 flex-col overflow-hidden relative">
        
        {/* Top Header */}
        <header className="flex h-20 items-center justify-end border-b border-slate-200 bg-white px-8 flex-shrink-0">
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

        {/* Scrollable Form Content */}
        <div className="flex-1 overflow-y-auto p-8 pb-24">
          
          {/* Breadcrumbs & Title */}
          <div className="mb-4 text-sm">
            <Link to="/dashboard" className="font-semibold text-[#21408E] hover:underline">User Management</Link>
            <span className="mx-2 text-slate-400">&gt;</span>
            <span className="text-slate-600">Edit User</span>
          </div>
          <h1 className="mb-6 text-2xl font-bold text-slate-800">Edit User</h1>

          <form onSubmit={handleSave} className="mx-auto w-full max-w-4xl space-y-6">
            
            {/* --- Basic Information Card --- */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-5 text-lg font-bold text-[#21408E]">Basic Information</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                
                <div className="flex flex-col">
                  <label className="mb-2 text-sm font-medium text-slate-700">Username *</label>
                  <input 
                    type="text" 
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="rounded-md border border-slate-200 p-3 text-sm outline-none focus:border-[#21408E]" 
                  />
                </div>

                <div className="flex flex-col">
                  <label className="mb-2 text-sm font-medium text-slate-700">Employee Name *</label>
                  <div className="relative">
                    <input type="text" placeholder="Search employee by name or code" className="w-full rounded-md border border-slate-200 p-3 pr-10 text-sm outline-none focus:border-[#21408E]" />
                    <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  </div>
                  
                  {/* Selected Employee Pill/Chip */}
                  <div className="mt-3 flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 text-xs font-bold text-slate-600">RS</div>
                      <div className="text-sm">
                        <div className="font-semibold text-slate-800">Rahul Sharma</div>
                        <div className="text-xs text-slate-500">EMP-001 - Production</div>
                      </div>
                    </div>
                    <button type="button" className="text-[#21408E] hover:text-[#1a3375]"><FiX size={18} /></button>
                  </div>
                </div>

                <div className="flex flex-col">
                  <label className="mb-2 text-sm font-medium text-slate-700">Email Address (Optional)</label>
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="rounded-md border border-slate-200 p-3 text-sm outline-none focus:border-[#21408E]" 
                  />
                </div>

                <div className="flex flex-col">
                  <label className="mb-2 text-sm font-medium text-slate-700">Phone Number</label>
                  <input 
                    type="tel" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="rounded-md border border-slate-200 p-3 text-sm outline-none focus:border-[#21408E]" 
                  />
                </div>

              </div>
            </div>

            {/* --- Role Assignment Card --- */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-5 text-lg font-bold text-[#21408E]">Role Assignment</h2>
              <label className="mb-3 block text-sm font-medium text-slate-700">User Role *</label>
              
              <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                {roles.map((role) => (
                  <div 
                    key={role.id}
                    onClick={() => setSelectedRole(role.id)}
                    className={`flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors ${selectedRole === role.id ? 'border-[#21408E] bg-[#F0F4FF]' : 'border-slate-200 hover:border-slate-300'}`}
                  >
                    <div className={`mt-0.5 flex h-4 w-4 items-center justify-center rounded-full border ${selectedRole === role.id ? 'border-[#21408E]' : 'border-slate-300'}`}>
                      {selectedRole === role.id && <div className="h-2 w-2 rounded-full bg-[#21408E]"></div>}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-800">{role.title}</div>
                      <div className="mt-1 text-xs text-slate-500">{role.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col md:w-1/2 md:pr-2">
                <label className="mb-2 text-sm font-medium text-slate-700">Designation</label>
                <input 
                  type="text" 
                  value={designation}
                  onChange={(e) => setDesignation(e.target.value)}
                  placeholder="e.g Senior Doctor" 
                  className="rounded-md border border-slate-200 p-3 text-sm outline-none focus:border-[#21408E]" 
                />
              </div>
            </div>

            {/* --- Account Status Card --- */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-bold text-[#21408E]">Account Status</h2>
              <div className="flex flex-col">
                <label className="relative inline-flex cursor-pointer items-center">
                  <input type="checkbox" className="peer sr-only" checked={isActive} onChange={() => setIsActive(!isActive)} />
                  <div className="peer h-6 w-11 rounded-full bg-slate-200 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-[#21408E] peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none"></div>
                  <span className="ml-3 text-sm font-semibold text-[#21408E]">{isActive ? 'Active' : 'Inactive'}</span>
                </label>
                <p className="mt-2 text-xs text-slate-500">Inactive users cannot access the system</p>
              </div>
            </div>

          </form>
        </div>

        {/* --- Fixed Bottom Action Bar --- */}
        <div className="absolute bottom-0 left-0 right-0 flex items-center justify-end gap-4 border-t border-slate-200 bg-white px-8 py-4">
          <button onClick={handleCancel} className="rounded-md border border-slate-300 px-6 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none">
            Cancel
          </button>
          <button onClick={handleSave} className="rounded-md bg-[#21408E] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1a3375] focus:outline-none">
            Save Changes
          </button>
        </div>

      </main>
    </div>
  );
};

export default EditUser;