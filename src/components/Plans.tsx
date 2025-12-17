import { CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { BookingDialog } from "./BookingDialog";

interface PlansProps {
  viewMode: 'individual' | 'institutional';
}

export function Plans({ viewMode }: PlansProps) {
  const isInstitutional = viewMode === 'institutional';

  return (
    <section className="py-20 md:py-28 lg:py-32 bg-white relative overflow-hidden" id="plans">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-50/50 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-emerald-50/50 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-8 lg:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-slate-900 mb-4 font-[Poppins]">
            {isInstitutional ? "Customize Your Program" : "Plans & Pricing"}
          </h2>
          <p className="text-lg text-slate-600 font-[Poppins]">
            {isInstitutional 
                ? "Every institution is unique. Choose a single module or build a comprehensive year-long journey." 
                : "Choose the level of support that fits your goals and budget."
            }
          </p>
        </div>

        {isInstitutional ? (
            /* Institutional Plans Content */
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-lg hover:shadow-xl transition-all">
                    <h3 className="text-xl font-bold text-slate-900 mb-2 font-[Poppins]">Single-Theme Program</h3>
                    <p className="text-slate-500 mb-6">Focus on a specific need like Mental Well-being</p>
                    <div className="text-4xl font-bold text-slate-900 mb-6">₹30,000 <span className="text-base font-normal text-slate-500">/ 100 students</span></div>
                    
                    <ul className="space-y-3 mb-8">
                        {["Flexible scheduling", "Expert facilitators", "Topic-specific resources"].map((item, i) => (
                            <li key={i} className="flex gap-3 text-slate-700"><CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" /> <span>{item}</span></li>
                        ))}
                    </ul>

                    <BookingDialog defaultService="other" isInstitutional={true}>
                        <Button variant="outline" className="w-full h-12 font-semibold border-slate-200 hover:bg-slate-50 text-slate-900">
                            Get Single Module
                        </Button>
                    </BookingDialog>
                </div>

                <div className="bg-white p-8 rounded-3xl border-2 border-blue-600 shadow-xl relative">
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow-md">
                        Recommended
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2 font-[Poppins]">Comprehensive Package</h3>
                    <p className="text-slate-500 mb-6">Holistic development for year-long impact</p>
                    <div className="text-4xl font-bold text-slate-900 mb-6">Custom <span className="text-base font-normal text-slate-500">Pricing</span></div>
                    
                    <ul className="space-y-3 mb-8">
                        {["Year-long engagement", "Structured tracking & reports", "Combined module discounts"].map((item, i) => (
                            <li key={i} className="flex gap-3 text-slate-700 font-medium">
                                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" /> 
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>

                    <BookingDialog defaultService="inst-comprehensive" isInstitutional={true}>
                        <Button className="w-full h-12 font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200">
                            Request Proposal <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                    </BookingDialog>
                </div>
            </div>
        ) : (
             /* Individual Plans Content */
             <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-lg hover:shadow-xl transition-all">
                    <h3 className="text-xl font-bold text-slate-900 mb-2 font-[Poppins]">Single Session</h3>
                    <p className="text-slate-500 mb-6">Career or Wellness Consultation</p>
                    <div className="text-4xl font-bold text-slate-900 mb-6">₹2,000 <span className="text-base font-normal text-slate-500">/ session</span></div>
                    
                    <ul className="space-y-3 mb-8">
                        <li className="flex gap-3 text-slate-700"><CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" /> <span>45-60 min Expert Session</span></li>
                        <li className="flex gap-3 text-slate-700"><CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" /> <span>Specific Problem Solving</span></li>
                        <li className="flex gap-3 text-slate-700"><CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" /> <span>Actionable Next Steps</span></li>
                    </ul>

                    <BookingDialog defaultService="career-consultation">
                        <Button variant="outline" className="w-full h-12 font-semibold border-slate-200 hover:bg-slate-50 text-slate-900">
                            Book Session
                        </Button>
                    </BookingDialog>
                </div>

                <div className="bg-white p-8 rounded-3xl border-2 border-blue-600 shadow-xl relative">
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow-md">
                        Best Value
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2 font-[Poppins]">Standard Package</h3>
                    <p className="text-slate-500 mb-6">Complete Career Roadmap</p>
                    <div className="text-4xl font-bold text-slate-900 mb-6">₹30,000 <span className="text-base font-normal text-slate-500">/ person</span></div>
                    
                    <ul className="space-y-3 mb-8">
                        {[
                            "Extensive candidate profile review",
                            "Shortlisting of calls & University",
                            "Enhancing CV, SOP & LOR",
                            "Refining Research proposal",
                            "Guidance for application",
                            "Connecting with Experts",
                            "Interview readiness Program",
                            "Guidance for Funding"
                        ].map((item, i) => (
                            <li key={i} className="flex gap-3 text-slate-700 text-sm font-medium">
                                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" /> 
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>

                    <BookingDialog defaultService="comprehensive-plan">
                        <Button className="w-full h-12 font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200">
                            Get Standard Package
                        </Button>
                    </BookingDialog>
                </div>
            </div>
        )}
      </div>
    </section>
  );
}
