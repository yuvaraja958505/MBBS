import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/site/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Award, Heart, Target, Eye, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — MBBS Admission Expert" },
      { name: "description", content: "Learn about MBBS Admission Expert — 15+ years of trusted consultancy guiding students to top government medical universities abroad." },
      { property: "og:title", content: "About MBBS Admission Expert" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="About Us" title="Guiding future doctors since 2010" subtitle="A trusted name in MBBS abroad consultancy with 1000+ student admissions across 15+ countries." />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gold text-sm font-semibold tracking-[0.3em] uppercase">Our Story</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold text-primary">Honest guidance. Real results.</h2>
            <p className="mt-5 text-muted-foreground text-lg leading-relaxed">
              MBBS Admission Expert was founded with one mission — to give Indian students transparent and ethical
              access to world-class medical education abroad. Over the past 15 years, our team of counselors,
              education officers and visa specialists have helped over a thousand students fulfill their dream of
              becoming doctors.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We work only with NMC, WHO and globally recognized government universities — so you can be confident
              your degree is valued worldwide.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {["NMC Approved Universities", "Transparent Fee Structure", "Visa Success Rate 98%", "Post-arrival Support"].map(t => (
                <div key={t} className="flex items-center gap-2 text-sm"><CheckCircle2 className="size-5 text-gold" />{t}</div>
              ))}
            </div>
            <Button asChild variant="gold" size="lg" className="mt-8"><Link to="/contact">Talk to a Counselor</Link></Button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Card className="p-6 border-gold border-2"><Target className="size-8 text-gold" /><h3 className="mt-4 font-bold text-primary">Our Mission</h3><p className="text-sm text-muted-foreground mt-2">Make global MBBS education accessible, affordable and ethical.</p></Card>
            <Card className="p-6 mt-8"><Eye className="size-8 text-primary" /><h3 className="mt-4 font-bold text-primary">Our Vision</h3><p className="text-sm text-muted-foreground mt-2">Be India's most trusted MBBS abroad consultancy.</p></Card>
            <Card className="p-6"><Heart className="size-8 text-primary" /><h3 className="mt-4 font-bold text-primary">Our Values</h3><p className="text-sm text-muted-foreground mt-2">Integrity, transparency and student-first guidance.</p></Card>
            <Card className="p-6 mt-8 border-gold border-2"><Award className="size-8 text-gold" /><h3 className="mt-4 font-bold text-primary">Our Promise</h3><p className="text-sm text-muted-foreground mt-2">No hidden charges. End-to-end support. Always.</p></Card>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
