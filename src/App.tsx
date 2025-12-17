import { useState } from "react";
import { Hero } from "./components/Hero";
import { ServicesSelector } from "./components/ServicesSelector";
import { Process } from "./components/Process";
import { Plans } from "./components/Plans";
import { FAQ } from "./components/FAQ";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";
import { FloatingNavbar } from "./components/FloatingNavbar";
import { Toaster } from "./components/ui/sonner";

export default function App() {
  const [viewMode, setViewMode] = useState<'individual' | 'institutional'>('individual');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-blue-100 selection:text-blue-900 flex justify-center p-0 md:p-4 lg:p-6 pb-24 md:pb-32 lg:pb-40 relative">
      {/* Enhanced Ambient Background - Minimal Version */}
      <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-slate-50" />
          <div className="absolute top-0 left-0 right-0 h-[600px] bg-gradient-to-b from-blue-100/20 to-transparent opacity-50" />
          <div className="absolute bottom-0 left-0 right-0 h-[600px] bg-gradient-to-t from-emerald-100/20 to-transparent opacity-50" />
      </div>

      <FloatingNavbar viewMode={viewMode} setViewMode={setViewMode} />
      {/* 
78:       <ScrollToTop /> 
79:       */}
      <Toaster />
      <main className="w-full max-w-[1600px] bg-white rounded-none sm:rounded-[2rem] md:rounded-[3rem] shadow-2xl overflow-hidden ring-1 ring-slate-900/5 relative isolate z-10">
        <Hero viewMode={viewMode} />
        <ServicesSelector viewMode={viewMode} />
        <Process viewMode={viewMode} />
        <Plans viewMode={viewMode} />
        <FAQ viewMode={viewMode} />
        <CTA viewMode={viewMode} />
        <Footer viewMode={viewMode} />
      </main>
    </div>
  );
}
