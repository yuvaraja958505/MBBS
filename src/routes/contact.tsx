import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/site/Layout";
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

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const payload = {
      name: formData.get("name"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      course: formData.get("course"),
    };

    try {
      const response = await fetch("/admin/inquiry_handler.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      if (result.success) {
        toast.success(result.message);
        (e.target as HTMLFormElement).reset();
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SiteLayout>
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-primary">Contact Us</h1>
            <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto">
              Get in touch with our experts for free counseling and guidance on your MBBS abroad journey.
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl font-bold text-primary">Get in touch</h2>
            <p className="mt-3 text-muted-foreground">Reach out by phone, email, or visit our office. We'd love to hear from you.</p>
            <div className="mt-8 space-y-5">
              {[
                { icon: MapPin, t: "Office Address", d: "Opp. Raghavendra swamy Temple Junction Salem - 636005" },
                { icon: Phone, t: "Phone", d: "India: +91 9655020304, +91 9751799681 / Abroad: +998 99 070 8462" },
                { icon: Mail, t: "Email", d: "salembusiness37@gmail.com" },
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
                <Input id="name" name="name" required placeholder="Your name" className="mt-1.5" />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" name="phone" type="tel" required placeholder="+91" className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" required placeholder="you@email.com" className="mt-1.5" />
                </div>
              </div>
              <div>
                <Label htmlFor="course">Course Interested In</Label>
                <select id="course" name="course" required className="mt-1.5 w-full h-10 rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                  <option value="">Select university / country</option>
                  <option>Andijan State Medical University</option>
                  <option>Bukhara State Medical Institute</option>
                  <option>Fergana Medical Institute of Public Health</option>
                  <option>Georgia State Medical University</option>
                  <option>Gulistan State University</option>
                  <option>Namangan State University</option>
                  <option>Navoi State University Medical Faculty</option>
                  <option>Samarkand State Medical University</option>
                </select>
              </div>
              <Button type="submit" variant="gold" size="lg" className="w-full" disabled={submitting}>
                {submitting ? "Sending..." : <>Submit Inquiry <Send /></>}
              </Button>
              <p className="text-xs text-muted-foreground text-center">Or call us directly at <Link to="/contact" className="text-primary font-semibold">+91 9655020304</Link></p>
            </form>
          </Card>
        </div>
      </div>
    </section>
    </SiteLayout>
  );
}
