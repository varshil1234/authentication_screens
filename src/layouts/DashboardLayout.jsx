import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { FiGrid, FiUsers, FiUserCheck, FiMenu, FiBell, FiX, FiFolder } from 'react-icons/fi';
import logo from '../assets/ohc-logo.svg';

const NAV_ITEMS = [
  { to: '/dashboard-home', icon: FiGrid, label: 'Dashboard' },
  { to: '/employees', icon: FiUsers, label: 'Employees' },
  { to: '/dashboard', icon: FiUserCheck, label: 'User Management' },
  { to: '/documents', icon: FiFolder, label: 'Documents' },
];

export const DashboardLayout = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const SidebarContent = () => (
    <>
      <div className="flex h-20 flex-shrink-0 items-center justify-center border-b border-slate-100 px-6">
        <img src={logo} alt="OHC Logo" className="h-14 w-auto object-contain" />
      </div>
      <nav className="flex-1 overflow-y-auto px-4 py-6 text-sm">
        <div className="mb-2 px-2 text-xs font-semibold tracking-wider text-slate-400">CORE & OPERATIONS</div>
        {NAV_ITEMS.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={() => setMobileMenuOpen(false)}
            className={({ isActive }) =>
              `mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors ${
                isActive ? 'bg-[#F0F4FF] font-medium text-[#21408E]' : 'text-slate-600 hover:bg-slate-50 hover:text-[#21408E]'
              }`
            }
          >
            <item.icon size={18} /> {item.label}
          </NavLink>
        ))}
      </nav>
    </>
  );

  return (
    <div className="flex h-dvh w-full bg-[#F4F7FE] font-sans text-slate-800">
      <aside className="hidden w-64 flex-shrink-0 flex-col border-r border-slate-200 bg-white lg:flex">
        <SidebarContent />
      </aside>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 lg:hidden" onClick={() => setMobileMenuOpen(false)}>
          <aside className="absolute left-0 top-0 flex h-full w-64 flex-col bg-white shadow-xl" onClick={e => e.stopPropagation()}>
            <button className="absolute right-4 top-4 p-2 text-slate-500" onClick={() => setMobileMenuOpen(false)}><FiX size={24} /></button>
            <SidebarContent />
          </aside>
        </div>
      )}

      <main className="flex flex-1 flex-col overflow-hidden relative">
        <header className="flex h-16 flex-shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-8 lg:justify-end">
          <button className="lg:hidden p-2 text-slate-600" onClick={() => setMobileMenuOpen(true)}><FiMenu size={24} /></button>
          <div className="flex items-center gap-4 sm:gap-6">
            <button className="relative flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-50">
              <FiBell size={20} />
              <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-red-500"></span>
            </button>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-600">RS</div>
              <div className="hidden flex-col text-sm sm:flex">
                <span className="font-semibold text-slate-800">Rohan Sharma</span>
                <span className="text-xs text-slate-500">Administrator</span>
              </div>
            </div>
          </div>
        </header>
        {children || <Outlet />}
      </main>
    </div>
  );
};  