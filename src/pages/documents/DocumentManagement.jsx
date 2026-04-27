import React, { useState } from 'react';
import { FiPlus, FiEye, FiDownload, FiCheckCircle } from 'react-icons/fi';
import { DashboardLayout } from '../../layouts/DashboardLayout';

export default function DocumentManagement() {
  const [documents] = useState([
    { id: 1, name: 'License Document', type: 'Credential', status: 'Verified' },
    { id: 2, name: 'Health Policy', type: 'Policy', status: 'Pending' },
  ]);

  return (
    <DashboardLayout>
      <div className="flex-1 overflow-y-auto p-4 sm:p-8">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Document Management</h1>
            <p className="mt-1 text-sm text-slate-500">Manage medical certificates, reports, and compliance documents securely</p>
          </div>
          <button className="flex items-center gap-2 rounded-md bg-[#21408E] px-4 py-2 text-sm font-medium text-white hover:bg-[#1a3375]"><FiPlus /> Upload Document</button>
        </div>
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="border-b border-slate-200 bg-slate-50 text-slate-500">
              <tr>
                <th className="px-6 py-4 font-medium">Document Name</th>
                <th className="px-6 py-4 font-medium">Type</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {documents.map(doc => (
                <tr key={doc.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-800">{doc.name}</td>
                  <td className="px-6 py-4">{doc.type}</td>
                  <td className="px-6 py-4"><span className="inline-flex items-center gap-1.5 rounded-md bg-[#E6F4EA] px-2.5 py-1 text-xs font-medium text-[#1E8E3E]"><FiCheckCircle /> {doc.status}</span></td>
                  <td className="px-6 py-4 flex gap-3 text-slate-400">
                    <button className="hover:text-[#21408E]"><FiEye size={16} /></button>
                    <button className="hover:text-[#21408E]"><FiDownload size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}