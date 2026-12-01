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


import banner1 from "@/assets/image copy.png";
import banner2 from "@/assets/image copy 2.png";

import uniKazakhstan from "@/assets/uni-kazakhstan.jpg";
import uniUzbekistan from "@/assets/uni-uzbekistan.jpg";
import uniGeorgia from "@/assets/uni-georgia.jpg";
import uniKyrgyzstan from "@/assets/uni-kyrgyzstan.jpg";
import useEmblaCarousel from "embla-carousel-react";
import heroImg1 from "@/assets/doc.jpg";
import heroImg2 from "@/assets/Fergana-Medical-Institute-of-Public-Health.webp";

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
  { icon: ShieldCheck, title: "Trusted Consultancy", desc: "3+ years guiding students with proven results and transparent processes." },
  { icon: Wallet, title: "Affordable Fee Structure", desc: "Budget-friendly tuition in top government universities — no hidden charges." },
  { icon: Building2, title: "Government Approved", desc: "Only NMC, WHO and MCI recognized universities across the globe." },
  { icon: Headset, title: "End-to-End Support", desc: "From counseling to departure, visa to hostel — we handle everything." },
];

// Live data will be fetched in the component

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
  { name: "Aarav Sharma", uni: "Andijan State Medical University", text: "Their team handled everything — from counseling to my visa. I'm now in my 3rd year of MBBS." },
  { name: "Priya Verma", uni: "Bukhara State Medical Institute", text: "Genuine guidance and zero hidden costs. Could not have asked for a better consultant." },
  { name: "Rohan Mehta", uni: "Samarkand State Medical University", text: "From day one I felt supported. Even after I reached Uzbekistan they kept checking on me." },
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
  const c3 = useCounter(3, seen);
  const c4 = useCounter(98, seen);

  const [tIdx, setTIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTIdx((i) => (i + 1) % testimonials.length), 5000);
    return () => clearInterval(id);
  }, []);

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    
    const autoplay = setInterval(() => {
      emblaApi.scrollNext();
    }, 6000);

    return () => {
      emblaApi.off("select", onSelect);
      clearInterval(autoplay);
    };
  }, [emblaApi]);

  const [liveUniversities, setLiveUniversities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/admin/universities.php")
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          // Show only top 3 or top 6 on home page
          setLiveUniversities(data.data.slice(0, 6));
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <>
      <SiteLayout>
        {/* HERO CAROUSEL */}
        <section className="hero-carousel" ref={emblaRef}>
          <div className="hero-container">
            {/* SLIDE 1 */}
            <div className="hero-slide">
              <img 
                src={heroImg1} 
                className="absolute inset-0 size-full object-cover object-center lg:object-[center_20%]" 
                alt="Study MBBS Abroad" 
              />
              <div className="absolute inset-0 bg-primary/10 bg-gradient-to-r from-primary/60 via-primary/20 to-transparent" />
              <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
                <Reveal>
                  <div className="max-w-2xl text-white">
                    <h1 className="text-4xl md:text-7xl font-bold leading-tight hero-text-shadow uppercase font-display">
                      STUDY <span className="text-gold">MBBS</span> IN <br />
                      <span className="relative inline-block">
                        ABROAD
                        <div className="absolute -bottom-2 left-0 w-full h-1.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full" />
                      </span>
                    </h1>
                    <p className="mt-8 text-lg md:text-2xl text-white/95 max-w-lg hero-text-shadow leading-relaxed font-medium">
                      Start your journey towards becoming a globally recognized doctor at top international medical universities.
                    </p>
                    <div className="mt-12">
                      <Button 
                        size="xl" 
                        className="hero-btn-gradient rounded-full px-10 py-7 text-lg text-white font-bold group shadow-2xl"
                        onClick={() => window.dispatchEvent(new CustomEvent("open-enquiry-popup"))}
                      >
                        Get Free Counseling <ArrowRight className="ml-3 size-6 group-hover:translate-x-2 transition-transform" />
                      </Button>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>

            {/* SLIDE 2 (Global Colleges) */}
            <div className="hero-slide">
              <img 
                src={heroImg2} 
                className="absolute inset-0 size-full object-cover object-right lg:object-center" 
                alt="Top Rated Colleges" 
              />
              <div className="absolute inset-0 bg-primary/20 bg-gradient-to-r from-primary/70 via-primary/30 to-transparent" />
              <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
                <Reveal>
                  <div className="max-w-2xl text-white">
                    <p className="text-gold font-bold tracking-[0.2em] uppercase mb-2">Explore</p>
                    <h2 className="text-4xl md:text-7xl font-bold leading-tight hero-text-shadow uppercase font-display">
                      Best MBBS <br />
                      Universities <br />
                      <span className="text-gold">Worldwide</span>
                    </h2>
                    <div className="mt-12">
                      <Button 
                        size="xl" 
                        className="hero-btn-gradient rounded-full px-10 py-7 text-lg text-white font-bold group shadow-2xl"
                        onClick={() => window.dispatchEvent(new CustomEvent("open-enquiry-popup"))}
                      >
                        Book Your Counselling <ArrowRight className="ml-3 size-6 group-hover:translate-x-2 transition-transform" />
                      </Button>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>

            {/* SLIDE 3 (Banner) */}
            <div className="hero-slide">
              <img 
                src={banner1} 
                className="absolute inset-0 size-full object-cover" 
                alt="MBBS Banner" 
              />
              <div className="absolute inset-0 bg-primary/20 bg-gradient-to-r from-primary/70 via-primary/30 to-transparent" />
              <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
                <Reveal>
                  <div className="max-w-2xl text-white">
                    <p className="text-gold font-bold tracking-[0.2em] uppercase mb-2">Join Today</p>
                    <h2 className="text-4xl md:text-7xl font-bold leading-tight hero-text-shadow uppercase font-display">
                      Direct <br />
                      Admission <br />
                      <span className="text-gold">Guaranteed</span>
                    </h2>
                    <div className="mt-12">
                      <Button 
                        size="xl" 
                        className="hero-btn-gradient rounded-full px-10 py-7 text-lg text-white font-bold group shadow-2xl"
                        onClick={() => window.dispatchEvent(new CustomEvent("open-enquiry-popup"))}
                      >
                        Enquire Now <ArrowRight className="ml-3 size-6 group-hover:translate-x-2 transition-transform" />
                      </Button>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>

            {/* SLIDE 4 (Banner 2) */}
            <div className="hero-slide">
              <img 
                src={banner2} 
                className="absolute inset-0 size-full object-cover" 
                alt="MBBS Excellence" 
              />
              <div className="absolute inset-0 bg-primary/20 bg-gradient-to-r from-primary/70 via-primary/30 to-transparent" />
              <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
                <Reveal>
                  <div className="max-w-2xl text-white">
                    <p className="text-gold font-bold tracking-[0.2em] uppercase mb-2">Expert Guidance</p>
                    <h2 className="text-4xl md:text-7xl font-bold leading-tight hero-text-shadow uppercase font-display">
                      Secure <br />
                      Your Future <br />
                      <span className="text-gold">In Medicine</span>
                    </h2>
                    <div className="mt-12">
                      <Button 
                        size="xl" 
                        className="hero-btn-gradient rounded-full px-10 py-7 text-lg text-white font-bold group shadow-2xl"
                        onClick={() => window.dispatchEvent(new CustomEvent("open-enquiry-popup"))}
                      >
                        Talk to Expert <ArrowRight className="ml-3 size-6 group-hover:translate-x-2 transition-transform" />
                      </Button>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>

          {/* CAROUSEL DOTS */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
            {[0, 1, 2, 3].map((i) => (
              <button
                key={i}
                onClick={() => emblaApi?.scrollTo(i)}
                className={`h-2.5 rounded-full transition-all duration-300 shadow-lg ${
                  i === selectedIndex ? "w-10 bg-gold" : "w-2.5 bg-white/40 hover:bg-white/60"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </section>


        {/* ABOUT */}
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="text-center max-w-3xl mx-auto">
                <p className="text-gold text-sm font-semibold tracking-[0.3em] uppercase">About Us</p>
                <h2 className="mt-3 text-2xl md:text-4xl font-bold text-primary">About MBBS Admission Expert</h2>
                <p className="mt-5 text-muted-foreground text-base">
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
        <section className="py-12 md:py-16 bg-secondary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="text-center max-w-3xl mx-auto">
                <p className="text-gold text-sm font-semibold tracking-[0.3em] uppercase">Universities</p>
                <h2 className="mt-3 text-2xl md:text-4xl font-bold text-primary">Top Government Medical Universities</h2>
                <p className="mt-5 text-muted-foreground text-base">Recognized worldwide. Affordable. World-class faculty and clinical exposure.</p>
              </div>
            </Reveal>
            <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-7">
              {loading ? (
                <div className="col-span-full py-20 text-center">
                  <div className="size-10 border-4 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                  <p className="text-muted-foreground text-xs font-bold uppercase tracking-widest">Loading Destinations...</p>
                </div>
              ) : liveUniversities.map((u, i) => (
                <Reveal key={u.name} delay={i * 80}>
                  <Card className="overflow-hidden group border-0 shadow-sm hover:shadow-elegant transition-all duration-500 h-full flex flex-col">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img src={u.image_url} alt={u.name} loading="lazy" width={1024} height={768} className="size-full object-cover group-hover:scale-110 transition-transform duration-700" />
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
                      <div className="mt-6 grid grid-cols-2 gap-3">
                        <Button asChild variant="outline" className="border-primary/20 text-primary hover:bg-primary hover:text-white">
                          <Link to="/universities/$uni" params={{ uni: u.id.toString() }}>
                            Details
                          </Link>
                        </Button>
                        <Button
                          variant="gold"
                          onClick={() => window.dispatchEvent(new CustomEvent("open-enquiry-popup"))}
                        >
                          Apply Now <ArrowRight />
                        </Button>
                      </div>
                    </div>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ADMISSION PROCESS */}
        <section className="py-20 md:py-32 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="text-center max-w-3xl mx-auto mb-20">
                <p className="text-gold text-sm font-semibold tracking-[0.3em] uppercase">Simple Steps</p>
                <h2 className="mt-3 text-3xl md:text-5xl font-bold text-primary">Your Admission Journey</h2>
                <div className="mt-4 w-24 h-1 bg-gold mx-auto rounded-full" />
              </div>
            </Reveal>

            <div className="relative">
              {/* Connecting Line - Desktop */}
              <div aria-hidden className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-1 bg-gradient-to-r from-primary/5 via-gold to-primary/5 rounded-full" />

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-y-16 gap-x-8 relative z-10">
                {steps.map((s, i) => (
                  <Reveal key={s.title} delay={i * 100}>
                    <div className="text-center group">
                      <div className="relative mx-auto size-24 rounded-3xl bg-white shadow-elegant border-2 border-border/50 grid place-items-center transition-all duration-500 group-hover:border-gold group-hover:-translate-y-2 group-hover:shadow-gold/20">
                        <div className="size-16 rounded-2xl bg-secondary grid place-items-center group-hover:bg-gold/10 transition-colors">
                          <s.icon className="size-8 text-primary group-hover:text-gold transition-colors" />
                        </div>
                        <span className="absolute -top-3 -right-3 size-10 rounded-full bg-primary text-gold text-sm font-bold grid place-items-center shadow-lg border-2 border-white group-hover:scale-110 transition-transform">
                          {i + 1}
                        </span>
                      </div>
                      <h3 className="mt-8 font-bold text-primary text-lg group-hover:text-gold transition-colors">{s.title}</h3>
                      <p className="mt-3 text-sm text-muted-foreground leading-relaxed px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        {s.desc}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal delay={600}>
              <div className="mt-20 text-center">
                <Button asChild variant="outline" size="xl" className="rounded-full px-10 border-primary/20 hover:border-gold hover:text-gold transition-all">
                  <Link to="/admission-process">View Detailed Process <ArrowRight className="ml-2 size-5" /></Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </section>

        {/* EXAMS */}
        <section className="py-12 md:py-16 bg-secondary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="text-center max-w-3xl mx-auto">
                <p className="text-gold text-sm font-semibold tracking-[0.3em] uppercase">Exams</p>
                <h2 className="mt-3 text-2xl md:text-4xl font-bold text-primary">Important Medical Exams</h2>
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
        <section className="py-12 md:py-16 bg-hero-gradient text-primary-foreground relative overflow-hidden">
          <div aria-hidden className="absolute -top-32 -right-32 size-[30rem] rounded-full bg-gold/10 blur-3xl" />
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-gold text-sm font-semibold tracking-[0.3em] uppercase">Testimonials</p>
            <h2 className="mt-3 text-2xl md:text-4xl font-bold">Student Success Stories</h2>
            <div className="mt-12 relative min-h-[260px]">
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className={`absolute inset-0 transition-all duration-700 ${i === tIdx ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}
                >
                  <Quote className="size-12 mx-auto text-gold" />
                  <p className="mt-6 text-lg md:text-xl font-display leading-relaxed">"{t.text}"</p>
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
              <h2 className="text-2xl md:text-3xl font-bold text-primary">Ready to start your medical journey?</h2>
              <p className="mt-4 text-muted-foreground max-w-xl mx-auto">Speak with our expert counselors today and get a personalized university shortlist within 24 hours.</p>
              <div className="mt-8 flex flex-wrap gap-4 justify-center">
                <Button
                  variant="gold"
                  size="xl"
                  onClick={() => window.dispatchEvent(new CustomEvent("open-enquiry-popup"))}
                >
                  Apply Now
                </Button>
                <Button asChild variant="outline" size="xl"><Link to="/universities">Browse Universities</Link></Button>
              </div>
            </div>
          </div>
        </section>
      </SiteLayout>
      <a href="https://wa.me/919655020304" target="_blank" rel="noreferrer" className="floating-whatsapp" aria-label="Contact on WhatsApp">
        <MessageSquare className="size-8" />
      </a>
      <div
        className="enquiry-tab"
        onClick={() => window.dispatchEvent(new CustomEvent("open-enquiry-popup"))}
      >
        ENQUIRY NOW
      </div>
    </>
  );
}
