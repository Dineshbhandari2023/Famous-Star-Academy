'use client';

import type React from 'react';
import { motion } from 'motion/react';
import { Building, CheckSquare, Clock, GraduationCap, Mail, MapPin, Phone, Send } from 'lucide-react';
import { AdmissionsFormData, Course } from '@/lib/site-content';

interface AdmissionsTabProps {
  courses: Course[];
  formData: AdmissionsFormData;
  setFormData: React.Dispatch<React.SetStateAction<AdmissionsFormData>>;
  isSubmitting: boolean;
  successMessage: string;
  onSubmit: (e: React.FormEvent) => void;
  onClearSuccess: () => void;
}

export function AdmissionsTab({
  courses,
  formData,
  setFormData,
  isSubmitting,
  successMessage,
  onSubmit,
  onClearSuccess
}: AdmissionsTabProps) {
  return (
    <motion.div
      key="admissions-tab"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-10"
    >
      <div className="lg:col-span-7 bg-white rounded-sm p-8 shadow-sm border border-slate-200 space-y-6">
        <div className="space-y-1.5">
          <h3 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-blue-900" />
            <span>Admissions Inquiry Form</span>
          </h3>
          <p className="text-slate-500 text-xs">
            Submit your academic background and desired training program. Our counselors will call you with batch choices and fee details.
          </p>
        </div>

        {successMessage ? (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-sm text-xs sm:text-sm font-semibold space-y-3">
            <div className="flex items-center gap-2">
              <CheckSquare className="w-5 h-5 text-emerald-600" />
              <span>{successMessage}</span>
            </div>
            <button onClick={onClearSuccess} className="bg-blue-900 hover:bg-blue-950 text-white font-bold text-[10px] px-3.5 py-1.5 rounded-sm transition-colors block">
              Fill Another Inquiry
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Full Name <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Roshan Karki"
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-sm px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-blue-900"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Mobile Number <span className="text-red-500">*</span></label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 98420XXXXX"
                  value={formData.phone}
                  onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-sm px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-blue-900"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Email Address (Optional)</label>
                <input
                  type="email"
                  placeholder="e.g. student@gmail.com"
                  value={formData.email}
                  onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-sm px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-blue-900"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Current Academic Level</label>
                <select
                  value={formData.education}
                  onChange={(e) => setFormData((prev) => ({ ...prev, education: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-sm px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-blue-900 font-medium"
                >
                  <option value="">-- Select Qualification --</option>
                  <option value="SEE (Under-running)">SEE (Under-running)</option>
                  <option value="SEE (Completed)">SEE (Completed)</option>
                  <option value="Plus Two (Completed)">Plus Two (Completed)</option>
                  <option value="Bachelors (Completed)">Bachelors (Completed)</option>
                  <option value="Masters / Higher">Masters / Higher</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Course of Interest <span className="text-red-500">*</span></label>
                <select
                  required
                  value={formData.course}
                  onChange={(e) => {
                    const selectedCourse = courses.find((course) => course.id === e.target.value);
                    setFormData((prev) => ({ ...prev, course: e.target.value, timing: selectedCourse?.timings[0] || '' }));
                  }}
                  className="w-full bg-slate-50 border border-slate-200 rounded-sm px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-blue-900 font-semibold text-slate-800"
                >
                  <option value="">-- Choose Course --</option>
                  {courses.map((course) => (
                    <option key={course.id} value={course.id}>
                      {course.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Preferred Batch Timing</label>
                <select
                  value={formData.timing}
                  onChange={(e) => setFormData((prev) => ({ ...prev, timing: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-sm px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-blue-900 font-medium text-slate-800"
                >
                  <option value="">-- Select Timings --</option>
                  {formData.course ? (
                    courses.find((course) => course.id === formData.course)?.timings.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))
                  ) : (
                    <>
                      <option value="Morning">Morning (06:00 AM - 10:00 AM)</option>
                      <option value="Day">Day (11:00 AM - 03:00 PM)</option>
                      <option value="Evening">Evening (04:00 PM - 07:30 PM)</option>
                    </>
                  )}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Comments / Specific Demands</label>
              <textarea
                rows={4}
                placeholder="State your visa timeline, preferred sectors, or specific computer skills you wish to learn..."
                value={formData.notes}
                onChange={(e) => setFormData((prev) => ({ ...prev, notes: e.target.value }))}
                className="w-full bg-slate-50 border border-slate-200 rounded-sm p-3 text-xs focus:outline-none focus:ring-2 focus:ring-blue-900"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-900 hover:bg-blue-955 disabled:bg-slate-400 text-white font-extrabold text-xs sm:text-sm py-3.5 rounded-sm shadow-sm transition-all flex items-center justify-center gap-2 uppercase tracking-wider"
            >
              {isSubmitting ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Submitting to Admissions...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 text-white" />
                  <span>Submit Online Inquiry</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>

      <div className="lg:col-span-5 space-y-6">
        <div className="bg-blue-950 text-white rounded-sm p-6 shadow-sm border border-blue-950 space-y-4">
          <h4 className="font-extrabold text-lg flex items-center gap-2 text-white">
            <Building className="w-5 h-5 text-blue-200" />
            <span>Admissions Office</span>
          </h4>
          <p className="text-blue-100 text-xs leading-relaxed">
            Visit the campus directly in Itahari for physical counseling, textbooks, and computer-based trial tests.
          </p>
          <div className="space-y-3.5 pt-2 text-xs">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-blue-200 shrink-0 mt-0.5" />
              <div>
                <strong>Address:</strong>
                <p className="text-blue-100">Main Chowk, Itahari, Sunsari, Nepal</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 text-blue-200 shrink-0 mt-0.5" />
              <div>
                <strong>Helpline:</strong>
                <p className="text-blue-100">+977-25-580123 / +977-9852054321</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 text-blue-200 shrink-0 mt-0.5" />
              <div>
                <strong>General Queries:</strong>
                <p className="text-blue-100">admissions@famousstar.edu.np</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-blue-200 shrink-0 mt-0.5" />
              <div>
                <strong>Working Hours:</strong>
                <p className="text-blue-100">Sun - Fri: 06:00 AM - 07:30 PM</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-sm p-6 shadow-sm border border-slate-200 space-y-4">
          <h4 className="font-extrabold text-slate-900 text-sm md:text-base">Admissions Procedure</h4>
          <div className="space-y-3.5">
            {[
              { step: '01', title: 'Submit Inquiry', desc: 'Fill the form with accurate mobile details.' },
              { step: '02', title: 'Counselor Call', desc: 'Our team contacts you with batch and fee details.' },
              { step: '03', title: 'Free Trial Class', desc: 'Join a running batch for a trial session.' },
              { step: '04', title: 'Seat Booking', desc: 'Pay the initial deposit and enter the roster.' }
            ].map((st) => (
              <div key={st.step} className="flex gap-3">
                <span className="w-7 h-7 bg-blue-50 text-blue-900 rounded-sm flex items-center justify-center font-bold text-xs shrink-0 font-mono">
                  {st.step}
                </span>
                <div>
                  <h5 className="font-bold text-slate-950 text-xs sm:text-sm">{st.title}</h5>
                  <p className="text-slate-500 text-xs mt-0.5">{st.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
