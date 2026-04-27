import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSearch, FiPlus, FiEye, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { DashboardLayout } from '../../layouts/DashboardLayout';

// Custom hook for debouncing search input
const useDebounce = (value, delay = 300) => {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debounced;
};

// Dummy data
const users = [{ id: 'U-001', username: 'RjSharma001', name: 'Dr. Rajat Sharma', email: 'Rjat009874@gmail.com', role: 'Doctor' }];

export default function UsersListPage() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 300);

  // useMemo prevents expensive re-filtering on unrelated state changes
  const filteredUsers = useMemo(() => {
    return users.filter(user => 
      user.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      user.username.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }, [debouncedSearch]);

  return (
    <DashboardLayout>
      <div className="flex-1 overflow-y-auto p-4 sm:p-8">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">User Management</h1>
            <p className="mt-1 text-sm text-slate-500">Manage system users, roles, and account access</p>
          </div>
          <button onClick={() => navigate('/add-user')} className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-[#21408E] px-4 py-2 text-sm font-medium text-white hover:bg-[#1a3375]">
            <FiPlus /> Add User
          </button>
        </div>

        {/* Search */}
        <div className="mb-4 relative w-full sm:w-64">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search users...." 
            className="w-full rounded border border-slate-200 py-2 pl-9 pr-4 text-sm outline-none focus:border-[#21408E]"
            aria-label="Search users"
          />
        </div>

        {/* Desktop Table (Hidden on Mobile) */}
        <div className="hidden md:block overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="border-b border-slate-200 bg-slate-50 text-slate-500">
              <tr>
                <th scope="col" className="px-6 py-4 font-medium">Name</th>
                <th scope="col" className="px-6 py-4 font-medium">Email</th>
                <th scope="col" className="px-6 py-4 font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredUsers.map(user => (
                <tr key={user.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-800">{user.name}</td>
                  <td className="px-6 py-4">{user.email}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-3 text-slate-400">
                      <button aria-label={`View ${user.name}`} className="hover:text-[#21408E]"><FiEye size={16} /></button>
                      <button aria-label={`Edit ${user.name}`} className="hover:text-[#21408E]"><FiEdit2 size={16} /></button>
                      <button aria-label={`Delete ${user.name}`} className="hover:text-red-600"><FiTrash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Card View (Visible ONLY on Mobile) */}
        <div className="md:hidden space-y-3">
          {filteredUsers.map(user => (
            <div key={user.id} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <div className="font-semibold text-slate-800">{user.name}</div>
              <div className="text-sm text-slate-500 mb-3">{user.email}</div>
              <div className="flex gap-4 border-t pt-3">
                <button aria-label={`Edit ${user.name}`} className="text-[#21408E] flex items-center gap-1 text-sm"><FiEdit2 /> Edit</button>
                <button aria-label={`Delete ${user.name}`} className="text-red-600 flex items-center gap-1 text-sm"><FiTrash2 /> Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}