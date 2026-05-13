import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/site/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/exams/fmge-pattern")({
  head: () => ({
    meta: [
      { title: "FMGE Exam Pattern — MBBS Admission Expert" },
      { name: "description", content: "Complete details of the FMGE exam pattern — structure, syllabus, marking scheme and tips." },
    ],
  }),
  component: () => (
    <SiteLayout>
      <PageHeader eyebrow="Exams" title="FMGE Exam Pattern" subtitle="Foreign Medical Graduate Examination — full structure and marking scheme." />
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Card className="p-8">
            <h2 className="text-2xl font-bold text-primary">Overview</h2>
            <p className="mt-3 text-muted-foreground">FMGE is a screening test for Indian citizens with a foreign medical degree to obtain a license to practice medicine in India. It is conducted twice a year by the National Board of Examinations (NBE).</p>
          </Card>
          <Card className="p-8">
            <h2 className="text-2xl font-bold text-primary">Exam Structure</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {["300 MCQs across two papers","Each paper: 150 MCQs in 2.5 hours","Computer-based test (CBT)","No negative marking","Pass mark: 50% (150/300)"].map(t => (
                <li key={t} className="flex gap-2"><CheckCircle2 className="size-5 text-gold shrink-0" />{t}</li>
              ))}
            </ul>
          </Card>
          <Card className="p-8">
            <h2 className="text-2xl font-bold text-primary">Subjects Covered</h2>
            <div className="mt-4 grid sm:grid-cols-2 gap-2 text-sm">
              {["Anatomy","Physiology","Biochemistry","Pathology","Pharmacology","Microbiology","Forensic Medicine","ENT, Ophthalmology","Medicine, Surgery, OBG","Pediatrics, Community Medicine"].map(s => (
                <div key={s} className="flex gap-2"><CheckCircle2 className="size-4 text-primary" />{s}</div>
              ))}
            </div>
          </Card>
          <div className="text-center"><Button asChild variant="gold" size="lg"><Link to="/contact">Get FMGE Coaching Info</Link></Button></div>
        </div>
      </section>
    </SiteLayout>
  ),
});
