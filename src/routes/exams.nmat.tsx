import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/site/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/exams/nmat")({
  head: () => ({
    meta: [
      { title: "NMAT Exam — MBBS Admission Expert" },
      { name: "description", content: "About the NMAT exam — eligibility, format and preparation guidance." },
    ],
  }),
  component: () => (
    <SiteLayout>
      <PageHeader eyebrow="Exams" title="NMAT Exam" subtitle="National Medical Admission Test details and prep." />
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Card className="p-8">
            <h2 className="text-2xl font-bold text-primary">What is NMAT?</h2>
            <p className="mt-3 text-muted-foreground">NMAT is a standardized medical admission test required by certain countries and universities for international medical applicants. It evaluates aptitude, science fundamentals and reasoning skills.</p>
          </Card>
          <Card className="p-8">
            <h2 className="text-2xl font-bold text-primary">Key Features</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {["Computer-based adaptive test","Sections: Logical, Quant, Language, Science","Score valid for 1 year","Multiple attempt option","Online proctored format available"].map(t => (
                <li key={t} className="flex gap-2"><CheckCircle2 className="size-5 text-gold shrink-0" />{t}</li>
              ))}
            </ul>
          </Card>
          <div className="text-center"><Button asChild variant="gold" size="lg"><Link to="/contact">Talk to a Counselor</Link></Button></div>
        </div>
      </section>
    </SiteLayout>
  ),
});
