import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { Menu, X, Users, Building2 } from "lucide-react";
import { BookingDialog } from "./BookingDialog";

interface FloatingNavbarProps {
  viewMode: 'individual' | 'institutional';
  setViewMode: (mode: 'individual' | 'institutional') => void;
}

export function FloatingNavbar({ viewMode, setViewMode }: FloatingNavbarProps) {
  const [activeSection, setActiveSection] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Scroll Spy Logic
    const handleScroll = () => {
      const sections = ["services", "process", "plans", "faq"];
      const scrollPosition = window.scrollY + 300; // Offset to detect section earlier

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(sectionId);
            return;
          }
        }
      }
      
      // If at top or no section matches
      if (window.scrollY < 200) {
          setActiveSection("");
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check on mount
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isInstitutional = viewMode === 'institutional';

  const navLinks = isInstitutional ? [
    { name: "Modules", href: "#services" },
    { name: "Process", href: "#process" },
    { name: "Curriculum", href: "#plans" },
    { name: "FAQ", href: "#faq" },
  ] : [
    { name: "Services", href: "#services" },
    { name: "Process", href: "#process" },
    { name: "Plans", href: "#plans" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <>
      {/* 1. TOP TOGGLE - Independent Fixed Element */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="fixed top-6 left-1/2 -translate-x-1/2 z-[60]"
      >
          <div 
            className="flex bg-white/80 backdrop-blur-md p-1 gap-1 rounded-full border border-slate-200/60 shadow-lg relative isolate"
            role="tablist"
            aria-label="View Mode Selection"
          >
            <button 
                onClick={() => setViewMode('individual')} 
                role="tab"
                aria-selected={viewMode === 'individual'}
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 z-10 ${
                    viewMode === 'individual' ? 'text-white' : 'text-slate-500 hover:text-slate-900'
                }`}
            >
                {viewMode === 'individual' && (
                    <motion.div 
                        layoutId="activeViewMode"
                        className="absolute inset-0 bg-slate-900 rounded-full shadow-md -z-10"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                )}
                <Users className={`w-4 h-4 relative z-10`} aria-hidden="true" />
                <span className="relative z-10">Individual</span>
            </button>
            
            <button 
                onClick={() => setViewMode('institutional')} 
                role="tab"
                aria-selected={viewMode === 'institutional'}
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 z-10 ${
                    viewMode === 'institutional' ? 'text-white' : 'text-slate-500 hover:text-slate-900'
                }`}
            >
                {viewMode === 'institutional' && (
                    <motion.div 
                        layoutId="activeViewMode"
                        className="absolute inset-0 bg-slate-900 rounded-full shadow-md -z-10"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                )}
                <Building2 className={`w-4 h-4 relative z-10`} aria-hidden="true" />
                <span className="relative z-10">Institutional</span>
            </button>
          </div>
      </motion.div>

      {/* 2. BOTTOM DOCK - Navigation Status Indicator */}
      <motion.nav
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-auto max-w-[90%] md:max-w-2xl"
      >
        <div className="bg-white/80 backdrop-blur-2xl border border-white/50 shadow-2xl shadow-slate-900/20 rounded-full p-2 flex items-center gap-2">
            
            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-1">
                {navLinks.map((link) => {
                    const isActive = activeSection === link.href.substring(1);
                    return (
                        <a
                            key={link.name}
                            href={link.href}
                            className={`relative text-sm font-medium px-4 py-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                                isActive 
                                    ? 'text-blue-700 bg-blue-50 shadow-sm' 
                                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50/50'
                            }`}
                        >
                            {link.name}
                            {isActive && (
                                <motion.div
                                    layoutId="activeTab"
                                    className="absolute inset-0 rounded-full bg-blue-100/10 border border-blue-200 pointer-events-none"
                                    initial={false}
                                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                />
                            )}
                        </a>
                    );
                })}
            </div>

            {/* CTA & Mobile Controls */}
            <div className="flex items-center gap-2 pl-2 md:pl-0">
                <BookingDialog defaultService={viewMode === 'institutional' ? 'other' : 'career-consultation'} isInstitutional={viewMode === 'institutional'}>
                    <Button size="sm" className="rounded-full bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 h-10 shadow-lg shadow-blue-500/20">
                        {viewMode === 'institutional' ? 'Partner With Us' : 'Get Started'}
                    </Button>
                </BookingDialog>
                
                <button 
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="md:hidden p-2.5 text-slate-600 hover:bg-slate-100 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={mobileMenuOpen}
                >
                    {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
                </button>
            </div>
        </div>
      </motion.nav>

      {/* 3. MOBILE MENU - Sliding Up from Bottom */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed bottom-24 left-4 right-4 z-40 bg-white/95 backdrop-blur-xl rounded-3xl p-6 shadow-[0_-10px_40px_-10px_rgba(0,0,0,0.1)] border border-slate-100 md:hidden"
          >
            <div className="flex flex-col gap-2">
                {navLinks.map((link) => {
                     const isActive = activeSection === link.href.substring(1);
                     return (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`text-lg font-medium py-3 border-b border-slate-100 last:border-0 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                                isActive ? 'text-blue-600 font-bold bg-blue-50/50 rounded-xl border-none' : 'text-slate-900'
                            }`}
                        >
                            {link.name}
                        </a>
                     );
                })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
