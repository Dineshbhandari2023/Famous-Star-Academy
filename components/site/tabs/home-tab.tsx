"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Award,
  CheckCircle,
  Clock,
  Laptop,
  Search,
  Sparkles,
  Star,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";

import { ActiveTab, Course } from "@/lib/site-content";

interface HomeTabProps {
  onTabChange: (tab: ActiveTab) => void;
  onOpenChat: () => void;
  matcherBackground: string;
  setMatcherBackground: (value: string) => void;
  matcherGoal: string;
  setMatcherGoal: (value: string) => void;
  showMatcherResults: boolean;
  matchedCourses: Course[];
  onFindCourses: () => void;
  onCloseMatcher: () => void;
  onStartInquiryForCourse: (courseId: string) => void;
}

export function HomeTab({
  onTabChange,
  onOpenChat,
  matcherBackground,
  setMatcherBackground,
  matcherGoal,
  setMatcherGoal,
  showMatcherResults,
  matchedCourses,
  onFindCourses,
  onCloseMatcher,
  onStartInquiryForCourse,
}: HomeTabProps) {
  return (
    <motion.div
      key="home-tab"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="space-y-16"
    >
      <section className="relative bg-blue-900 text-white rounded-sm overflow-hidden shadow-sm border border-blue-950">
        <div className="px-6 py-12 md:p-16 lg:p-20 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-blue-800 border border-blue-700 text-blue-100 px-3 py-1.5 rounded-sm text-xs font-semibold tracking-wider uppercase">
              {/* <Sparkles className="w-3.5 h-3.5 text-blue-300" /> */}
              <span>Koshi Province&apos;s Premier Education Center</span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-none text-white">
              Unlock Your Pathway to{" "}
              <span className="text-blue-200">Global Success</span>
            </h2>

            <p className="text-blue-100 text-base md:text-lg max-w-xl leading-relaxed">
              Famous Star Academy offers coaching for EPS-TOPIK Korean, Japanese
              Language, IELTS/PTE, IT courses, and class 11/12 academic support.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => onTabChange("programs")}
                className="bg-white hover:bg-slate-50 text-blue-900 font-extrabold px-6 py-3.5 rounded-sm shadow-md transition-all flex items-center gap-2"
              >
                <span>Explore Program Catalog</span>
                <ArrowRight className="w-4 h-4 text-blue-900" />
              </button>
              <button
                onClick={onOpenChat}
                className="bg-blue-950 hover:bg-blue-900 border border-blue-900 text-white font-bold px-6 py-3.5 rounded-sm transition-all flex items-center gap-2"
              >
                <span>Chat with AI Advisor</span>
              </button>
            </div>

            <div className="pt-6 border-t border-blue-800 grid grid-cols-3 gap-4 text-xs md:text-sm text-blue-200">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-blue-300 shrink-0" />
                <span>95% Visa Success</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-blue-300 shrink-0" />
                <span>Computerized CBT Labs</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-blue-300 shrink-0" />
                <span>Pearson Certified Staff</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-[360px] aspect-[4/3] rounded-sm overflow-hidden shadow-md border-4 border-blue-950 bg-blue-950 group">
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop"
                alt="Famous Star Academy Computer Lab"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-950/20 to-transparent flex flex-col justify-end p-5">
                <div className="bg-white text-blue-950 text-[10px] uppercase font-black tracking-widest px-2.5 py-1 rounded-sm self-start mb-2">
                  Live from Itahari
                </div>
                <h4 className="text-white font-bold text-sm">
                  State-of-the-Art CBT Exam Center
                </h4>
                <p className="text-blue-200 text-xs">
                  Simulating real TOPIK, NAT-TEST and PTE patterns daily.
                </p>
              </div>
              <div className="absolute -top-3 -right-3 bg-white text-blue-950 rounded-sm p-4 shadow-lg border border-blue-950 flex flex-col items-center justify-center w-24 h-24">
                <Award className="w-6 h-6 text-blue-900 fill-blue-100" />
                <span className="text-[10px] font-black tracking-tight text-center leading-none mt-1">
                  BEST LANGUAGE
                  <br />
                  INSTITUTE
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white rounded-sm p-8 shadow-sm border border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-2 h-full bg-blue-900" />
        {[
          {
            value: "1,200+",
            label: "Korean Visa qualifiers",
            desc: "EPS Manufacturing and Agri",
          },
          {
            value: "850+",
            label: "Students in Japan",
            desc: "Tokyo and Fukuoka Colleges",
          },
          {
            value: "98%",
            label: "PTE/IELTS Pass rate",
            desc: "With Band 6.5+ or PTE 58+",
          },
          {
            value: "12+",
            label: "Expert Mentors",
            desc: "Foreign University Alumni",
          },
        ].map((stat) => (
          <div key={stat.label} className="space-y-1.5">
            <span className="text-3xl md:text-4xl font-extrabold text-blue-900 font-mono tracking-tight block">
              {stat.value}
            </span>
            <h5 className="font-bold text-slate-900 text-sm md:text-base">
              {stat.label}
            </h5>
            <p className="text-slate-500 text-xs">{stat.desc}</p>
          </div>
        ))}
      </section>

      <section className="bg-blue-900 text-white rounded-sm p-8 lg:p-12 shadow-sm border border-blue-950 relative overflow-hidden">
        <div className="max-w-3xl mx-auto space-y-8 text-center relative z-10">
          <div className="space-y-3">
            <span className="text-blue-200 font-mono text-xs uppercase tracking-widest font-bold">
              Unsure about your career path?
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Try Our 10-Second Course Matchmaker
            </h3>
            <p className="text-blue-100 text-sm max-w-xl mx-auto">
              Select your background and your future goal, and get a recommended
              program instantly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-white text-left max-w-2xl mx-auto bg-blue-950/40 p-6 rounded-sm border border-blue-950">
            <div className="space-y-2">
              <label className="text-xs font-bold text-blue-200 tracking-wide uppercase">
                1. Academic Background
              </label>
              <select
                value={matcherBackground}
                onChange={(e) => setMatcherBackground(e.target.value)}
                className="w-full bg-blue-950 border border-blue-800 text-white rounded-sm px-3.5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 font-semibold"
              >
                <option value="">-- Choose Background --</option>
                <option value="see">Completed SEE (Class 10)</option>
                <option value="twelve">Completed Plus Two (Class 12)</option>
                <option value="bachelors">
                  Bachelors Degree Holder / Running
                </option>
                <option value="other">Other / Self-employed</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-blue-200 tracking-wide uppercase">
                2. Your Future Goal
              </label>
              <select
                value={matcherGoal}
                onChange={(e) => setMatcherGoal(e.target.value)}
                className="w-full bg-blue-950 border border-blue-800 text-white rounded-sm px-3.5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 font-semibold"
              >
                <option value="">-- Choose Goal --</option>
                <option value="korea">Work in South Korea</option>
                <option value="japan">Study and Work in Japan</option>
                <option value="global">
                  Study Abroad in English speaking nations
                </option>
                <option value="web">Secure an IT/Web Coding Career</option>
                <option value="design">
                  Become a Freelance Graphic Designer
                </option>
                <option value="accounting">
                  Gain Employment in Local Finance/Stores
                </option>
                <option value="college_prep">
                  Prepare for Class 11 Science/Management
                </option>
              </select>
            </div>
          </div>

          <button
            onClick={onFindCourses}
            className="bg-white hover:bg-slate-50 active:scale-95 text-blue-900 font-bold px-8 py-3 rounded-sm shadow-sm transition-all inline-flex items-center gap-2 uppercase tracking-wider text-xs"
          >
            <Search className="w-4 h-4 text-blue-900" />
            <span>Find Matching Programs</span>
          </button>

          <AnimatePresence>
            {showMatcherResults && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-blue-950 border border-blue-900 rounded-sm p-6 text-left max-w-2xl mx-auto space-y-4"
              >
                <div className="flex justify-between items-center border-b border-blue-900 pb-3">
                  <h4 className="text-white font-bold flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-blue-300" />
                    <span>Recommended Program Match</span>
                  </h4>
                  <button
                    onClick={onCloseMatcher}
                    className="text-blue-300 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {matchedCourses.map((course) => (
                  <div
                    key={course.id}
                    className="bg-blue-900 p-4 rounded-sm space-y-3 border border-blue-850"
                  >
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <span className="bg-blue-950 text-blue-200 text-[10px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider font-mono">
                          {course.category} Category
                        </span>
                        <h5 className="font-extrabold text-white text-base mt-1.5">
                          {course.name}
                        </h5>
                      </div>
                      <span className="text-white text-xs font-semibold whitespace-nowrap bg-blue-950 px-2.5 py-1 rounded-sm border border-blue-850">
                        {course.duration}
                      </span>
                    </div>

                    <p className="text-blue-100 text-xs">
                      <strong>Primary Instructor:</strong> {course.instructor}
                    </p>

                    <div className="space-y-1">
                      <span className="text-blue-200 text-[10px] font-bold uppercase tracking-wider block">
                        Key Highlights
                      </span>
                      <ul className="text-blue-100 text-xs space-y-1 list-disc list-inside">
                        {course.highlights.slice(0, 2).map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t border-blue-850">
                      <span className="text-blue-200 text-xs flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-blue-300" />
                        <span>{course.timings[0]}</span>
                      </span>
                      <button
                        onClick={() => onStartInquiryForCourse(course.id)}
                        className="bg-white hover:bg-slate-50 text-blue-900 font-bold text-xs px-4 py-2 rounded-sm transition-colors flex items-center gap-1"
                      >
                        <span>Proceed to Enquire</span>
                        <ArrowRight className="w-3.5 h-3.5 text-blue-900" />
                      </button>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <section className="space-y-8">
        <div className="text-center space-y-3">
          <h3 className="text-3xl font-black text-slate-900 tracking-tight">
            Why Students Choose{" "}
            <span className="text-blue-900">Famous Star</span>
          </h3>
          <p className="text-slate-500 text-base max-w-2xl mx-auto">
            We combine modern facilities, certified personnel, and practical
            training for real outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-sm shadow-sm border border-slate-200 space-y-4">
            <div className="w-12 h-12 bg-blue-50 text-blue-900 rounded-sm flex items-center justify-center border border-blue-100">
              <Laptop className="w-6 h-6" />
            </div>
            <h4 className="font-extrabold text-lg text-slate-900">
              Computerized Simulation Labs
            </h4>
            <p className="text-slate-600 text-sm leading-relaxed">
              Practice on software formats that mirror real exam environments.
            </p>
          </div>

          <div className="bg-white p-6 rounded-sm shadow-sm border border-slate-200 space-y-4">
            <div className="w-12 h-12 bg-blue-50 text-blue-900 rounded-sm flex items-center justify-center border border-blue-100">
              <Users className="w-6 h-6" />
            </div>
            <h4 className="font-extrabold text-lg text-slate-900">
              Certified Mentorship
            </h4>
            <p className="text-slate-600 text-sm leading-relaxed">
              Learn from experienced instructors with international and industry
              backgrounds.
            </p>
          </div>

          <div className="bg-white p-6 rounded-sm shadow-sm border border-slate-200 space-y-4">
            <div className="w-12 h-12 bg-blue-50 text-blue-900 rounded-sm flex items-center justify-center border border-blue-100">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="font-extrabold text-lg text-slate-900">
              Document Counseling
            </h4>
            <p className="text-slate-600 text-sm leading-relaxed">
              Get guidance for admissions, visa documents, and counseling
              workflows.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 rounded-sm p-8 md:p-12 border border-slate-200 space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div className="space-y-2">
            <span className="text-blue-950 font-bold text-xs uppercase tracking-wider block">
              Koshi Province Alumni Speaks
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              Our Successful Achievers
            </h3>
          </div>
          <button
            onClick={() => onTabChange("admissions")}
            className="text-blue-900 hover:text-blue-950 font-bold text-sm flex items-center gap-1 group"
          >
            <span>Write Your Own Success Story</span>
            <ArrowRight className="w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: "Aayush Chemjong",
              course: "EPS Korean Language",
              quote:
                "The simulated computer tests made the real CBT feel easy.",
              achievement: "Cleared EPS TOPIK with 196/200 marks",
              photo: "https://picsum.photos/seed/aayush/100/100",
            },
            {
              name: "Deepika Shrestha",
              course: "Japanese Language Prep",
              quote: "Famous Star managed my file preparation for Japan.",
              achievement: "COE Approved - Studying in Osaka",
              photo: "https://picsum.photos/seed/deepika/100/100",
            },
            {
              name: "Sushant Adhikari",
              course: "IELTS Academic Prep",
              quote: "The speaking feedback helped me reach Band 7.5.",
              achievement: "IELTS Band Score 7.5 Overall",
              photo: "https://picsum.photos/seed/sushant/100/100",
            },
          ].map((test) => (
            <div
              key={test.name}
              className="bg-white p-6 rounded-sm shadow-sm border border-slate-200 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-blue-900 fill-blue-900"
                    />
                  ))}
                </div>
                <p className="text-slate-600 text-xs italic leading-relaxed">
                  &ldquo;{test.quote}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <img
                  src={test.photo}
                  alt={test.name}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-sm border border-slate-200 bg-slate-200"
                />
                <div>
                  <h6 className="font-bold text-slate-900 text-xs sm:text-sm">
                    {test.name}
                  </h6>
                  <span className="text-slate-400 text-[10px] block">
                    {test.course}
                  </span>
                  <span className="bg-blue-50 text-blue-900 text-[9px] font-black px-1.5 py-0.5 rounded-sm mt-1 inline-block uppercase">
                    {test.achievement}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-blue-900 rounded-sm p-8 text-center text-white relative overflow-hidden border border-blue-950 shadow-sm">
        <div className="max-w-2xl mx-auto space-y-6 relative z-10">
          <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            Your Global Ambitions are Within Reach
          </h3>
          <p className="text-blue-100 text-sm">
            Don&apos;t delay your plans. Enrol at Famous Star Academy Itahari
            today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => onTabChange("admissions")}
              className="bg-white hover:bg-slate-50 text-blue-900 font-extrabold px-6 py-3 rounded-sm transition-all shadow-sm text-sm"
            >
              Fill Online Admission Inquiry
            </button>
            <button
              onClick={() => {
                onOpenChat();
              }}
              className="bg-blue-950 hover:bg-blue-900 text-white font-bold px-6 py-3 rounded-sm border border-blue-900 transition-all text-sm"
            >
              Ask Batch Timings
            </button>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
