import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import {
  MessageSquare, GraduationCap, FileText,
  ScrollText, ClipboardCheck, Plane,
  ArrowRight, Sparkles, CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/admission-process")({
  head: () => ({
    meta: [
      { title: "Admission Process — MBBS Admission Expert" },
      { name: "description", content: "A clear 6-step process to get your MBBS admission abroad — from counseling to departure." },
    ],
  }),
  component: ProcessPage,
});

const steps = [
  {
    icon: MessageSquare,
    title: "Counseling",
    desc: "We start with a free counseling session to understand your goals, budget and preferred countries."
  },
  {
    icon: GraduationCap,
    title: "University Selection",
    desc: "Together we shortlist 3–5 universities best matching your profile and budget."
  },
  {
    icon: FileText,
    title: "Documentation",
    desc: "Our team prepares and verifies all academic, financial and personal documents."
  },
  {
    icon: ScrollText,
    title: "Admission Letter",
    desc: "We submit your application and secure your official admission/invitation letter."
  },
  {
    icon: ClipboardCheck,
    title: "Visa Processing",
    desc: "End-to-end student visa support — embassy appointment, file prep, mock interview."
  },
  {
    icon: Plane,
    title: "Departure",
    desc: "Flight booking, airport pickup coordination and a senior buddy at your university."
  },
];

function ProcessPage() {
  return (
    <SiteLayout>
      <section className="pt-32 pb-12 bg-secondary/50 border-b">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 text-gold text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles className="size-4" /> The 6-Step Guide
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4 tracking-tight">Your Admission Journey</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A transparent and efficient roadmap to secure your MBBS seat in top government universities abroad.
          </p>
        </div>
      </section>

      {/* TIMELINE SECTION */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start relative">
            {/* Visual Guide Element */}
            <div className="hidden lg:block sticky top-32">
              <div className="relative aspect-square rounded-[3rem] bg-secondary/50 border border-border/50 p-12 overflow-hidden">
                <div className="absolute top-0 right-0 p-10 opacity-10">
                  <GraduationCap className="size-64" />
                </div>
                <div className="relative z-10">
                  <h2 className="text-4xl font-bold text-primary mb-6 leading-tight">Start your medical career with <span className="text-gold">confidence.</span></h2>
                  <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
                    Our proven methodology ensures that every student gets personalized attention and expert guidance at every single stage of their admission.
                  </p>
                  <div className="space-y-4">
                    {["100% Transparency", "Direct University Admission", "No Hidden Charges", "Post-Arrival Support"].map(t => (
                      <div key={t} className="flex items-center gap-3 text-primary font-bold">
                        <CheckCircle2 className="size-5 text-gold" /> {t}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* The actual steps */}
            <div className="space-y-12">
              {steps.map((s, i) => (
                <div key={s.title} className="relative group animate-fade-up" style={{ animationDelay: `${i * 100}ms` }}>
                  <div className="flex gap-6 md:gap-8">
                    <div className="flex flex-col items-center">
                      <div className="size-14 md:size-16 rounded-2xl bg-primary shadow-xl grid place-items-center shrink-0 group-hover:scale-110 transition-transform duration-500 z-10 border-4 border-white">
                        <s.icon className="size-7 md:size-8 text-gold" />
                      </div>
                      {i < steps.length - 1 && (
                        <div className="w-1 h-full bg-gradient-to-b from-primary to-transparent opacity-20 mt-2 rounded-full" />
                      )}
                    </div>
                    <div className="pb-8">
                      <div className="text-[10px] font-bold text-gold tracking-[0.3em] uppercase mb-1">Step {i + 1}</div>
                      <h3 className="text-2xl md:text-3xl font-bold text-primary mb-3 leading-tight">{s.title}</h3>
                      <p className="text-muted-foreground text-lg leading-relaxed">
                        {s.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

    </SiteLayout>
  );
}
