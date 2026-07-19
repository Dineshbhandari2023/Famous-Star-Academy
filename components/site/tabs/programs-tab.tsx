'use client';

import { motion } from 'motion/react';
import { Calendar, Check, Clock, Info, Search, Sparkles, Users, X } from 'lucide-react';
import { Course, CourseCategory } from '@/lib/site-content';

interface ProgramsTabProps {
  courses: Course[];
  search: string;
  setSearch: (value: string) => void;
  filter: 'all' | CourseCategory;
  setFilter: (value: 'all' | CourseCategory) => void;
  onClear: () => void;
  onStartInquiryForCourse: (courseId: string) => void;
}

export function ProgramsTab({
  courses,
  search,
  setSearch,
  filter,
  setFilter,
  onClear,
  onStartInquiryForCourse
}: ProgramsTabProps) {
  return (
    <motion.div
      key="programs-tab"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      <div className="space-y-4">
        <div className="space-y-1">
          <span className="text-blue-900 font-mono text-xs uppercase tracking-wider font-bold">Comprehensive Offerings</span>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Professional Academy Programs</h2>
        </div>
        <p className="text-slate-500 text-sm max-w-2xl">
          Filter through our structured courses. Each module is paired with mock testing and personalized guidance.
        </p>

        <div className="flex flex-col md:flex-row justify-between gap-4 pt-4 bg-white p-4 rounded-sm shadow-sm border border-slate-200">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: 'All Courses' },
              { id: 'Language', label: 'Languages' },
              { id: 'Computer', label: 'IT & Computer' },
              { id: 'Academic', label: 'Academic Tuitions' }
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => setFilter(btn.id as 'all' | CourseCategory)}
                className={`px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-wider transition-all ${
                  filter === btn.id ? 'bg-blue-900 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search courses, syllabus details..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-sm pl-10 pr-10 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-blue-900"
            />
            {search && (
              <button onClick={onClear} className="absolute right-3 top-3 text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {courses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div key={course.id} className="bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-md border border-slate-200 flex flex-col justify-between group transition-all">
              <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-blue-900 text-white text-[10px] font-bold px-2.5 py-1 rounded-sm uppercase tracking-widest font-mono">
                  {course.category}
                </span>
                <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm text-slate-900 text-xs font-bold px-3 py-1 rounded-sm border border-slate-200/50 shadow-sm flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-blue-900" />
                  <span>{course.duration}</span>
                </div>
              </div>

              <div className="p-6 space-y-4 flex-grow">
                <h4 className="font-extrabold text-slate-900 text-base leading-snug group-hover:text-blue-900 transition-colors">
                  {course.name}
                </h4>

                <p className="text-xs text-slate-500 flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-blue-900" />
                  <span>
                    <strong>Led by:</strong> {course.instructor}
                  </span>
                </p>

                <div className="space-y-1.5">
                  <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest block">Syllabus Inclusions</span>
                  <div className="space-y-1">
                    {course.syllabus.slice(0, 3).map((item) => (
                      <div key={item} className="flex items-start gap-1.5 text-slate-600 text-xs">
                        <Check className="w-3.5 h-3.5 text-blue-900 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-sm border border-slate-100">
                  <span className="text-blue-900 font-black text-[10px] uppercase tracking-wide flex items-center gap-1 mb-1.5">
                    <Sparkles className="w-3 h-3 text-blue-700" />
                    <span>Why Famous Star Advantage</span>
                  </span>
                  <ul className="text-slate-600 text-xs space-y-1">
                    <li className="leading-normal font-medium">• {course.highlights[0]}</li>
                  </ul>
                </div>
              </div>

              <div className="bg-slate-50/50 p-6 pt-0 border-t border-slate-100 space-y-4">
                <div className="space-y-1 pt-4">
                  <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest block">Standard Daily Batches</span>
                  <div className="flex flex-wrap gap-1">
                    {course.timings.map((time) => (
                      <span key={time} className="bg-white border border-slate-200 text-slate-600 text-[10px] px-2 py-0.5 rounded-sm font-mono flex items-center gap-1">
                        <Clock className="w-2.5 h-2.5 text-slate-400" />
                        {time}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 pt-1">
                  <span className="text-[10px] text-slate-400 italic font-medium leading-none block max-w-[120px]">{course.feeInfo}</span>
                  <button
                    onClick={() => onStartInquiryForCourse(course.id)}
                    className="bg-blue-900 hover:bg-blue-955 text-white font-extrabold text-xs px-4 py-2.5 rounded-sm transition-all shadow-sm flex items-center gap-1"
                  >
                    <span>Book Seat / Inquire</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-sm p-12 text-center border border-slate-200 space-y-4">
          <Info className="w-12 h-12 text-slate-400 mx-auto" />
          <h4 className="font-extrabold text-lg text-slate-900">No courses match your search criteria</h4>
          <p className="text-slate-500 text-sm max-w-sm mx-auto">
            Try adjusting your filters or contact the counselor through the admissions tab.
          </p>
          <button onClick={onClear} className="bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs px-4 py-2 rounded-sm transition-colors">
            Clear Search Filters
          </button>
        </div>
      )}
    </motion.div>
  );
}
