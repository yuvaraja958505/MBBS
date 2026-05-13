import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout, PageHeader } from "@/components/site/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — MBBS Admission Expert" },
      { name: "description", content: "Get in touch for free counseling on MBBS abroad admissions. Email, phone and inquiry form." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      toast.success("Inquiry submitted! Our counselor will reach out within 24 hours.");
      (e.target as HTMLFormElement).reset();
      setSubmitting(false);
    }, 800);
  };

  return (
    <SiteLayout>
      <PageHeader eyebrow="Contact" title="Let's plan your MBBS abroad" subtitle="Get free, no-obligation counseling from our experts." />
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl font-bold text-primary">Get in touch</h2>
            <p className="mt-3 text-muted-foreground">Reach out by phone, email, or visit our office. We'd love to hear from you.</p>
            <div className="mt-8 space-y-5">
              {[
                { icon: MapPin, t: "Office Address", d: "Office No. 204, Medical Tower, Connaught Place, New Delhi - 110001" },
                { icon: Phone, t: "Phone", d: "+91 98765 43210 / +91 11 4567 8900" },
                { icon: Mail, t: "Email", d: "info@mbbsexpert.com" },
                { icon: Clock, t: "Working Hours", d: "Mon - Sat: 9:00 AM - 7:00 PM" },
              ].map((c) => (
                <Card key={c.t} className="p-5 flex items-start gap-4 hover:border-gold transition-colors">
                  <div className="size-12 rounded-xl bg-hero-gradient grid place-items-center shrink-0">
                    <c.icon className="size-5 text-gold" />
                  </div>
                  <div>
                    <div className="font-semibold text-primary">{c.t}</div>
                    <div className="text-sm text-muted-foreground mt-1">{c.d}</div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <Card className="p-8 border-2 border-gold/40 shadow-elegant">
            <h2 className="text-2xl font-bold text-primary">Send Inquiry</h2>
            <p className="mt-2 text-sm text-muted-foreground">Fill the form — our counselor will call you back within 24 hours.</p>
            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" required placeholder="Your name" className="mt-1.5" />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" type="tel" required placeholder="+91" className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" required placeholder="you@email.com" className="mt-1.5" />
                </div>
              </div>
              <div>
                <Label htmlFor="course">Course Interested In</Label>
                <select id="course" required className="mt-1.5 w-full h-10 rounded-md border border-input bg-background px-3 text-sm">
                  <option value="">Select course / country</option>
                  <option>MBBS in Russia</option>
                  <option>MBBS in Kazakhstan</option>
                  <option>MBBS in Uzbekistan</option>
                  <option>MBBS in Georgia</option>
                  <option>MBBS in Kyrgyzstan</option>
                </select>
              </div>
              <Button type="submit" variant="gold" size="lg" className="w-full" disabled={submitting}>
                {submitting ? "Sending..." : <>Submit Inquiry <Send /></>}
              </Button>
              <p className="text-xs text-muted-foreground text-center">Or call us directly at <Link to="/contact" className="text-primary font-semibold">+91 98765 43210</Link></p>
            </form>
          </Card>
        </div>
      </section>
    </SiteLayout>
  );
}
