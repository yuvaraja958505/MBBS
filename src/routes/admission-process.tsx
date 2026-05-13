import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/site/Layout";
import { MessageSquare, GraduationCap, FileText, ScrollText, ClipboardCheck, Plane } from "lucide-react";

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
  { icon: MessageSquare, title: "Counseling", desc: "We start with a free counseling session to understand your goals, budget and preferred countries." },
  { icon: GraduationCap, title: "University Selection", desc: "Together we shortlist 3–5 universities best matching your profile and budget." },
  { icon: FileText, title: "Documentation", desc: "Our team prepares and verifies all academic, financial and personal documents." },
  { icon: ScrollText, title: "Admission Letter", desc: "We submit your application and secure your official admission/invitation letter." },
  { icon: ClipboardCheck, title: "Visa Processing", desc: "End-to-end student visa support — embassy appointment, file prep, mock interview." },
  { icon: Plane, title: "Departure", desc: "Flight booking, airport pickup coordination and a senior buddy at your university." },
];

function ProcessPage() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="How it works" title="Your Admission Journey" subtitle="A transparent 6-step process built around clarity and student success." />
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ol className="relative border-l-2 border-gold/40 pl-8 space-y-10">
            {steps.map((s, i) => (
              <li key={s.title} className="relative">
                <span className="absolute -left-[2.6rem] size-12 rounded-full bg-hero-gradient grid place-items-center shadow-elegant">
                  <s.icon className="size-5 text-gold" />
                </span>
                <div className="text-xs font-bold text-gold tracking-widest uppercase">Step {i + 1}</div>
                <h3 className="mt-1 text-2xl font-bold text-primary">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </SiteLayout>
  );
}
