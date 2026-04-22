import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FiBell, FiSearch, FiChevronDown, FiChevronLeft, FiChevronRight,
  FiEye, FiEdit2, FiDownload, FiPlus, FiCheckCircle, FiXCircle,
  FiGrid, FiUsers, FiUserCheck, FiFileText, FiActivity,
  FiAlertTriangle, FiShield, FiBox, FiFolder, FiPieChart,
  FiCalendar, FiClock
} from 'react-icons/fi';
import logo from '../assets/ohc-logo.svg';

// --- DYNAMIC DUMMY DATA ---
const initialDocuments = [
  { id: 1, name: 'License Document', type: 'Credential', issuedDate: '01-01-2026', expiryDate: '-', uploadedBy: 'Dr. Patel', status: 'Verified' },
  { id: 2, name: 'Health Policy', type: 'Policy', issuedDate: '12-02-2026', expiryDate: '12-02-2027', uploadedBy: 'Admin', status: 'Pending' },
  { id: 3, name: 'Lab Report', type: 'Medical', issuedDate: '01-01-2026', expiryDate: '-', uploadedBy: 'Dr. Shah', status: 'Verified' },
  { id: 4, name: 'License Document', type: 'Credential', issuedDate: '01-01-2026', expiryDate: '-', uploadedBy: 'Dr. Mehta', status: 'Verified' },
  { id: 5, name: 'Fitness Certificate', type: 'Medical', issuedDate: '01-01-2026', expiryDate: '-', uploadedBy: 'Nurse Megha', status: 'Expiry' },
  { id: 6, name: 'Health Policy', type: 'Credential', issuedDate: '21-03-2026', expiryDate: '21-03-2027', uploadedBy: 'Dr. Patel', status: 'Expiry' },
  { id: 7, name: 'Lab Report', type: 'Medical', issuedDate: '01-01-2026', expiryDate: '-', uploadedBy: 'Dr. Trivedi', status: 'Pending' },
  { id: 8, name: 'Safety certificate', type: 'Medical', issuedDate: '01-01-2026', expiryDate: '-', uploadedBy: 'Safety Officer', status: 'Verified' },
];

const DocumentManagement = () => {
  const [documents, setDocuments] = useState(initialDocuments);
  const navigate = useNavigate();

  // --- FILTER & SEARCH STATES ---
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  
  // Dropdown toggle states
  const [showTypeMenu, setShowTypeMenu] = useState(false);
  const [showStatusMenu, setShowStatusMenu] = useState(false);

  // --- FILTER LOGIC ---
  const filteredDocs = documents.filter((doc) => {
    // Search matches Document Name or Uploaded By
    const matchesSearch = 
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.uploadedBy.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesType = typeFilter === 'All' || doc.type === typeFilter;
    const matchesStatus = statusFilter === 'All' || doc.status === statusFilter;

    return matchesSearch && matchesType && matchesStatus;
  });

  const handleClearAll = () => {
    setSearchTerm('');
    setTypeFilter('All');
    setStatusFilter('All');
    setShowTypeMenu(false);
    setShowStatusMenu(false);
  };

  // --- TOP STATS CALCULATIONS ---
  const credentialCount = documents.filter(d => d.type === 'Credential').length;
  const verifiedCount = documents.filter(d => d.status === 'Verified').length;
  const pendingCount = documents.filter(d => d.status === 'Pending').length;
  const expiryCount = documents.filter(d => d.status === 'Expiry').length;

  // --- HELPER FUNCTIONS ---
  const renderStatusBadge = (status) => {
    switch (status) {
      case 'Verified':
        return <span className="inline-flex items-center gap-1.5 rounded-md bg-[#E6F4EA] px-2.5 py-1 text-xs font-medium text-[#1E8E3E]"><FiCheckCircle /> Verified</span>;
      case 'Pending':
        return <span className="inline-flex items-center gap-1.5 rounded-md bg-[#FEF7E0] px-2.5 py-1 text-xs font-medium text-[#B06000]"><FiClock /> Pending</span>;
      case 'Expiry':
        return <span className="inline-flex items-center gap-1.5 rounded-md bg-[#FCE8E6] px-2.5 py-1 text-xs font-medium text-[#D93025]"><FiCalendar /> Expiry</span>;
      default:
        return <span>{status}</span>;
    }
  };

  return (
    <div className="flex h-screen w-full bg-[#F4F7FE] font-sans text-slate-800">
      
      {/* ================= SIDEBAR ================= */}
      <aside className="hidden w-64 flex-col border-r border-slate-200 bg-white lg:flex flex-shrink-0">
        <div className="flex h-20 items-center justify-center border-b border-slate-100 px-6">
          <img src={logo} alt="OHC Logo" className="h-14 w-auto object-contain max-w-full" />
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-6 text-sm">
          <div className="mb-2 px-2 text-xs font-semibold tracking-wider text-slate-400">CORE</div>
          <a href="#" className="mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-600 transition-colors hover:bg-slate-50 hover:text-[#21408E]"><FiGrid size={18} /> Dashboard</a>
          <a href="#" className="mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-600 transition-colors hover:bg-slate-50 hover:text-[#21408E]"><FiUsers size={18} /> Employees</a>
          <a href="/dashboard" className="mb-6 flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-600 hover:bg-slate-50"><FiUserCheck size={18} /> User Management</a>

          <div className="mb-2 px-2 text-xs font-semibold tracking-wider text-slate-400">HEALTH</div>
          <a href="#" className="mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-600 hover:bg-slate-50"><FiFileText size={18} /> Medical Exams</a>
          <a href="#" className="mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-600 hover:bg-slate-50"><FiActivity size={18} /> OPD</a>
          <a href="#" className="mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-600 hover:bg-slate-50"><FiAlertTriangle size={18} /> Occupational Disease</a>
          <a href="#" className="mb-6 flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-600 hover:bg-slate-50"><FiCalendar size={18} /> Appointments</a>

          <div className="mb-2 px-2 text-xs font-semibold tracking-wider text-slate-400">SAFETY</div>
          <a href="#" className="mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-600 hover:bg-slate-50"><FiShield size={18} /> Hazards & Exposure</a>
          <a href="#" className="mb-6 flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-600 hover:bg-slate-50"><FiAlertTriangle size={18} /> Incidents</a>

          <div className="mb-2 px-2 text-xs font-semibold tracking-wider text-slate-400">OPERATIONS</div>
          <a href="#" className="mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-600 hover:bg-slate-50"><FiUsers size={18} /> Staff & Workforce</a>
          <a href="#" className="mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-600 hover:bg-slate-50"><FiBox size={18} /> Inventory & Assets</a>
          {/* Active Sidebar Item */}
          <div className="mb-6 flex items-center gap-3 rounded-lg bg-[#F0F4FF] px-3 py-2.5 font-medium text-[#21408E]"><FiFolder size={18} /> Documents</div>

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

        {/* Scrollable Page Content */}
        <div className="flex-1 overflow-y-auto p-8">
          
          {/* Page Title Row */}
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-800">Document Management</h1>
              <p className="mt-1 text-sm text-slate-500">Manage medical certificates, reports, and compliance documents securely</p>
            </div>
            <button className="flex items-center gap-2 rounded-md bg-[#21408E] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1a3375]">
              <FiPlus /> Upload Document
            </button>
          </div>

          {/* Stats Bar */}
          <div className="mb-6 flex flex-wrap gap-4">
            <div className="flex items-center gap-2 rounded-md border border-[#FDE68A] bg-[#FFFBEB] px-4 py-2 text-sm font-medium text-[#D97706]">
              <FiShield /> Credential : {credentialCount}
            </div>
            <div className="flex items-center gap-2 rounded-md border border-[#BBF7D0] bg-[#F0FDF4] px-4 py-2 text-sm font-medium text-[#16A34A]">
              <FiCheckCircle /> Verified : {verifiedCount}
            </div>
            <div className="flex items-center gap-2 rounded-md border border-[#FED7AA] bg-[#FFF7ED] px-4 py-2 text-sm font-medium text-[#EA580C]">
              <FiClock /> Pending : {pendingCount}
            </div>
            <div className="flex items-center gap-2 rounded-md border border-[#FECACA] bg-[#FEF2F2] px-4 py-2 text-sm font-medium text-[#DC2626]">
              <FiCalendar /> Expiring Soon : {expiryCount}
            </div>
          </div>

          {/* Action Bar (Filters, Actions, Search) */}
          <div className="mb-4 rounded-t-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4">
              
              <div className="flex flex-wrap items-center gap-3">
                {/* Document Type Dropdown */}
                <div className="relative">
                  <button 
                    onClick={() => { setShowTypeMenu(!showTypeMenu); setShowStatusMenu(false); }}
                    className={`flex items-center gap-2 rounded border px-3 py-2 text-sm font-medium transition-colors ${typeFilter !== 'All' ? 'border-[#21408E] bg-[#F0F4FF] text-[#21408E]' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                  >
                    {typeFilter === 'All' ? 'Document Type' : typeFilter} <FiChevronDown />
                  </button>
                  {showTypeMenu && (
                    <div className="absolute left-0 top-full z-10 mt-1 w-40 rounded-md border border-slate-200 bg-white py-1 shadow-lg">
                      {['All', 'Credential', 'Policy', 'Medical'].map(type => (
                        <div 
                          key={type} 
                          onClick={() => { setTypeFilter(type); setShowTypeMenu(false); }}
                          className="cursor-pointer px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                        >
                          {type === 'All' ? 'All Types' : type}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Status Dropdown */}
                <div className="relative">
                  <button 
                    onClick={() => { setShowStatusMenu(!showStatusMenu); setShowTypeMenu(false); }}
                    className={`flex items-center gap-2 rounded border px-3 py-2 text-sm font-medium transition-colors ${statusFilter !== 'All' ? 'border-[#21408E] bg-[#F0F4FF] text-[#21408E]' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                  >
                    {statusFilter === 'All' ? 'Status' : statusFilter} <FiChevronDown />
                  </button>
                  {showStatusMenu && (
                    <div className="absolute left-0 top-full z-10 mt-1 w-32 rounded-md border border-slate-200 bg-white py-1 shadow-lg">
                      {['All', 'Verified', 'Pending', 'Expiry'].map(status => (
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

                {/* Bulk Actions */}
                <button className="flex items-center gap-2 rounded px-3 py-2 text-sm font-medium text-[#21408E] hover:bg-[#F0F4FF]">
                  <FiCalendar /> Set Expiry
                </button>
                <button className="flex items-center gap-2 rounded px-3 py-2 text-sm font-medium text-[#21408E] hover:bg-[#F0F4FF]">
                  <FiFileText /> Review & Take Action
                </button>
                
                {/* Clear All Button */}
                {(searchTerm || typeFilter !== 'All' || statusFilter !== 'All') && (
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
                  placeholder="Search Document...." 
                  className="w-full rounded border border-slate-200 py-2 pl-9 pr-4 text-sm outline-none transition-colors focus:border-[#21408E]"
                />
              </div>
            </div>
          </div>

          {/* Expiring Alert Banner */}
          {expiryCount > 0 && (
            <div className="mb-4 flex items-center justify-between rounded bg-[#FEF2F2] px-4 py-3 text-sm text-[#DC2626] border border-[#FECACA]">
              <div className="flex items-center gap-2 font-medium">
                <FiAlertTriangle />
                <span>{expiryCount} Documents Expiring within the next 30 days</span>
              </div>
              <button 
                onClick={() => { setStatusFilter('Expiry'); setSearchTerm(''); setTypeFilter('All'); }}
                className="rounded bg-[#21408E] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#1a3375]"
              >
                View Expiring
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
                    <th className="px-6 py-4 font-medium">Document Name</th>
                    <th className="px-6 py-4 font-medium">Type</th>
                    <th className="px-6 py-4 font-medium">Issued Date</th>
                    <th className="px-6 py-4 font-medium">Expiry Date</th>
                    <th className="px-6 py-4 font-medium">Uploaded By</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                    <th className="px-6 py-4 font-medium">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredDocs.length > 0 ? (
                    filteredDocs.map((doc, index) => (
                      <tr key={index} className="transition-colors hover:bg-slate-50">
                        <td className="px-6 py-4"><input type="checkbox" className="rounded border-slate-300" /></td>
                        <td className="px-6 py-4 font-medium text-slate-800">{doc.name}</td>
                        <td className="px-6 py-4">{doc.type}</td>
                        <td className="px-6 py-4">{doc.issuedDate}</td>
                        <td className="px-6 py-4">{doc.expiryDate}</td>
                        <td className="px-6 py-4">{doc.uploadedBy}</td>
                        <td className="px-6 py-4">{renderStatusBadge(doc.status)}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3 text-slate-400">
                            <button className="hover:text-[#21408E]"><FiEye size={16} /></button>
                            <button className="hover:text-[#21408E]"><FiEdit2 size={16} /></button>
                            <button className="hover:text-[#21408E]"><FiDownload size={16} /></button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8" className="px-6 py-10 text-center text-slate-500">
                        No documents found matching your search criteria.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer */}
            <div className="flex items-center justify-between border-t border-slate-200 bg-white px-6 py-4 text-sm text-slate-500">
              <div>
                {filteredDocs.length > 0 ? `1-${filteredDocs.length} of ${filteredDocs.length} Documents` : '0 Documents'}
              </div>
              <div className="flex items-center gap-2">
                <button className="flex h-8 w-8 items-center justify-center rounded border border-slate-200 hover:bg-slate-50"><FiChevronLeft size={16} /></button>
                <button className="flex h-8 w-8 items-center justify-center rounded border border-[#21408E] bg-[#F0F4FF] font-medium text-[#21408E]">1</button>
                <button className="flex h-8 w-8 items-center justify-center rounded hover:bg-slate-50">2</button>
                <button className="flex h-8 w-8 items-center justify-center rounded hover:bg-slate-50">3</button>
                <button className="flex h-8 w-8 items-center justify-center rounded hover:bg-slate-50">4</button>
                <button className="flex h-8 w-8 items-center justify-center rounded hover:bg-slate-50">5</button>
                <button className="flex h-8 w-8 items-center justify-center rounded border border-slate-200 hover:bg-slate-50"><FiChevronRight size={16} /></button>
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

export default DocumentManagement;