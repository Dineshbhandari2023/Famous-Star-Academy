'use client';

import { motion } from 'motion/react';
import { Faculty } from '@/lib/site-content';

interface FacultyTabProps {
  faculty: Faculty[];
}

export function FacultyTab({ faculty }: FacultyTabProps) {
  return (
    <motion.div
      key="faculty-tab"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      <div className="space-y-4">
        <div className="space-y-1">
          <span className="text-blue-900 font-mono text-xs uppercase tracking-wider font-bold">Academic Leaders</span>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Our Faculty Directory</h2>
        </div>
        <p className="text-slate-500 text-sm max-w-2xl">
          Famous Star Academy programs are led by experienced mentors, language experts, and software trainers.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {faculty.map((fac) => (
          <div key={fac.id} className="bg-white rounded-sm p-6 shadow-sm border border-slate-200 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <img
                  src={fac.avatar}
                  alt={fac.name}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-sm bg-blue-50 object-cover border-2 border-slate-100 shadow-sm"
                />
                <div>
                  <h4 className="font-black text-slate-900 text-base leading-none">{fac.name}</h4>
                  <span className="text-blue-900 font-bold text-xs block mt-1.5">{fac.role}</span>
                  <span className="text-slate-400 text-[10px] block mt-1 font-mono tracking-wide">{fac.experience}</span>
                </div>
              </div>

              <div className="space-y-1.5 pt-2 text-xs text-slate-600 border-t border-slate-100">
                <p>
                  <strong>Credentials:</strong> <span className="text-slate-800">{fac.credentials}</span>
                </p>
                <p>
                  <strong>Primary Specialty:</strong> <span className="text-slate-800">{fac.specialty}</span>
                </p>
              </div>

              <p className="text-slate-600 text-xs leading-relaxed">{fac.bio}</p>
            </div>

            <div className="bg-slate-50 p-4 rounded-sm border border-slate-100 relative">
              <span className="absolute -top-3.5 left-4 text-xs font-black bg-blue-900 text-white px-2 py-0.5 rounded-sm uppercase tracking-wider">
                Mentor Advice
              </span>
              <p className="text-slate-700 text-xs italic font-medium leading-normal pt-1">&ldquo;{fac.quote}&rdquo;</p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
