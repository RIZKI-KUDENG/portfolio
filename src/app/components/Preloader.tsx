"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PreloaderProps {
  onComplete?: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Check if already visited in this session
    const hasVisited = sessionStorage.getItem("rizki_portfolio_visited");
    if (hasVisited) {
      setIsDone(true);
      if (onComplete) onComplete();
      return;
    }

    document.body.style.overflow = "hidden";

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsDone(true);
            document.body.style.overflow = "";
            sessionStorage.setItem("rizki_portfolio_visited", "true");
            if (onComplete) onComplete();
          }, 200);
          return 100;
        }
        // Increment smoothly and quickly
        const increment = Math.floor(Math.random() * 9) + 5;
        return Math.min(prev + increment, 100);
      });
    }, 35);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = "";
    };
  }, [onComplete]);

  // Determine status message based on progress
  const getStatusText = (val: number) => {
    if (val < 25) return "INITIALIZING CORE SYSTEM...";
    if (val < 60) return "MOUNTING ARCHITECTURE & SERVICES...";
    if (val < 90) return "VERIFYING INTERFACES & METRICS...";
    return "READY // ALL SYSTEMS NOMINAL";
  };

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          id="global-preloader"
          key="preloader"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#f4f0ea] border-b-4 border-black px-4"
        >
          {/* Brutalist Loader Card */}
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-md bg-white border-3 border-black p-6 sm:p-8 rounded-2xl shadow-[8px_8px_0px_0px_#000]"
          >
            {/* Top Badge */}
            <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-black/10">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-yellow-300 border-2 border-black font-mono font-black text-[11px] uppercase shadow-[2px_2px_0px_0px_#000]">
                <span className="w-2 h-2 rounded-full bg-black animate-pulse" />
                <span>SYSTEM BOOT</span>
              </div>
              <span className="font-mono text-xs font-bold text-neutral-500">
                RIZKI KUDENG // PORTFOLIO
              </span>
            </div>

            {/* Percentage Display */}
            <div className="flex items-baseline justify-between mb-3 font-mono font-black text-black">
              <span className="text-sm uppercase tracking-widest text-neutral-700">
                LOADING
              </span>
              <span className="text-4xl sm:text-5xl tabular-nums">
                {progress}%
              </span>
            </div>

            {/* Brutalist Progress Bar Track */}
            <div className="w-full h-6 rounded-lg border-2 border-black bg-[#f4f0ea] p-0.5 overflow-hidden shadow-[3px_3px_0px_0px_#000] mb-4">
              <div
                className="h-full bg-lime-400 border-r-2 border-black rounded transition-all duration-75 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Dynamic Status Log */}
            <div className="flex items-center justify-between text-[11px] font-mono font-bold text-neutral-700">
              <span className="truncate">{getStatusText(progress)}</span>
              <span className="shrink-0 text-black font-black">[{progress}/100]</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
