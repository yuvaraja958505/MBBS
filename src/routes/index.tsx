import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, GraduationCap, ShieldCheck, Wallet, Building2, Headset,
  CheckCircle2, Star, Users, Globe2, Award, BookOpen, Plane, FileText,
  Stethoscope, Quote, MessageSquare, ClipboardCheck, ScrollText
} from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import heroImg from "@/assets/hero-students.jpg";
import uniRussia from "@/assets/uni-russia.jpg";
import uniKazakhstan from "@/assets/uni-kazakhstan.jpg";
import uniUzbekistan from "@/assets/uni-uzbekistan.jpg";
import uniGeorgia from "@/assets/uni-georgia.jpg";
import uniKyrgyzstan from "@/assets/uni-kyrgyzstan.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MBBS Admission Expert — Your Gateway to Global MBBS Education" },
      { name: "description", content: "Get admission in top government medical universities abroad with expert guidance, transparent fees and end-to-end support." },
      { property: "og:title", content: "MBBS Admission Expert" },
      { property: "og:description", content: "Top government medical universities abroad with expert guidance." },
    ],
  }),
  component: HomePage,
});

function useCounter(target: number, start: boolean, duration = 1500) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!start) return;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      setV(Math.floor(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);
  return v;
}

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && setShow(true),
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{ animationDelay: `${delay}ms` }}
      className={show ? "animate-fade-up" : "opacity-0"}
    >
      {children}
    </div>
  );
}

const features = [
  { icon: ShieldCheck, title: "Trusted Consultancy", desc: "15+ years guiding students with proven results and transparent processes." },
  { icon: Wallet, title: "Affordable Fee Structure", desc: "Budget-friendly tuition in top government universities — no hidden charges." },
  { icon: Building2, title: "Government Approved", desc: "Only NMC, WHO and MCI recognized universities across the globe." },
  { icon: Headset, title: "End-to-End Support", desc: "From counseling to departure, visa to hostel — we handle everything." },
];

const universities = [
  { name: "Tver State Medical University", country: "Russia", duration: "6 Years", fee: "₹22 L (Total)", img: uniRussia },
  { name: "Kazakh National Medical University", country: "Kazakhstan", duration: "5 Years", fee: "₹18 L (Total)", img: uniKazakhstan },
  { name: "Tashkent Medical Academy", country: "Uzbekistan", duration: "6 Years", fee: "₹20 L (Total)", img: uniUzbekistan },
  { name: "Tbilisi State Medical University", country: "Georgia", duration: "6 Years", fee: "₹28 L (Total)", img: uniGeorgia },
  { name: "Osh State Medical University", country: "Kyrgyzstan", duration: "5 Years", fee: "₹17 L (Total)", img: uniKyrgyzstan },
];

const steps = [
  { icon: MessageSquare, title: "Counseling", desc: "Free session to map goals & options." },
  { icon: GraduationCap, title: "University Selection", desc: "Pick the right country & college." },
  { icon: FileText, title: "Documentation", desc: "We prepare every document." },
  { icon: ScrollText, title: "Admission Letter", desc: "Receive your official offer." },
  { icon: ClipboardCheck, title: "Visa Processing", desc: "End-to-end visa support." },
  { icon: Plane, title: "Departure", desc: "Travel & arrival assistance." },
];

const exams = [
  { icon: BookOpen, title: "FMGE Exam Pattern", desc: "Detailed structure, syllabus and marking scheme of FMGE.", to: "/exams/fmge-pattern" },
  { icon: Award, title: "NMAT Exam", desc: "Everything about the NMC Screening / NEXT replacement test.", to: "/exams/nmat" },
  { icon: Stethoscope, title: "FMGE Preparation", desc: "Coaching strategy and resources to clear FMGE first attempt.", to: "/exams/fmge" },
];

const testimonials = [
  { name: "Aarav Sharma", uni: "Tver State Medical University", text: "Their team handled everything — from counseling to my visa. I'm now in my 3rd year of MBBS." },
  { name: "Priya Verma", uni: "Tashkent Medical Academy", text: "Genuine guidance and zero hidden costs. Could not have asked for a better consultant." },
  { name: "Rohan Mehta", uni: "Tbilisi State Medical University", text: "From day one I felt supported. Even after I reached Georgia they kept checking on me." },
];

function HomePage() {
  const [seen, setSeen] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const c1 = useCounter(1000, seen);
  const c2 = useCounter(50, seen);
  const c3 = useCounter(15, seen);
  const c4 = useCounter(98, seen);

  const [tIdx, setTIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTIdx((i) => (i + 1) % testimonials.length), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative overflow-hidden bg-hero-gradient text-primary-foreground">
        <div aria-hidden className="absolute inset-0 opacity-20">
          <div className="absolute -top-20 -left-20 size-96 rounded-full bg-gold blur-3xl" />
          <div className="absolute bottom-0 right-0 size-[28rem] rounded-full bg-primary-glow blur-3xl" />
          <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeOpacity="0.08" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 md:pt-20 md:pb-28 grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-medium tracking-wide">
              <span className="size-2 rounded-full bg-gold animate-pulse" />
              Admissions Open 2026 — Apply Today
            </span>
            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05]">
              Your Gateway to <span className="text-gradient-gold">Global MBBS</span> Education
            </h1>
            <p className="mt-6 text-lg text-primary-foreground/85 max-w-xl">
              Get admission in top government medical universities abroad with expert guidance,
              transparent fees and complete end-to-end support.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild variant="gold" size="xl">
                <Link to="/contact">Apply for Admission <ArrowRight className="ml-1" /></Link>
              </Button>
              <Button asChild variant="hero-outline" size="xl">
                <Link to="/universities">Explore Universities</Link>
              </Button>
            </div>
            <div className="mt-10 flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2"><CheckCircle2 className="size-5 text-gold" /> NMC Approved</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="size-5 text-gold" /> WHO Listed</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="size-5 text-gold" /> 15+ Years</div>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-elegant ring-1 ring-white/20">
              <img src={heroImg} alt="Smiling international medical students" width={1536} height={1024} className="w-full h-full object-cover aspect-[4/3]" />
            </div>
            <div className="absolute -bottom-6 -left-4 md:-left-10 bg-card text-foreground rounded-2xl shadow-elegant p-4 md:p-5 flex items-center gap-3 animate-float">
              <div className="size-12 rounded-xl bg-gold-gradient grid place-items-center"><Users className="size-6 text-primary" /></div>
              <div>
                <div className="text-2xl font-bold text-primary">1000+</div>
                <div className="text-xs text-muted-foreground">Successful Admissions</div>
              </div>
            </div>
            <div className="absolute -top-4 -right-2 md:-right-6 bg-card text-foreground rounded-2xl shadow-elegant p-4 flex items-center gap-3 animate-float" style={{ animationDelay: "1.5s" }}>
              <div className="size-10 rounded-xl bg-primary grid place-items-center"><Globe2 className="size-5 text-gold" /></div>
              <div>
                <div className="text-sm font-semibold">15+ Countries</div>
                <div className="text-xs text-muted-foreground">Worldwide partners</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section ref={statsRef} className="bg-secondary border-y">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {[
            { n: c1, suf: "+", label: "Successful Admissions" },
            { n: c2, suf: "+", label: "Partner Universities" },
            { n: c3, suf: "+", label: "Years Experience" },
            { n: c4, suf: "%", label: "Visa Success Rate" },
          ].map((s, i) => (
            <div key={i}>
              <div className="text-4xl md:text-5xl font-bold text-primary font-display">
                {s.n}{s.suf}
              </div>
              <div className="mt-2 text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto">
              <p className="text-gold text-sm font-semibold tracking-[0.3em] uppercase">About Us</p>
              <h2 className="mt-3 text-3xl md:text-5xl font-bold text-primary">About MBBS Admission Expert</h2>
              <p className="mt-5 text-muted-foreground text-lg">
                We help students secure MBBS admissions abroad in top government universities with transparent
                guidance, honest fees and end-to-end mentorship — from your first counseling call to graduation day.
              </p>
            </div>
          </Reveal>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 100}>
                <Card className="p-6 h-full border-border hover:border-gold hover:-translate-y-1 transition-all duration-300 hover:shadow-elegant">
                  <div className="size-12 rounded-xl bg-hero-gradient grid place-items-center mb-5">
                    <f.icon className="size-6 text-gold" />
                  </div>
                  <h3 className="font-bold text-lg text-primary">{f.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* UNIVERSITIES */}
      <section className="py-20 md:py-28 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto">
              <p className="text-gold text-sm font-semibold tracking-[0.3em] uppercase">Universities</p>
              <h2 className="mt-3 text-3xl md:text-5xl font-bold text-primary">Top Government Medical Universities</h2>
              <p className="mt-5 text-muted-foreground text-lg">Recognized worldwide. Affordable. World-class faculty and clinical exposure.</p>
            </div>
          </Reveal>
          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {universities.map((u, i) => (
              <Reveal key={u.name} delay={i * 80}>
                <Card className="overflow-hidden group border-0 shadow-sm hover:shadow-elegant transition-all duration-500 h-full flex flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img src={u.img} alt={u.name} loading="lazy" width={1024} height={768} className="size-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/20 to-transparent" />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-gold text-primary text-xs font-bold">{u.country}</span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-bold text-lg text-primary leading-snug">{u.name}</h3>
                    <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <div className="text-muted-foreground text-xs">Duration</div>
                        <div className="font-semibold">{u.duration}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground text-xs">Fee Structure</div>
                        <div className="font-semibold">{u.fee}</div>
                      </div>
                    </div>
                    <Button asChild variant="gold" className="mt-6 w-full">
                      <Link to="/contact">Apply Now <ArrowRight /></Link>
                    </Button>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ADMISSION PROCESS */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto">
              <p className="text-gold text-sm font-semibold tracking-[0.3em] uppercase">How it works</p>
              <h2 className="mt-3 text-3xl md:text-5xl font-bold text-primary">Simple 6-Step Admission Process</h2>
            </div>
          </Reveal>
          <div className="relative mt-16">
            <div aria-hidden className="hidden lg:block absolute top-9 left-[8%] right-[8%] h-1 bg-gradient-to-r from-primary via-gold to-primary rounded-full" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
              {steps.map((s, i) => (
                <Reveal key={s.title} delay={i * 100}>
                  <div className="text-center">
                    <div className="relative mx-auto size-20 rounded-2xl bg-card shadow-elegant border-2 border-gold grid place-items-center">
                      <s.icon className="size-8 text-primary" />
                      <span className="absolute -top-3 -right-3 size-8 rounded-full bg-gold text-primary text-sm font-bold grid place-items-center shadow-gold">{i + 1}</span>
                    </div>
                    <h3 className="mt-5 font-bold text-primary">{s.title}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{s.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EXAMS */}
      <section className="py-20 md:py-28 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto">
              <p className="text-gold text-sm font-semibold tracking-[0.3em] uppercase">Exams</p>
              <h2 className="mt-3 text-3xl md:text-5xl font-bold text-primary">Important Medical Exams</h2>
            </div>
          </Reveal>
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {exams.map((e, i) => (
              <Reveal key={e.title} delay={i * 100}>
                <Card className="p-7 h-full hover:-translate-y-1 hover:shadow-elegant hover:border-gold transition-all duration-300">
                  <div className="size-14 rounded-xl bg-gold-gradient grid place-items-center mb-5 shadow-gold">
                    <e.icon className="size-7 text-primary" />
                  </div>
                  <h3 className="font-bold text-xl text-primary">{e.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{e.desc}</p>
                  <Link to={e.to} className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-gold transition-colors">
                    Read more <ArrowRight className="size-4" />
                  </Link>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 md:py-28 bg-hero-gradient text-primary-foreground relative overflow-hidden">
        <div aria-hidden className="absolute -top-32 -right-32 size-[30rem] rounded-full bg-gold/10 blur-3xl" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold text-sm font-semibold tracking-[0.3em] uppercase">Testimonials</p>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold">Student Success Stories</h2>
          <div className="mt-12 relative min-h-[260px]">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className={`absolute inset-0 transition-all duration-700 ${i === tIdx ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}
              >
                <Quote className="size-12 mx-auto text-gold" />
                <p className="mt-6 text-xl md:text-2xl font-display leading-relaxed">"{t.text}"</p>
                <div className="mt-8">
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-sm text-primary-foreground/70">{t.uni}</div>
                  <div className="mt-2 inline-flex gap-1">
                    {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="size-4 fill-gold text-gold" />)}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setTIdx(i)} aria-label={`Slide ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${i === tIdx ? "w-10 bg-gold" : "w-4 bg-white/30"}`} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-card border-2 border-gold p-10 md:p-14 text-center shadow-elegant">
            <h2 className="text-3xl md:text-4xl font-bold text-primary">Ready to start your medical journey?</h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">Speak with our expert counselors today and get a personalized university shortlist within 24 hours.</p>
            <div className="mt-8 flex flex-wrap gap-4 justify-center">
              <Button asChild variant="gold" size="xl"><Link to="/contact">Apply Now</Link></Button>
              <Button asChild variant="outline" size="xl"><Link to="/universities">Browse Universities</Link></Button>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
