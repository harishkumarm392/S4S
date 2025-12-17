import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";
import { motion } from "motion/react";

interface FAQProps {
  viewMode: 'individual' | 'institutional';
}

export function FAQ({ viewMode }: FAQProps) {
  const isInstitutional = viewMode === 'institutional';

  const individualFaqs = [
    {
      question: "How long is each session?",
      answer: "Each session lasts 45–60 minutes and is conducted online or in person based on your preference."
    },
    {
      question: "Can I choose multiple areas (e.g., both career and mental well-being)?",
      answer: "Absolutely! You can mix and match sessions to build your own customized plan."
    },
    {
      question: "Who conducts the sessions?",
      answer: "Our certified counsellors and domain experts trained under the Dreyfus Skill Model ensure evidence-based and personalized support."
    },
    {
      question: "How do I book?",
      answer: "Simply click “Book a Free Consultation”, choose your area of focus, and we’ll match you with the right expert."
    }
  ];

  const institutionalFaqs = [
    {
      question: "Are the programs age-appropriate?",
      answer: "Yes. Content is tailored for different age groups (middle school, high school, UG/PG students) and is culture-sensitive and evidence-based."
    },
    {
      question: "Can we run these as part of our timetable?",
      answer: "Absolutely. We can integrate sessions into your timetable or run them as special modules, clubs, or weekend programs."
    },
    {
      question: "Do you provide reports and feedback?",
      answer: "Yes. We provide session-wise feedback, participation summaries, and outcome indicators for institutions that opt for structured tracking."
    },
    {
      question: "Can we start with a pilot?",
      answer: "Yes. Many institutions begin with a single package (e.g., Mental Well-being or Career Readiness) and then scale up based on response."
    }
  ];

  const faqs = isInstitutional ? institutionalFaqs : individualFaqs;

  return (
    <section className="py-20 md:py-28 lg:py-32 bg-slate-50 relative overflow-hidden" id="faq">
      <div className="container mx-auto px-6 md:px-8 lg:px-12 relative z-10 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-slate-900 mb-4 font-[Poppins]">
            {isInstitutional ? "FAQ (for Institutions)" : "Frequently Asked Questions"}
          </h2>
          <p className="text-lg text-slate-600 font-[Poppins]">
            {isInstitutional ? "Common questions about partnering with us." : "Got questions? We've got answers."}
          </p>
        </div>

        <motion.div
          key={viewMode}
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b border-slate-100 last:border-0">
                <AccordionTrigger className="text-left text-base md:text-lg font-medium text-slate-800 hover:text-blue-600 hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 text-base leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
