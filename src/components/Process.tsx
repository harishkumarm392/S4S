import { motion } from "motion/react";
import { UserPlus, ClipboardList, Lightbulb, TrendingUp, MessageSquare, FileText, Users, BarChart3 } from "lucide-react";

interface ProcessProps {
  viewMode: 'individual' | 'institutional';
}

export function Process({ viewMode }: ProcessProps) {
  const isInstitutional = viewMode === 'institutional';

  const individualSteps = [
    {
      icon: MessageSquare,
      title: "Discovery",
      description: "Book a free 15-min consultation to discuss your current challenges and future goals."
    },
    {
      icon: UserPlus,
      title: "Match",
      description: "We pair you with a mentor or psychologist who specializes in your specific needs."
    },
    {
      icon: ClipboardList,
      title: "Roadmap",
      description: "Receive a personalized action plan tailored to your career or wellness objectives."
    },
    {
      icon: TrendingUp,
      title: "Growth",
      description: "Engage in regular sessions, track your progress, and achieve your milestones."
    }
  ];

  const institutionalSteps = [
    {
      icon: Lightbulb,
      title: "Consult",
      description: "We assess your institution's specific needs, student demographics, and outcome goals."
    },
    {
      icon: FileText,
      title: "Design",
      description: "Our experts curate a bespoke curriculum combining relevant modules (e.g., Career + Wellness)."
    },
    {
      icon: Users,
      title: "Deploy",
      description: "Seamless onboarding for faculty and launch of student workshops and digital resources."
    },
    {
      icon: BarChart3,
      title: "Impact",
      description: "Regular engagement reports and outcome metrics to measure the program's success."
    }
  ];

  const steps = isInstitutional ? institutionalSteps : individualSteps;

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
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

  return (
    <section className="py-20 md:py-28 lg:py-32 bg-slate-50 relative overflow-hidden" id="process">
      <div className="container mx-auto px-6 md:px-8 lg:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 font-[Poppins]">
            {isInstitutional ? "How We Partner" : "Your Journey to Success"}
          </h2>
          <p className="text-lg text-slate-600 font-[Poppins]">
            {isInstitutional 
                ? "A structured, four-step approach to transforming your campus ecosystem."
                : "Simple steps to start your transformation today."
            }
          </p>
        </div>

        <motion.div 
          key={viewMode}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative grid gap-12 md:gap-8 md:grid-cols-4"
        >
          {/* Connector Line (Desktop) - Minimal */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-slate-100 -z-10" />

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div 
                key={index} 
                variants={itemVariants}
                className="relative flex flex-col items-center text-center group"
              >
                <div className="w-24 h-24 rounded-3xl bg-white border border-slate-100 shadow-sm flex items-center justify-center mb-8 relative z-10 group-hover:-translate-y-2 transition-all duration-300 group-hover:shadow-xl group-hover:shadow-slate-200/50">
                    <div className={`absolute inset-0 bg-blue-50/50 rounded-3xl transform rotate-6 group-hover:rotate-12 transition-transform duration-300 -z-10`} />
                    <Icon className="w-10 h-10 text-blue-600" />
                    
                    {/* Step Number Badge */}
                    <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm border-4 border-white">
                        {index + 1}
                    </div>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm md:text-base max-w-[250px]">
                    {step.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
