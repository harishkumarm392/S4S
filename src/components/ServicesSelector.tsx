import { ArrowRight, Compass, Heart, School, Presentation, Users, Brain, Smartphone, Activity, CheckCircle2, Lightbulb, Download } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { motion } from "motion/react";
import { BookingDialog } from "./BookingDialog";

interface ServicesSelectorProps {
  viewMode: 'individual' | 'institutional';
}

export function ServicesSelector({ viewMode }: ServicesSelectorProps) {
  const isInstitutional = viewMode === 'institutional';

  const individualServices = [
    {
        id: "career",
        title: "Career Counselling & Guidance",
        subtitle: "Find Your Direction. Choose with Clarity.",
        description: "Your career should be an extension of your strengths, interests, and aspirations — not just a random choice. In our one-on-one career counselling sessions, you’ll discover your natural talents, explore compatible career paths, and create an action plan that aligns with your goals.",
        image: "https://images.unsplash.com/photo-1696453424699-f6ebbe24c28a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBjYXJlZXIlMjBjb3Vuc2VsaW5nJTIwc2Vzc2lvbiUyMHByb2Zlc3Npb25hbCUyMGRlc2t8ZW58MXx8fHwxNzY1Nzk3MjUzfDA&ixlib=rb-4.1.0&q=80&w=1080",
        icon: Compass,
        color: "blue",
        badge: "Career Path",
        outcome: "Personalized career roadmap, skill gap identification, and goal-based strategy.",
        features: [
            "Career choice & Industry jobs",
            "Shortlisting Abroad Masters/PhD",
            "PG/PhD abroad application guidance",
            "Post Doc Application",
            "CV/Resume prep",
            "Research Proposal editing",
            "LOR/SOP editing & preparation"
        ],
        pricing: "Rs 2000 - Rs 30,000 / person",
        cta: "View Plans",
        ctaLink: "#plans",
        dialogType: "career-consultation"
    },
    {
        id: "wellness",
        title: "Mental Well-being",
        subtitle: "A Safe Space to Talk, Heal, and Grow.",
        description: "Your mental well-being matters as much as your success. Our counselling sessions create a safe, confidential space to talk about stress, anxiety, burnout, or any emotional challenges you face. We combine psychological insight with practical techniques.",
        image: "https://images.unsplash.com/photo-1698373890183-ae3943362fda?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW50YWwlMjBoZWFsdGglMjB0aGVyYXB5JTIwc2Vzc2lvbiUyMGNvbWZvcnRhYmxlJTIwcm9vbSUyMHBlYWNlZnVsfGVufDF8fHx8MTc2NTc5NzI1M3ww&ixlib=rb-4.1.0&q=80&w=1080",
        icon: Heart,
        color: "emerald",
        badge: "Inner Balance",
        outcome: "Better emotional regulation, clarity of thought, and improved daily functioning.",
        features: [
            "Mindfulness techniques",
            "Journaling practices",
            "Resilience coaching",
            "Stress management"
        ],
        pricing: "₹2000 per session",
        cta: "Book Consultation",
        ctaLink: "#booking",
        dialogType: "mental-wellness"
    }
  ];

  const institutionalServices = [
    {
        id: "inst-career",
        title: "Career Counselling and Guidance",
        subtitle: "From Confusion to Clarity",
        description: "Help students move from confusion to clarity. Provide actionable roadmaps for higher education and careers.",
        image: "https://images.unsplash.com/photo-1743793175419-2b4d6e96f0f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwY2FyZWVyJTIwZmFpciUyMGJvb3RoJTIwc3R1ZGVudHMlMjB0YWxraW5nfGVufDF8fHx8MTc2NTc5NzI2NHww&ixlib=rb-4.1.0&q=80&w=1080",
        icon: Compass,
        color: "blue",
        badge: "Career Ready",
        modules: [
            "Career Awareness",
            "Career Readiness",
            "Career Assessment"
        ],
        features: [
            "Clarity about streams, specializations, and future study options",
            "Understanding of strengths, interests, and aptitude",
            "Actionable roadmaps for higher education and careers"
        ],
        pricing: "₹20,000",
        cta: "Get Proposal",
        ctaLink: "#plans",
        dialogType: "inst-career"
    },
    {
        id: "inst-entrepreneurship",
        title: "Entrepreneurship",
        subtitle: "From Idea to Impact",
        description: "Ignite the entrepreneurial spirit. Learn to find business ideas, pitch like a pro, and master branding and storytelling.",
        image: "https://images.unsplash.com/photo-1690192436145-6f9942af5156?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMGJyYWluc3Rvcm1pbmclMjBzdGFydHVwJTIwaWRlYSUyMHdoaXRlYm9hcmQlMjB3b3Jrc2hvcHxlbnwxfHx8fDE3NjU3OTcyNTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
        icon: Lightbulb,
        color: "orange",
        badge: "Innovation",
        modules: [
            "Finding Business Ideas",
            "Pitching Like a Pro",
            "Branding & Storytelling",
            "Entrepreneurial Mindset"
        ],
        features: [
            "Practical framework for launching ventures",
            "Mastering the art of persuasion and sales",
            "Building a personal and business brand"
        ],
        pricing: "₹20,000",
        cta: "Get Proposal",
        ctaLink: "#plans",
        dialogType: "inst-entrepreneurship"
    },
    {
        id: "inst-personality",
        title: "Attitude and Personality Development",
        subtitle: "Shape Confident Individuals",
        description: "Shape confident, grounded and emotionally intelligent individuals.",
        image: "https://images.unsplash.com/photo-1755692881528-c3f15962206e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25maWRlbnQlMjBzdHVkZW50JTIwbGVhZGVyJTIwc3BlYWtpbmclMjB0byUyMGdyb3VwJTIwb3V0ZG9vcnN8ZW58MXx8fHwxNzY1Nzk3MjY0fDA&ixlib=rb-4.1.0&q=80&w=1080",
        icon: Users,
        color: "purple",
        badge: "Soft Skills",
        modules: [
            "Personality Development",
            "Critical Thinking",
            "Team Building",
            "Communication Skills",
            "Leadership 101"
        ],
        features: [
            "Better self-image and interpersonal skills",
            "Ability to build and maintain healthy relationships",
            "Leadership and teamwork skills for academic and professional settings"
        ],
        pricing: "₹20,000",
        cta: "Get Proposal",
        ctaLink: "#plans",
        dialogType: "inst-personality"
    },
    {
        id: "inst-wellness",
        title: "Mental Well-being",
        subtitle: "Foundation of Success",
        description: "Because mental health is foundational to academic success.",
        image: "https://images.unsplash.com/photo-1610070835951-156b6921281d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMGdyb3VwJTIwZGlzY3Vzc2lvbiUyMGNpcmNsZSUyMHdlbGxuZXNzJTIwc3VwcG9ydHxlbnwxfHx8fDE3NjU3OTcyNTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
        icon: Brain,
        color: "emerald",
        badge: "Resilience",
        modules: [
            "Stress and Burnout",
            "Resilience Building",
            "Procrastination and Motivation",
            "Handling Emotions"
        ],
        features: [
            "Tools for managing exam pressure and academic stress",
            "Improved self-awareness and emotional regulation",
            "Healthier coping strategies and stronger inner resilience"
        ],
        pricing: "₹20,000",
        cta: "Get Proposal",
        ctaLink: "#plans",
        dialogType: "inst-wellness"
    },
    {
        id: "inst-digital",
        title: "Digital Wellness & Social Media Awareness",
        subtitle: "Mindful Technology Use",
        description: "Help students use technology mindfully instead of being consumed by it.",
        image: "https://images.unsplash.com/photo-1586579315888-2cb8f92c6a2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwbG9va2luZyUyMGF0JTIwcGhvbmUlMjBmb2N1c2VkJTIwb3IlMjBkaWdpdGFsJTIwZGV0b3glMjBuYXR1cmV8ZW58MXx8fHwxNzY1Nzk3MjU0fDA&ixlib=rb-4.1.0&q=80&w=1080",
        icon: Smartphone,
        color: "indigo",
        badge: "Digital Balance",
        modules: [
            "Digital Detox",
            "Social Media Awareness"
        ],
        features: [
            "Awareness of screen addiction and its impact",
            "Safer, more mindful use of social media",
            "Critical thinking to navigate information overload"
        ],
        pricing: "₹20,000",
        cta: "Get Proposal",
        ctaLink: "#plans",
        dialogType: "inst-digital"
    },
    {
        id: "inst-sexed",
        title: "Sex Education",
        subtitle: "Values-Sensitive Learning",
        description: "Age-appropriate, scientifically accurate, and values-sensitive learning.",
        image: "https://images.unsplash.com/photo-1707944746058-4da338d0f827?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaW9sb2d5JTIwY2xhc3Nyb29tJTIwaGVhbHRoJTIwZWR1Y2F0aW9uJTIwZGl2ZXJzaXR5JTIwcmVzcGVjdHxlbnwxfHx8fDE3NjU3OTcyNTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
        icon: Activity,
        color: "rose",
        badge: "Health & Respect",
        modules: [
            "Menstrual Hygiene",
            "Handling Relationships",
            "Human Development",
            "Sex Education 101"
        ],
        features: [
            "Correct information about reproductive health and bodily changes",
            "Reduced stigma and myths around periods and sexuality",
            "Respectful attitudes towards self and others"
        ],
        pricing: "₹20,000",
        cta: "Get Proposal",
        ctaLink: "#plans",
        dialogType: "inst-sexed"
    }
  ];

  const services = isInstitutional ? institutionalServices : individualServices;

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 1, y: 0 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="py-20 md:py-28 lg:py-32 bg-white relative overflow-hidden" id="services">
      <div className="container mx-auto px-6 md:px-8 lg:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-slate-900 mb-4 font-[Poppins]">
            {isInstitutional ? (
                <>One Partner. <span className="text-blue-600">Multiple Modules.</span></>
            ) : (
                <>Our <span className="text-blue-600">Services</span></>
            )}
          </h2>
          <p className="text-lg text-slate-600 font-[Poppins]">
            {isInstitutional 
                ? "We strengthen your institution’s ecosystem through evidence-based programs and expert facilitators. Enhancing accreditation outcomes, student experience, and overall campus well-being."
                : "Choose the path that fits your needs."
            }
          </p>
        </div>

        <motion.div 
          key={viewMode}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className={`grid gap-8 mx-auto md:grid-cols-2 ${isInstitutional ? 'max-w-6xl' : 'max-w-5xl'}`}
        >
          {services.map((service) => {
             const Icon = service.icon;
             const isBlue = service.color === 'blue';
             const isEmerald = service.color === 'emerald';
             const isPurple = service.color === 'purple';
             const isIndigo = service.color === 'indigo';
             const isRose = service.color === 'rose';
             const isOrange = service.color === 'orange';

             let iconColor = "text-blue-600";
             if (isEmerald) iconColor = "text-emerald-600";
             if (isPurple) iconColor = "text-purple-600";
             if (isIndigo) iconColor = "text-indigo-600";
             if (isRose) iconColor = "text-rose-600";
             if (isOrange) iconColor = "text-orange-600";
             
             let buttonColor = "bg-slate-900 hover:bg-slate-800 shadow-xl shadow-slate-200";
             
             let badgeColor = "text-blue-700 bg-blue-50";
             if (isEmerald) badgeColor = "text-emerald-700 bg-emerald-50";
             if (isPurple) badgeColor = "text-purple-700 bg-purple-50";
             if (isIndigo) badgeColor = "text-indigo-700 bg-indigo-50";
             if (isRose) badgeColor = "text-rose-700 bg-rose-50";
             if (isOrange) badgeColor = "text-orange-700 bg-orange-50";


             return (
              <motion.div key={service.id} variants={cardVariants} className="group relative flex flex-col h-full bg-slate-50 rounded-3xl border border-slate-200 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 overflow-hidden">
                
                {/* Card Image */}
                <div className="h-72 w-full overflow-hidden relative">
                    <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 transition-colors duration-500 z-10" />
                     <img 
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    
                    {/* Header Badge */}
                    <div className="absolute top-4 left-4 z-20">
                         <Badge className={`bg-white/95 backdrop-blur-sm border-none shadow-sm font-semibold px-3 py-1.5 ${badgeColor}`}>
                          {service.badge}
                        </Badge>
                    </div>

                    {/* Download Brochure Button */}
                    <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 hidden md:block">
                        <Button size="icon" variant="ghost" className="h-9 w-9 rounded-full bg-white/90 backdrop-blur-sm shadow-sm text-slate-500 hover:text-blue-600 hover:bg-white" title="Download Brochure">
                            <Download className="w-4 h-4" />
                        </Button>
                    </div>
                    <div className="absolute top-4 right-4 z-20 md:hidden">
                        <Button size="icon" variant="ghost" className="h-9 w-9 rounded-full bg-white/90 backdrop-blur-sm shadow-sm text-slate-500 hover:text-blue-600 hover:bg-white" title="Download Brochure">
                            <Download className="w-4 h-4" />
                        </Button>
                    </div>
                </div>

                <div className="p-8 flex flex-col h-full relative bg-transparent z-30">
                  <div className={`w-14 h-14 rounded-2xl bg-white shadow-lg border border-slate-100 flex items-center justify-center -mt-10 relative z-20 mb-6 group-hover:scale-110 transition-transform duration-300 ${iconColor}`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-slate-900 mb-2 transition-colors">
                    {service.title}
                  </h3>
                  <p className={`${iconColor} font-medium text-sm mb-6 uppercase tracking-wide`}>
                    {service.subtitle}
                  </p>
                  
                  <p className="text-slate-600 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Pricing */}
                  {service.pricing && (
                     <div className="mb-6 p-4 bg-slate-50 rounded-xl border border-slate-100">
                        <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Pricing</p>
                        <p className="text-slate-900 font-bold">{service.pricing}</p>
                     </div>
                  )}

                  {/* Outcome Section (Individual) */}
                  {!isInstitutional && (service as any).outcome && (
                      <div className="mb-6 p-4 bg-slate-50/80 rounded-xl border border-slate-100">
                          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Outcome</p>
                          <p className="text-slate-700 text-sm font-medium leading-relaxed">{(service as any).outcome}</p>
                      </div>
                  )}

                  {/* Modules Section (Institutional Only) */}
                  {isInstitutional && service.modules && (
                      <div className="mb-6">
                          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Key Modules</p>
                          <div className="flex flex-wrap gap-2">
                              {service.modules.map((m, i) => (
                                <Badge key={i} variant="secondary" className="text-xs font-medium bg-slate-100 text-slate-700 hover:bg-slate-200 border-none px-2 py-1">
                                    {m}
                                </Badge>
                              ))}
                          </div>
                      </div>
                  )}
                  
                  <div className="space-y-3 mb-8 flex-grow">
                     <p className="text-sm font-bold text-slate-900 mb-2">
                        {isInstitutional ? "What Students Gain:" : "Service Includes:"}
                     </p>
                     {service.features.map((feature, i) => (
                        <div key={i} className="flex items-start gap-3 text-sm text-slate-600">
                            <div className={`w-5 h-5 rounded-full bg-slate-50 flex items-center justify-center shrink-0 mt-0.5 ${iconColor}`}>
                                <CheckCircle2 className="w-3.5 h-3.5" />
                            </div>
                            <span className="leading-tight">{feature}</span>
                        </div>
                     ))}
                  </div>

                  <div className="mt-auto">
                      <BookingDialog defaultService={service.dialogType} isInstitutional={isInstitutional}>
                          <Button className={`w-full h-12 rounded-xl text-white transition-all duration-300 font-semibold shadow-lg ${buttonColor}`}>
                              {isInstitutional ? "Inquire Now" : "Register Now"}
                          </Button>
                      </BookingDialog>
                  </div>
                </div>
              </motion.div>
             );
          })}
        </motion.div>
      </div>
    </section>
  );
}
