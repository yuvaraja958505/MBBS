import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/site/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/exams/fmge")({
  head: () => ({
    meta: [
      { title: "FMGE Exam Preparation — MBBS Admission Expert" },
      { name: "description", content: "Strategy, resources and coaching to clear FMGE on the first attempt." },
    ],
  }),
  component: () => (
    <SiteLayout>
      <PageHeader eyebrow="Exams" title="FMGE Preparation" subtitle="Smart strategy to clear FMGE in your first attempt." />
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Card className="p-8">
            <h2 className="text-2xl font-bold text-primary">Our 6-month Plan</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {["Month 1-2: Pre-clinical revision","Month 3-4: Para-clinical mastery","Month 5: Clinical subject sprint","Month 6: Mock tests + revision","Weekly grand tests","One-on-one mentor support"].map(t => (
                <li key={t} className="flex gap-2"><CheckCircle2 className="size-5 text-gold shrink-0" />{t}</li>
              ))}
            </ul>
          </Card>
          <Card className="p-8">
            <h2 className="text-2xl font-bold text-primary">What's Included</h2>
            <div className="mt-4 grid sm:grid-cols-2 gap-2 text-sm">
              {["Recorded video lectures","Subject-wise notes","Question bank (10,000+ MCQs)","Doubt clearing sessions","Mentor mock interviews","Result-oriented batches"].map(s => (
                <div key={s} className="flex gap-2"><CheckCircle2 className="size-4 text-primary" />{s}</div>
              ))}
            </div>
          </Card>
          <div className="text-center"><Button asChild variant="gold" size="lg"><Link to="/contact">Enroll Today</Link></Button></div>
        </div>
      </section>
    </SiteLayout>
  ),
});
