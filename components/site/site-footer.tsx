'use client';

import { ChevronRight, ExternalLink, MapPin, Phone } from 'lucide-react';
import { ActiveTab, NAV_TABS } from '@/lib/site-content';

interface SiteFooterProps {
  onTabChange: (tab: ActiveTab) => void;
}

export function SiteFooter({ onTabChange }: SiteFooterProps) {
  return (
    <footer id="main-footer-layout" className="bg-blue-950 text-slate-300 mt-20 border-t border-blue-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-4 space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-white text-slate-950 rounded-sm flex items-center justify-center font-black border-2 border-blue-900">
              FS
            </div>
            <h4 className="text-white font-black tracking-wider text-base uppercase">Famous Star Academy</h4>
          </div>
          <p className="text-slate-300 text-xs leading-relaxed max-w-xs">
            Koshi Province&apos;s preparatory house for international language tests, student visa counseling, and professional technical training.
          </p>
          <div className="text-xs text-blue-200 font-bold">© 2026 Famous Star Academy Pvt. Ltd. All rights reserved.</div>
        </div>

        <div className="md:col-span-3 space-y-3 text-xs">
          <h5 className="text-white font-extrabold uppercase tracking-wider text-xs">Academic Quick Nav</h5>
          <ul className="space-y-2">
            {NAV_TABS.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => {
                    onTabChange(link.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors flex items-center gap-1 text-left"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-blue-200" />
                  <span>{link.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-5 space-y-4">
          <h5 className="text-white font-extrabold uppercase tracking-wider text-xs">Official School Coordinates</h5>
          <div className="space-y-3.5 text-xs text-slate-300">
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-blue-200 shrink-0 mt-0.5" />
              <span>Main Chowk (Opposite Malpot Road/Land Revenue Office), Itahari, Sunsari, Koshi Province, Nepal</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-blue-200 shrink-0" />
              <span>Admission helpline: +977-25-580123 / +977-9852054321</span>
            </p>

            <div className="pt-2">
              <a
                href="https://www.facebook.com/fsacademy2082/"
                target="_blank"
                rel="noreferrer"
                className="bg-blue-900 hover:bg-blue-955 text-white font-bold text-[11px] px-3.5 py-2 rounded-sm transition-colors inline-flex items-center gap-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5 text-white" />
                <span>Visit Facebook Page</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
