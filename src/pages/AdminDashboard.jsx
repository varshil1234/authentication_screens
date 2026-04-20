import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FiBell, FiSearch, FiChevronDown, FiChevronLeft, FiChevronRight,
  FiEye, FiEdit2, FiTrash2, FiPlus, FiCheckCircle, FiXCircle,
  FiGrid, FiUsers, FiUserCheck, FiFileText, FiActivity,
  FiAlertTriangle, FiShield, FiBox, FiFolder, FiPieChart, FiAlertCircle
} from 'react-icons/fi';
import logo from '../assets/ohc-logo.svg';

// --- DYNAMIC DUMMY DATA ---
const initialUsers = [
  { id: 'U-001', username: 'RjSharma001', name: 'Dr. Rajat Sharma', empId: 'EMP - 021', role: 'Doctor', email: 'Rjat009874@gmail.com', status: 'Active' },
  { id: 'U-002', username: 'Nisha002', name: 'Nisha Sharma', empId: 'EMP - 098', role: 'Nurse', email: 'Nish776@gmail.com', status: 'Active' },
  { id: 'U-003', username: 'MM001', name: 'Mahesh Mehta', empId: 'EMP - 013', role: 'EHS', email: 'Mehta007@gmail.com', status: 'Inactive' },
  { id: 'U-004', username: 'RKmishra555', name: 'Ronak Mishra', empId: 'EMP - 023', role: 'Unassigned', email: 'Rk009@gmail.com', status: 'Active' },
  { id: 'U-005', username: 'Kshing999', name: 'Dr. Krisha Sing', empId: 'EMP - 009', role: 'Unassigned', email: 'drkrisha99@gmail.com', status: 'Active' },
  { id: 'U-006', username: 'Msharma', name: 'Mahesh Sharma', empId: 'EMP - 010', role: 'Management', email: 'mahesh99@gmail.com', status: 'Active' },
  { id: 'U-007', username: 'Patel9922', name: 'Megha Sharma', empId: 'EMP - 012', role: 'Doctor', email: 'RRR009@gmail.com', status: 'Inactive' },
  { id: 'U-008', username: 'Mayurm000', name: 'Dr. Mayur Mehta', empId: 'EMP - 015', role: 'Doctor', email: 'mayurm99@gmail.com', status: 'Active' },
];

const AdminDashboard = () => {
  const [users, setUsers] = useState(initialUsers);
  const navigate = useNavigate();

  // --- FILTER & SEARCH STATES ---
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  
  // Dropdown toggle states
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showStatusMenu, setShowStatusMenu] = useState(false);

  // --- FILTER LOGIC ---
  const filteredUsers = users.filter((user) => {
    // 1. Search Logic (Checks name, username, empId, and email)
    const matchesSearch = 
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.empId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());

    // 2. Role Filter Logic
    const matchesRole = roleFilter === 'All' || user.role === roleFilter;

    // 3. Status Filter Logic
    const matchesStatus = statusFilter === 'All' || user.status === statusFilter;

    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleClearAll = () => {
    setSearchTerm('');
    setRoleFilter('All');
    setStatusFilter('All');
    setShowRoleMenu(false);
    setShowStatusMenu(false);
  };

  // Helper functions for UI styling
  const getInitials = (name) => {
    const parts = name.replace('Dr. ', '').split(' ');
    return parts.length > 1 ? `${parts[0][0]}${parts[1][0]}` : parts[0][0];
  };

  const renderRoleBadge = (role) => {
    switch (role) {
      case 'Doctor': return <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700"><FiUserCheck /> Doctor</span>;
      case 'Nurse': return <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700"><FiUserCheck /> Nurse</span>;
      case 'EHS': return <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-50 px-3 py-1 text-xs font-medium text-cyan-700"><FiShield /> EHS</span>;
      case 'Management': return <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 px-3 py-1 text-xs font-medium text-purple-700"><FiUsers /> Management</span>;
      case 'Unassigned': return <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-medium text-red-600"><FiAlertCircle /> Unassigned</span>;
      default: return <span>{role}</span>;
    }
  };

  const renderStatusBadge = (status) => {
    if (status === 'Active') {
      return <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700"><div className="h-2 w-2 rounded-full bg-green-500"></div> Active</span>;
    }
    return <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"><FiXCircle /> Inactive</span>;
  };

  // Unassigned user count for the alert banner
  const unassignedCount = filteredUsers.filter(u => u.role === 'Unassigned').length;

  return (
    <div className="flex h-screen w-full bg-[#F4F7FE] font-sans text-slate-800">
      
      {/* ================= SIDEBAR ================= */}
      <aside className="hidden w-64 flex-col border-r border-slate-200 bg-white lg:flex flex-shrink-0">
        {/* Logo */}
        <div className="flex h-20 items-center justify-center border-b border-slate-100 px-6">
          <img src={logo} alt="OHC Logo" className="h-14 w-auto object-contain max-w-full" />
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4 py-6 text-sm">
          <div className="mb-2 px-2 text-xs font-semibold tracking-wider text-slate-400">CORE</div>
          <a href="#" className="mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-600 transition-colors hover:bg-slate-50 hover:text-[#21408E]"><FiGrid size={18} /> Dashboard</a>
          <a href="#" className="mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-600 transition-colors hover:bg-slate-50 hover:text-[#21408E]"><FiUsers size={18} /> Employees</a>
          <a href="#" className="mb-6 flex items-center gap-3 rounded-lg bg-[#F0F4FF] px-3 py-2.5 font-medium text-[#21408E]"><FiUserCheck size={18} /> User Management</a>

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
        <header className="flex h-20 items-center justify-end border-b border-slate-200 bg-white px-8 flex-shrink-0">
          <div className="flex items-center gap-6">
            <button className="relative flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-50">
              <FiBell size={20} />
              <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-red-500"></span>
            </button>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-600">
                RS
              </div>
              <div className="flex flex-col text-sm">
                <span className="font-semibold text-slate-800">Rohan Sharma</span>
                <span className="text-xs text-slate-500">Administrator</span>
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Page Content */}
        <div className="flex-1 overflow-y-auto p-8">
          
          {/* Page Title Row */}
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-800">User Management</h1>
              <p className="mt-1 text-sm text-slate-500">Manage system users, roles, and account access</p>
            </div>
            <button 
              onClick={() => navigate('/add-user')}
              className="flex items-center gap-2 rounded-md bg-[#21408E] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1a3375]"
            >
              <FiPlus /> Add User
            </button>
          </div>

          {/* Action Bar (Filters, Actions, Search) */}
          <div className="mb-4 rounded-t-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4">
              
              <div className="flex flex-wrap items-center gap-3">
                {/* Roles Dropdown */}
                <div className="relative">
                  <button 
                    onClick={() => { setShowRoleMenu(!showRoleMenu); setShowStatusMenu(false); }}
                    className={`flex items-center gap-2 rounded border px-3 py-2 text-sm font-medium transition-colors ${roleFilter !== 'All' ? 'border-[#21408E] bg-[#F0F4FF] text-[#21408E]' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                  >
                    {roleFilter === 'All' ? 'Roles' : roleFilter} <FiChevronDown />
                  </button>
                  {showRoleMenu && (
                    <div className="absolute left-0 top-full z-10 mt-1 w-40 rounded-md border border-slate-200 bg-white py-1 shadow-lg">
                      {['All', 'Doctor', 'Nurse', 'EHS', 'Management', 'Unassigned'].map(role => (
                        <div 
                          key={role} 
                          onClick={() => { setRoleFilter(role); setShowRoleMenu(false); }}
                          className="cursor-pointer px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                        >
                          {role === 'All' ? 'All Roles' : role}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Status Dropdown */}
                <div className="relative">
                  <button 
                    onClick={() => { setShowStatusMenu(!showStatusMenu); setShowRoleMenu(false); }}
                    className={`flex items-center gap-2 rounded border px-3 py-2 text-sm font-medium transition-colors ${statusFilter !== 'All' ? 'border-[#21408E] bg-[#F0F4FF] text-[#21408E]' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                  >
                    {statusFilter === 'All' ? 'Status' : statusFilter} <FiChevronDown />
                  </button>
                  {showStatusMenu && (
                    <div className="absolute left-0 top-full z-10 mt-1 w-32 rounded-md border border-slate-200 bg-white py-1 shadow-lg">
                      {['All', 'Active', 'Inactive'].map(status => (
                        <div 
                          key={status} 
                          onClick={() => { setStatusFilter(status); setShowStatusMenu(false); }}
                          className="cursor-pointer px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                        >
                          {status === 'All' ? 'All Status' : status}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="h-6 w-px bg-slate-200 mx-1"></div>
                
                {/* Bulk Actions */}
                <button className="flex items-center gap-2 rounded px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">
                  <FiUserCheck className="text-slate-400" /> Assign Role
                </button>
                <button className="flex items-center gap-2 rounded px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">
                  <FiCheckCircle className="text-slate-400" /> Activate User
                </button>
                <button className="flex items-center gap-2 rounded px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">
                  <FiXCircle className="text-slate-400" /> Deactivate User
                </button>
                
                {/* Clear All Button */}
                {(searchTerm || roleFilter !== 'All' || statusFilter !== 'All') && (
                  <button 
                    onClick={handleClearAll}
                    className="flex items-center gap-2 rounded px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                  >
                    <FiXCircle /> Clear all
                  </button>
                )}
              </div>
              
              {/* Search Bar */}
              <div className="relative w-64">
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search users...." 
                  className="w-full rounded border border-slate-200 py-2 pl-9 pr-4 text-sm outline-none transition-colors focus:border-[#21408E]"
                />
              </div>
            </div>
          </div>

          {/* Unassigned Role Alert - Only show if there are unassigned users matching the current filters */}
          {unassignedCount > 0 && (
            <div className="mb-4 flex items-center justify-between rounded bg-[#FFF8E6] px-4 py-3 text-sm text-[#B45309] border border-[#FEF3C7]">
              <div className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#B45309] text-white text-xs font-bold">
                  {unassignedCount}
                </span>
                <span>users have unassigned roles. Assign role to these users</span>
              </div>
              <button 
                onClick={() => { setRoleFilter('Unassigned'); setSearchTerm(''); setStatusFilter('All'); }}
                className="rounded bg-[#21408E] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#1a3375]"
              >
                View Details
              </button>
            </div>
          )}

          {/* Data Table */}
          <div className="overflow-hidden rounded-b-xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-600">
                <thead className="border-b border-slate-200 bg-slate-50 text-slate-500">
                  <tr>
                    <th className="px-6 py-4 font-medium"><input type="checkbox" className="rounded border-slate-300" /></th>
                    <th className="px-6 py-4 font-medium">Username</th>
                    <th className="px-6 py-4 font-medium">Name</th>
                    <th className="px-6 py-4 font-medium">Role</th>
                    <th className="px-6 py-4 font-medium">Email</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                    <th className="px-6 py-4 font-medium">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {/* Mapping over filteredUsers instead of users */}
                  {filteredUsers.length > 0 ? (
                    filteredUsers.map((user, index) => (
                      <tr key={index} className="transition-colors hover:bg-slate-50">
                        <td className="px-6 py-4"><input type="checkbox" className="rounded border-slate-300" /></td>
                        <td className="px-6 py-4 font-medium text-slate-800">
                          {user.id}
                          <div className="text-xs font-normal text-slate-500">{user.username}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-200 font-bold text-slate-600">
                              {getInitials(user.name)}
                            </div>
                            <div>
                              <div className="font-medium text-slate-800">{user.name}</div>
                              <div className="text-xs text-slate-500">{user.empId}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">{renderRoleBadge(user.role)}</td>
                        <td className="px-6 py-4">{user.email}</td>
                        <td className="px-6 py-4">{renderStatusBadge(user.status)}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3 text-slate-400">
                            <button onClick={() => navigate('/user-details')} className="hover:text-[#21408E]">
                              <FiEye size={16} />
                            </button>
                            <button className="hover:text-[#21408E]"><FiEdit2 size={16} /></button>
                            <button className="hover:text-red-600"><FiTrash2 size={16} /></button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" className="px-6 py-10 text-center text-slate-500">
                        No users found matching your search and filter criteria.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer */}
            <div className="flex items-center justify-between border-t border-slate-200 bg-white px-6 py-4 text-sm text-slate-500">
              <div>
                {filteredUsers.length > 0 ? `1-${filteredUsers.length} of ${filteredUsers.length} Users` : '0 Users'}
              </div>
              <div className="flex items-center gap-2">
                <button className="flex h-8 w-8 items-center justify-center rounded border border-slate-200 hover:bg-slate-50"><FiChevronLeft size={16} /></button>
                <button className="flex h-8 w-8 items-center justify-center rounded border border-[#21408E] bg-[#F0F4FF] font-medium text-[#21408E]">1</button>
                <button className="flex h-8 w-8 items-center justify-center rounded hover:bg-slate-50"><FiChevronRight size={16} /></button>
              </div>
              <div className="flex items-center gap-2">
                <select className="rounded border border-slate-200 py-1 pl-2 pr-6 outline-none">
                  <option>8</option>
                  <option>16</option>
                </select>
                <span>Requests per Page</span>
              </div>
            </div>
          </div>
          
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;