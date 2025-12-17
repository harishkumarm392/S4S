import image_32ec3123d0fc2363f1c4f6090385236ca566f2c9 from 'figma:asset/32ec3123d0fc2363f1c4f6090385236ca566f2c9.png';
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ArrowRight, Star, CheckCircle2, TrendingUp, Calendar, ArrowUpRight, School, Users, ChevronDown } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { BookingDialog } from "./BookingDialog";

interface HeroProps {
  viewMode: 'individual' | 'institutional';
}

export function Hero({ viewMode }: HeroProps) {
  const isInstitutional = viewMode === 'institutional';
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 500], [0, 150]);
  const cardsY = useTransform(scrollY, [0, 500], [0, -50]);

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 1, y: 0 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const floatingCardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        delay: custom * 0.2 + 0.5,
        duration: 0.8,
        type: "spring",
        stiffness: 100,
        damping: 20
      }
    }),
    hover: {
      y: -10,
      transition: { duration: 0.3 }
    }
  };

  return (
    <section className="relative w-full overflow-hidden bg-slate-50 isolate">
      {/* Background Gradients - Simplified */}
      <motion.div style={{ y: bgY }} className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none overflow-hidden bg-slate-50">
        {/* Softer, larger blobs */}
        <div className="absolute top-[-10%] right-[-5%] w-[800px] h-[800px] rounded-full bg-blue-100/40 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[800px] h-[800px] rounded-full bg-emerald-100/30 blur-[120px]" />
        
        {/* Subtle Grain */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
      </motion.div>

      <div className="container mx-auto px-6 md:px-8 lg:px-12 py-24 md:py-32 lg:py-40 md:pt-48 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            {/* LEFT COLUMN: Copy & Trust */}
            <motion.div 
              key={viewMode}
              className="max-w-2xl mx-auto lg:mx-0 space-y-6 md:space-y-8 text-center lg:text-left"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
                {/* Badge */}
                <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-blue-100 text-blue-700 text-xs md:text-sm font-semibold shadow-sm mx-auto lg:mx-0">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                    {isInstitutional ? "Partnering with Leading Institutions" : "Accepting New Students for Fall 2025"}
                </motion.div>

                {/* Headline */}
                <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.15] md:leading-[1.1] font-[Poppins]">
                    {isInstitutional ? (
                        <>
                            Empower Your Students with <br className="hidden lg:block"/>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-600">
                                Skills for Life, Not Just Exams
                            </span>
                        </>
                    ) : (
                        <>
                            Feeling lost, overwhelmed, or <br className="hidden lg:block"/>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-600">
                                unsure where to start?
                            </span>
                        </>
                    )}
                </motion.h1>

                {/* Subheadline */}
                <motion.p variants={itemVariants} className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0 font-[Poppins]">
                    {isInstitutional 
                        ? "Our Institution Plans are designed to support your students’ career clarity, mental well-being, life skills, and innovation mindset through structured, evidence-based programs delivered by experts."
                        : "You don’t have to figure it all out alone. STEM for Society, we bring together experts, mentors, and counsellors to Support you take charge of your journey — mindfully and confidently."
                    }
                </motion.p>
                
                {isInstitutional && (
                    <motion.p variants={itemVariants} className="text-sm font-medium text-slate-600 max-w-xl mx-auto lg:mx-0 font-[Poppins] border-l-4 border-blue-200 pl-4 py-1">
                        One partner. Multiple modules. Real, measurable impact on your campus.
                    </motion.p>
                )}



                {/* Trust/Social Proof */}
                <motion.div variants={itemVariants} className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 sm:gap-8 bg-white/40 backdrop-blur-sm p-5 rounded-2xl border border-white/60 shadow-sm w-fit">
                    <div className="flex items-center gap-3">
                         <div className="flex -space-x-3 sm:-space-x-4">
                            {isInstitutional ? (
                                // Show icons for schools/buildings
                                [1,2,3,4].map((i) => (
                                    <div key={i} className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-4 border-white shadow-sm bg-slate-50 flex items-center justify-center text-slate-400">
                                        <School className="w-5 h-5" />
                                    </div>
                                ))
                            ) : (
                                // Show student avatars
                                [1,2,3,4].map((i) => (
                                     <img 
                                        key={i}
                                        src={`https://i.pravatar.cc/100?img=${i + 20}`} 
                                        alt="Student" 
                                        className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-4 border-white shadow-sm"
                                     />
                                ))
                            )}
                        </div>
                        <div className="flex flex-col text-left">
                             <span className="font-bold text-slate-900 text-base sm:text-lg">{isInstitutional ? "50+" : "30,000+"}</span>
                             <span className="text-[10px] sm:text-xs text-slate-500 font-medium uppercase tracking-wide">{isInstitutional ? "Partner Schools" : "Active Students"}</span>
                        </div>
                    </div>
                    
                    <div className="hidden sm:block h-10 w-px bg-slate-200/60"></div>

                    <div className="flex items-center gap-3">
                         <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white border border-slate-100 shadow-sm text-yellow-500">
                             <Star className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
                         </div>
                        <div className="flex flex-col text-left">
                             <span className="font-bold text-slate-900 text-base sm:text-lg">4.9/5</span>
                             <span className="text-[10px] sm:text-xs text-slate-500 font-medium uppercase tracking-wide">Average Rating</span>
                        </div>
                    </div>
                </motion.div>
            </motion.div>

            {/* RIGHT COLUMN: The "Useful" Visual (Abstract UI) */}
            <motion.div style={{ y: cardsY }} className="relative h-[450px] sm:h-[550px] lg:h-[600px] w-full flex items-center justify-center lg:justify-end perspective-[2000px] group mt-8 lg:mt-0 px-[80px] py-[0px]">
                {/* Container for cards - Scaled for mobile */}
                <div key={viewMode} className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl shadow-blue-900/20 border border-slate-100">
                    <img 
                        src={isInstitutional ? "https://images.unsplash.com/photo-1758270704787-615782711641?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwc3R1ZGVudHMlMjBsZWN0dXJlJTIwaGFsbCUyMGdyb3VwfGVufDF8fHx8MTc2NTgwMjc1N3ww&ixlib=rb-4.1.0&q=80&w=1080" : "https://images.unsplash.com/photo-1565598494553-5685d762031c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwY2FyZWVyJTIwY291bnNlbGluZyUyMG9uZSUyMG9uJTIwb25lfGVufDF8fHx8MTc2NTgwMjc1N3ww&ixlib=rb-4.1.0&q=80&w=1080"} 
                        alt={isInstitutional ? "Institutional Growth" : "Individual Growth"}
                        className="w-full h-full object-cover transform transition-transform duration-700 hover:scale-105"
                    />
                </div>
            </motion.div>
        </div>
      </div>
      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400 pointer-events-none"
      >
        <span className="text-[10px] uppercase tracking-widest font-medium">Scroll</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </motion.div>
    </section>
  );
}
