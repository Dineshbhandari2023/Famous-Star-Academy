"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  MessageSquare,
  Send,
  // Sparkles,
  X,
  BotMessageSquare,
} from "lucide-react";
import { CHAT_PILLS, ChatMessage } from "@/lib/site-content";

interface ChatWidgetProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  messages: ChatMessage[];
  inputValue: string;
  onInputChange: (value: string) => void;
  onSend: (text?: string) => void;
  loading: boolean;
  bottomRef: React.RefObject<HTMLDivElement | null>;
}

export function ChatWidget({
  isOpen,
  onOpenChange,
  messages,
  inputValue,
  onInputChange,
  onSend,
  loading,
  bottomRef,
}: ChatWidgetProps) {
  return (
    <div id="floating-ai-advisor" className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-white text-slate-800 rounded-sm shadow-2xl border border-slate-200 w-[350px] sm:w-[400px] h-[480px] flex flex-col justify-between overflow-hidden"
          >
            <div className="bg-blue-900 text-white p-4 flex justify-between items-center border-b border-blue-950 relative">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-950 rounded-sm flex items-center justify-center text-white font-black relative border border-blue-900">
                  {/* <Sparkles className="w-4 h-4 text-white" /> */}
                  <BotMessageSquare className="w-4 h-4 text-white" />
                  <span className="absolute top-0 right-0 w-2 h-2 bg-emerald-500 rounded-full border border-white animate-ping" />
                </div>
                <div>
                  <h5 className="font-bold text-xs sm:text-sm">
                    StarCoach Advisor
                  </h5>
                  <span className="text-[10px] text-slate-300 block leading-none mt-0.5">
                    Famous Star AI Assistant
                  </span>
                </div>
              </div>
              <button
                onClick={() => onOpenChange(false)}
                className="text-slate-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-grow p-4 overflow-y-auto space-y-4 bg-slate-50/50">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`p-3 rounded-sm text-xs max-w-[85%] leading-relaxed shadow-sm ${
                      msg.role === "user"
                        ? "bg-blue-900 text-white"
                        : "bg-white border border-slate-200 text-slate-800"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white border border-slate-200 p-3 rounded-sm text-xs text-slate-400 flex items-center gap-2">
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" />
                    <span>StarCoach is thinking...</span>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            <div className="p-2 border-t border-slate-100 overflow-x-auto scrollbar-none flex gap-1 bg-white">
              {CHAT_PILLS.map((pill) => (
                <button
                  key={pill}
                  onClick={() => onSend(pill)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-600 text-[10px] px-2.5 py-1.5 rounded-sm whitespace-nowrap transition-colors"
                >
                  {pill}
                </button>
              ))}
            </div>

            <div className="p-3 bg-white border-t border-slate-100 flex items-center gap-2">
              <input
                type="text"
                placeholder="Ask about Korea, Japan, timings..."
                value={inputValue}
                onChange={(e) => onInputChange(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && onSend()}
                className="flex-grow bg-slate-50 border border-slate-200 rounded-sm px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-blue-900"
              />
              <button
                onClick={() => onSend()}
                disabled={loading || !inputValue.trim()}
                className="bg-blue-900 hover:bg-blue-955 disabled:bg-slate-200 text-white p-2 rounded-sm transition-all shadow shrink-0"
              >
                <Send className="w-4 h-4 text-white" />
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.button
            onClick={() => onOpenChange(true)}
            className="bg-blue-900 hover:bg-blue-955 hover:shadow-blue-900/20 active:scale-95 text-white p-4 rounded-sm shadow-2xl flex items-center justify-center relative border-2 border-blue-900"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <MessageSquare className="w-6 h-6 text-white" />
            <span className="absolute -top-1.5 -right-1.5 bg-blue-950 text-white font-black text-[10px] w-5.5 h-5.5 rounded-sm flex items-center justify-center animate-bounce border-2 border-white">
              AI
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
