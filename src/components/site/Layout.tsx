import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 pt-16 md:pt-20">{children}</main>
      <Footer />
    </div>
  );
}

export function PageHeader({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <section className="bg-hero-gradient text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center animate-fade-up">
        {eyebrow && <p className="text-gold text-sm font-semibold tracking-[0.3em] uppercase mb-4">{eyebrow}</p>}
        <h1 className="text-4xl md:text-6xl font-bold">{title}</h1>
        {subtitle && <p className="mt-5 text-lg text-primary-foreground/80 max-w-2xl mx-auto">{subtitle}</p>}
      </div>
    </section>
  );
}
