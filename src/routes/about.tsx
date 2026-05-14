import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/site/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Award, Heart, Target, Eye, CheckCircle2, Plane } from "lucide-react";
import worldMapBg from "@/assets/world-map-bg.png";
import airIndiaPlane from "@/assets/air-india-plane1.png";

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

const timelineData = [
  { year: "2008", title: "The Beginning", desc: "Started our journey as an Educational Consultant firm in India." },
  { year: "2012-16", title: "Global Presence", desc: "Made our presence in Ukraine, Russia & China with 200+ admissions per year." },
  { year: "2017-19", title: "Scaling Up", desc: "300+ MBBS Admissions per year with exclusive University tie-ups." },
  { year: "2020", title: "2K+ Success", desc: "Proudly crossed the 2000+ total student admissions mark." },
  { year: "2021", title: "Expanding Horizons", desc: "Several milestones achieved as we expanded our global footprint." },
  { year: "2026", title: "Future Vision", desc: "Continuing our mission to empower the next generation of global doctors." },
];

function AboutPage() {
  return (
    <SiteLayout>
      <section className="bg-hero-gradient text-primary-foreground relative overflow-hidden">
        {/* World Map Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={worldMapBg} 
            alt="World Map" 
            className="w-full h-full object-cover opacity-30 mix-blend-overlay"
          />
        </div>

        {/* Animated Air India Plane Banner */}
        <div className="absolute inset-0 pointer-events-none z-10">
          <div className="absolute top-1/4 animate-plane-travel opacity-40">
            <div className="animate-bobbing">
              <img 
                src={airIndiaPlane} 
                alt="Air India Plane" 
                className="w-64 md:w-96 rotate-6 drop-shadow-2xl"
              />
            </div>
          </div>
          {/* Decorative glows */}
          <div className="absolute -top-24 -left-24 size-96 bg-gold/10 rounded-full blur-[100px]" />
          <div className="absolute -bottom-24 -right-24 size-96 bg-primary-glow/20 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 text-center animate-fade-up relative z-20">
          <p className="text-gold text-sm font-semibold tracking-[0.3em] uppercase mb-4">About Us</p>
          <h1 className="text-4xl md:text-7xl font-bold tracking-tight">Guiding future doctors <br className="hidden md:block" /> <span className="text-gold">since 2008</span></h1>
          <p className="mt-6 text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto leading-relaxed">
            A trusted name in MBBS abroad consultancy with 2000+ student admissions across the globe.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gold text-sm font-semibold tracking-[0.3em] uppercase">Our Story</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold text-primary">Honest guidance. Real results.</h2>
            <p className="mt-5 text-muted-foreground text-lg leading-relaxed">
              MBBS Admission Expert was founded with one mission — to give Indian students transparent and ethical
              access to world-class medical education abroad. Over the past 18 years, our team of counselors,
              education officers and visa specialists have helped thousands of students fulfill their dream of
              becoming doctors.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We work only with NMC, WHO and globally recognized government universities — so you can be confident
              your degree is valued worldwide.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {["NMC Approved Universities", "Transparent Fee Structure", "Visa Success Rate 98%", "Post-arrival Support"].map(t => (
                <div key={t} className="flex items-center gap-2 text-sm font-medium"><CheckCircle2 className="size-5 text-gold" />{t}</div>
              ))}
            </div>
            <Button asChild variant="gold" size="lg" className="mt-8 px-8 rounded-full shadow-gold hover:scale-105 transition-transform"><Link to="/contact">Talk to a Counselor</Link></Button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Card className="p-6 border-gold/30 border-2 hover:border-gold transition-colors duration-500"><Target className="size-8 text-gold" /><h3 className="mt-4 font-bold text-primary">Our Mission</h3><p className="text-sm text-muted-foreground mt-2">Make global MBBS education accessible, affordable and ethical.</p></Card>
            <Card className="p-6 mt-8 hover:shadow-elegant transition-all duration-500"><Eye className="size-8 text-primary" /><h3 className="mt-4 font-bold text-primary">Our Vision</h3><p className="text-sm text-muted-foreground mt-2">Be India's most trusted MBBS abroad consultancy.</p></Card>
            <Card className="p-6 hover:shadow-elegant transition-all duration-500"><Heart className="size-8 text-primary" /><h3 className="mt-4 font-bold text-primary">Our Values</h3><p className="text-sm text-muted-foreground mt-2">Integrity, transparency and student-first guidance.</p></Card>
            <Card className="p-6 mt-8 border-gold/30 border-2 hover:border-gold transition-colors duration-500"><Award className="size-8 text-gold" /><h3 className="mt-4 font-bold text-primary">Our Promise</h3><p className="text-sm text-muted-foreground mt-2">No hidden charges. End-to-end support. Always.</p></Card>
          </div>
        </div>
      </section>

      {/* JOURNEY */}
      <section className="py-20 bg-secondary overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <p className="text-gold text-sm font-semibold tracking-[0.3em] uppercase">Timeline</p>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold text-primary">Our Journey</h2>
            <div className="mt-4 w-24 h-1 bg-gold mx-auto rounded-full" />
          </div>

          <div className="relative min-h-[400px] flex items-center">
            {/* Wavy Line SVG - Desktop Only */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-40 -translate-y-1/2 -z-0">
              <svg className="w-full h-full opacity-20 overflow-visible" viewBox="0 0 1200 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path id="journey-path" d="M0 60 C 100 110, 200 110, 300 60 C 400 10, 500 10, 600 60 C 700 110, 800 110, 900 60 C 1000 10, 1100 10, 1200 60" stroke="currentColor" strokeWidth="4" strokeDasharray="12 12" className="text-primary" />
                <g className="text-gold">
                  {/* Real Air India Plane Asset */}
                  <image 
                    href={airIndiaPlane} 
                    width="100" 
                    height="100" 
                    x="-50" 
                    y="-50" 
                    className="drop-shadow-lg"
                  />
                  <animateMotion
                    dur="18s"
                    repeatCount="indefinite"
                    rotate="auto"
                  >
                    <mpath href="#journey-path" />
                  </animateMotion>
                </g>
              </svg>
            </div>

            <div className="relative z-10 grid lg:grid-cols-6 gap-12 lg:gap-0 w-full">
              {timelineData.map((item, idx) => (
                <div key={idx} className={`flex flex-col items-center text-center group ${idx % 2 === 0 ? 'lg:translate-y-28' : 'lg:-translate-y-28'}`}>
                  {/* Content ABOVE for odd items (2, 4, 6) */}
                  {idx % 2 !== 0 && (
                    <div className="hidden lg:block mb-8 animate-fade-up">
                      <h4 className="text-primary font-bold text-xl">{item.year}</h4>
                      <h5 className="text-xs font-bold uppercase tracking-widest text-gold mt-1">{item.title}</h5>
                      <p className="text-sm text-muted-foreground mt-3 max-w-[160px] mx-auto leading-relaxed">{item.desc}</p>
                    </div>
                  )}

                  {/* Circle Marker */}
                  <div className="relative size-16 rounded-full bg-white shadow-elegant border-4 border-white flex items-center justify-center group-hover:scale-110 transition-transform duration-500 z-20">
                    <div className={`size-10 rounded-full flex items-center justify-center text-white font-bold text-sm ${idx % 2 === 0 ? 'bg-gold' : 'bg-primary'}`}>
                      {idx + 1}
                    </div>
                    {/* Pulsing glow */}
                    <div className="absolute inset-0 rounded-full bg-primary/10 animate-ping -z-10" />
                  </div>

                  {/* Content BELOW for even items (1, 3, 5) */}
                  {idx % 2 === 0 && (
                    <div className="hidden lg:block mt-8 animate-fade-up">
                      <h4 className="text-gold font-bold text-xl">{item.year}</h4>
                      <h5 className="text-xs font-bold uppercase tracking-widest text-primary/60 mt-1">{item.title}</h5>
                      <p className="text-sm text-muted-foreground mt-3 max-w-[160px] mx-auto leading-relaxed">{item.desc}</p>
                    </div>
                  )}

                  {/* Mobile Content (Always below) */}
                  <div className="lg:hidden mt-6 animate-fade-up">
                    <h4 className={`font-bold text-xl ${idx % 2 === 0 ? 'text-gold' : 'text-primary'}`}>{item.year}</h4>
                    <h5 className="text-xs font-bold uppercase tracking-widest text-primary/60 mt-1">{item.title}</h5>
                    <p className="text-sm text-muted-foreground mt-2 max-w-[240px] mx-auto leading-relaxed">{item.desc}</p>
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
