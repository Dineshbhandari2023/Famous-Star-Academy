'use client';

import { motion } from 'motion/react';
import { FileText, Plus, Search, Trash2, X } from 'lucide-react';
import { Inquiry, InquiryStatus, INQUIRY_STATUS_OPTIONS, getCourseById } from '@/lib/site-content';

interface AdminTabProps {
  inquiries: Inquiry[];
  filteredInquiries: Inquiry[];
  search: string;
  setSearch: (value: string) => void;
  statusFilter: 'all' | InquiryStatus;
  setStatusFilter: (value: 'all' | InquiryStatus) => void;
  selectedInquiry: Inquiry | null;
  setSelectedInquiry: (value: Inquiry | null) => void;
  newCounselorNote: string;
  setNewCounselorNote: (value: string) => void;
  onUpdateStatus: (id: string, status: InquiryStatus) => void;
  onAddCounselorNote: (id: string) => void;
  onDeleteInquiry: (id: string) => void;
  onResetInquiries: () => void;
  onSimulateInquiry: () => void;
}

export function AdminTab({
  inquiries,
  filteredInquiries,
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  selectedInquiry,
  setSelectedInquiry,
  newCounselorNote,
  setNewCounselorNote,
  onUpdateStatus,
  onAddCounselorNote,
  onDeleteInquiry,
  onResetInquiries,
  onSimulateInquiry
}: AdminTabProps) {
  return (
    <motion.div
      key="admin-tab"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-900 border border-blue-100 px-3 py-1 rounded-sm text-[10px] font-black uppercase tracking-wider">
            <span>Staff Portal Demo Mode</span>
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Admissions Inquiry Inbox</h2>
          <p className="text-slate-500 text-xs">
            View submitted requests, filter by course or status, and maintain counseling logs.
          </p>
        </div>

        <div className="flex gap-2">
          <button onClick={onResetInquiries} className="bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 font-bold text-xs px-4 py-2.5 rounded-sm shadow-sm transition-all">
            Reset to Default Data
          </button>
          <button onClick={onSimulateInquiry} className="bg-blue-900 hover:bg-blue-955 text-white font-extrabold text-xs px-4 py-2.5 rounded-sm shadow-sm transition-all flex items-center gap-1.5">
            <Plus className="w-4 h-4 text-white" />
            <span>Simulate Lead</span>
          </button>
        </div>
      </div>

      <div className="bg-white p-4 rounded-sm shadow-sm border border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="relative">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by student name or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-sm pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-blue-900"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-bold uppercase tracking-wider shrink-0">Status:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | InquiryStatus)}
            className="w-full bg-slate-50 border border-slate-200 rounded-sm px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-blue-900 font-medium"
          >
            <option value="all">All Submissions</option>
            {INQUIRY_STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div className="bg-slate-50 rounded-sm px-4 py-2.5 flex items-center justify-between text-xs border border-slate-100">
          <span className="text-slate-500 font-bold">Inquiries Shown:</span>
          <span className="bg-blue-900 text-white font-black px-2.5 py-0.5 rounded-sm font-mono">
            {filteredInquiries.length} of {inquiries.length}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 bg-white rounded-sm shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-blue-950 text-slate-200 uppercase font-mono tracking-wider border-b border-blue-900">
                  <th className="p-4">Student Details</th>
                  <th className="p-4">Desired Program</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredInquiries.length > 0 ? (
                  filteredInquiries.map((inq) => (
                    <tr
                      key={inq.id}
                      onClick={() => setSelectedInquiry(inq)}
                      className={`hover:bg-slate-50 transition-colors cursor-pointer ${selectedInquiry?.id === inq.id ? 'bg-blue-50/40 font-medium' : ''}`}
                    >
                      <td className="p-4">
                        <div className="font-extrabold text-slate-900 text-sm">{inq.name}</div>
                        <div className="text-slate-500 mt-0.5 font-mono">{inq.phone}</div>
                        <div className="text-slate-400 text-[10px] mt-0.5">{inq.email}</div>
                      </td>
                      <td className="p-4">
                        <span className="font-bold text-slate-800">{getCourseById(inq.course)?.name || inq.course}</span>
                        <div className="text-slate-500 text-[10px] mt-0.5 font-mono">{inq.timing}</div>
                      </td>
                      <td className="p-4 font-mono text-slate-400 whitespace-nowrap">{inq.date}</td>
                      <td className="p-4">
                        <span
                          className={`inline-block text-[9px] font-black uppercase tracking-wider px-2 py-1 rounded-sm ${
                            inq.status === 'Pending'
                              ? 'bg-amber-100 text-amber-800 border border-amber-200'
                              : inq.status === 'Followed-up'
                                ? 'bg-blue-100 text-blue-800 border border-blue-200'
                                : inq.status === 'Enrolled'
                                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                                  : 'bg-slate-100 text-slate-800 border border-slate-200'
                          }`}
                        >
                          {inq.status}
                        </span>
                      </td>
                      <td className="p-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex justify-end gap-1.5">
                          <button onClick={() => setSelectedInquiry(inq)} className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-sm transition-colors" title="View Details">
                            <FileText className="w-3.5 h-3.5" />
                          </button>
                          <button onClick={() => onDeleteInquiry(inq.id)} className="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-sm transition-colors" title="Delete Record">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-slate-400">
                      No inquiry submissions registered currently.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-5">
          {selectedInquiry ? (
            <div className="bg-white rounded-sm p-6 shadow-sm border border-slate-200 space-y-6 sticky top-28">
              <div className="flex justify-between items-start border-b border-slate-100 pb-3">
                <div>
                  <h4 className="font-extrabold text-slate-900 text-lg leading-tight">{selectedInquiry.name}</h4>
                  <span className="text-slate-400 text-xs font-mono block mt-0.5">Submitted: {selectedInquiry.date}</span>
                </div>
                <button onClick={() => setSelectedInquiry(null)} className="text-slate-400 hover:text-slate-600">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3.5 text-xs text-slate-600">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <strong>Phone Number:</strong>
                    <p className="text-slate-900 font-mono text-sm mt-0.5">{selectedInquiry.phone}</p>
                  </div>
                  <div>
                    <strong>Email Address:</strong>
                    <p className="text-slate-900 font-mono text-sm mt-0.5">{selectedInquiry.email}</p>
                  </div>
                </div>

                <div>
                  <strong>Education Level:</strong>
                  <p className="text-slate-900 font-medium mt-0.5">{selectedInquiry.education || 'N/A'}</p>
                </div>

                <div>
                  <strong>Program Selection:</strong>
                  <p className="text-slate-900 font-extrabold text-sm mt-0.5">{getCourseById(selectedInquiry.course)?.name || selectedInquiry.course}</p>
                  <span className="text-slate-400 text-[10px] font-mono block mt-0.5">Batch Timing: {selectedInquiry.timing}</span>
                </div>

                <div className="bg-slate-50 p-3 rounded-sm border border-slate-100">
                  <strong>Student Comments:</strong>
                  <p className="text-slate-700 text-xs leading-relaxed mt-1">&ldquo;{selectedInquiry.notes || 'No extra comments.'}&rdquo;</p>
                </div>
              </div>

              <div className="space-y-3 border-t border-slate-100 pt-4">
                <span className="text-slate-900 font-bold text-xs block">Counselor&apos;s Interaction Logs</span>

                {selectedInquiry.counselorNotes ? (
                  <pre className="bg-slate-50 border border-slate-200 p-3.5 rounded-sm text-slate-700 text-[11px] font-mono whitespace-pre-wrap max-h-32 overflow-y-auto leading-normal">
                    {selectedInquiry.counselorNotes}
                  </pre>
                ) : (
                  <p className="text-slate-400 text-xs italic">No counselor interactions logged yet.</p>
                )}

                <div className="space-y-2">
                  <textarea
                    rows={2}
                    placeholder="Add phone callback details or payment note..."
                    value={newCounselorNote}
                    onChange={(e) => setNewCounselorNote(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-sm p-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-blue-900"
                  />
                  <button
                    onClick={() => onAddCounselorNote(selectedInquiry.id)}
                    className="bg-blue-900 hover:bg-blue-955 text-white font-bold text-[10px] px-3.5 py-1.5 rounded-sm transition-colors block"
                  >
                    Save Log Entry
                  </button>
                </div>
              </div>

              <div className="space-y-2 pt-4 border-t border-slate-100">
                <span className="text-slate-900 font-bold text-xs block">Update Enrollment Status</span>
                <div className="flex flex-wrap gap-1.5">
                  {INQUIRY_STATUS_OPTIONS.map((status) => (
                    <button
                      key={status}
                      onClick={() => onUpdateStatus(selectedInquiry.id, status)}
                      className={`px-3 py-1.5 rounded-sm text-[10px] font-black uppercase tracking-wide border transition-all ${
                        selectedInquiry.status === status ? 'bg-blue-900 text-white border-blue-900 shadow-sm' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-sm p-12 text-center border border-slate-200 space-y-4 text-slate-400">
              <FileText className="w-12 h-12 text-slate-300 mx-auto" />
              <h4 className="font-extrabold text-sm text-slate-900">Select a record from table</h4>
              <p className="text-slate-500 text-xs max-w-xs mx-auto">
                Click on any student row to inspect detailed comments and register counselor notes.
              </p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
