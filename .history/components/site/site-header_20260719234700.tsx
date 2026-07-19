"use client";

import { GraduationCap, MapPin, Phone } from "lucide-react";
import { ActiveTab, MOBILE_TABS, NAV_TABS } from "@/lib/site-content";

interface SiteHeaderProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
}

export function SiteHeader({ activeTab, onTabChange }: SiteHeaderProps) {
  return (
    <header
      id="main-navigation-header"
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200"
    >
      {/* <div className="bg-blue-900 text-white py-2.5 px-4 text-xs font-semibold tracking-wide flex flex-col md:flex-row justify-between items-center gap-2 border-b border-blue-950">
        <div className="flex items-center gap-1.5 animate-pulse">
          <span className="inline-flex h-4 w-4 items-center justify-center text-blue-300">✦</span>
          <span>Admissions open for EPS-Korean and Japanese batches.</span>
        </div>
        <div className="flex items-center gap-5 text-blue-100">
          <a
            href="tel:+97725580123"
            className="hover:text-white flex items-center gap-1 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-blue-300" />
            <span>+977-25-580123</span>
          </a>
          <span className="hidden sm:inline flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-blue-300" />
            <span>Main Chowk, Itahari</span>
          </span>
        </div>
      </div> */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <button
          className="flex items-center gap-3 cursor-pointer text-left"
          onClick={() => onTabChange("home")}
        >
          <div className="w-10 h-10 bg-blue-900 rounded-sm flex items-center justify-center text-white font-black text-xl shadow-sm transition-transform active:scale-95">
            {/* <span>FS</span> */}
            <img
              src="public/images/logo.png"
              alt="Famous Star Academy Computer Lab logo"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div>
            <h1 className="text-lg font-black text-slate-900 tracking-tight leading-none">
              FAMOUS STAR ACADEMY
            </h1>
            <span className="text-[10px] text-slate-500 uppercase tracking-[0.18em] block mt-1.5 font-semibold">
              Pvt. Ltd. • Itahari, Sunsari
            </span>
          </div>
        </button>

        <nav id="desktop-navbar" className="hidden lg:flex items-center gap-1">
          {NAV_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`px-4 py-2 text-sm font-semibold tracking-wide transition-all rounded-sm ${
                activeTab === tab.id
                  ? "bg-blue-900 text-white shadow-sm"
                  : "text-slate-600 hover:text-blue-900 hover:bg-slate-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <button
          onClick={() => onTabChange("admissions")}
          className="bg-blue-900 hover:bg-blue-800 active:scale-95 text-white font-bold text-xs sm:text-sm px-5 py-2 rounded-sm shadow-sm transition-all flex items-center gap-2"
        >
          <GraduationCap className="w-4 h-4 text-blue-100" />
          <span>Admissions</span>
        </button>
      </div>

      <div
        id="mobile-navigation"
        className="lg:hidden bg-blue-950 border-t border-blue-900 overflow-x-auto scrollbar-none py-2 px-4 flex gap-1 justify-between"
      >
        {MOBILE_TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`px-3 py-1.5 rounded-sm text-xs font-semibold whitespace-nowrap transition-colors ${
              activeTab === tab.id
                ? "bg-white text-blue-950"
                : "text-blue-200 hover:bg-blue-900/60"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </header>
  );
}
